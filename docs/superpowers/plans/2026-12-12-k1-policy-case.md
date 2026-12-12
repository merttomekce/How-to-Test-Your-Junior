# K1 Policy and Habit Case Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the K1 case on floor 1 playable from Leo to Sam with all seven badges, with seven endings, notebook evidence and an expert path, as approved in the design.

**Architecture:** One new department script, `material/k1.js`, registers floor 1 with the shared `Missions` registry, using the same interface and style as `material/k3.js`. A Node route walker, `check-k1.cjs`, proves the graph. A Playwright route, `play-k1.cjs` behind `--k1`, proves one full play in the browser. Shared code (`game.js`, `missions.js`, `world.js`) is not changed.

**Tech Stack:** Plain browser JavaScript (classic deferred scripts, CommonJS-compatible for Node tests), Node 24, Playwright 1.66 with installed Chrome (`channel:'chrome'`).

**Spec:** `docs/superpowers/specs/2026-12-12-k1-policy-case-design.md`

## Global Constraints

- Work on branch `k1`. Do not modify `material/game.js`, `material/missions.js`, `material/world.js`, `material/interiors.js` or art.
- Load `k1.js` only from `material/index.html`, never from `material/preview.html`. `check-routes.cjs` parses every `k[1-6].js` that `preview.html` loads as literal data, and it would reject `k1.js`.
- English game text in K3's short, plain style. Use typographic apostrophes (’) as `k3.js` does.
- Every non-ending scene has 2 or 3 options with unique labels. Endings have `ending` and no options.
- Scene evaluation has no side effects. A choice's `set` patch carries the new state.
- People: Leo `1`, Pia `10`, Jay `25` on floor 1, and Sam `7` on floor 7. Speaker `9` is the junior's own action.
- Station: `{id:'desk',label:'Design desk',x:55,y:150,range:22}` at the drafting table, top left of floor 1.
- Ending keys: `habit`, `paper`, `reminder`, `vague`, `fired`, `handoff`, `absent`.
- Ending priority: fired › vague › reminder › paper › habit.
- TMMi references use v2.0 G/P names, never SG/SP.
- **Content wording is the owner's decision.** Before any evidence, ending or badge text goes into code, put it to the user as multiple-choice questions (AskUserQuestion). Show 2–3 alternatives, mark Claude's pick with "(Önerim)" plus a one-line reason, and write the questions in Turkish.

## Review Focus

1. **An early visit to Sam mid-case.** Sam says "I need your results first. {goal} on floor 1." Every K1 `goal` must read as a short imperative with no trailing period. Owned by Task 2.
2. **Long evidence text at 800 × 450.** The E2 and E4 scenes must not overflow `#panel`, as K3 checks. Owned by Task 3.
3. **Esc in the middle of a scene, then E at the same person.** The same pending scene and record must reopen. Owned by Task 3.
4. **Expert answers leaking before the ending.** `records(data)` must contain no "Expert" row until `data.result` is set. Owned by Task 2.
5. **K3 still works with `k1.js` loaded.** A Game Designer who never talks to Leo can still finish K3 visitor routes, and the existing `--k3` checks still pass. Owned by Task 3.

---

### Task 1: Settle the content wording with the owner

**Files:**
- Modify: `docs/superpowers/specs/2026-12-12-k1-policy-case-design.md` (Evidence, Endings and Badges sections)

**Interfaces:**
- Produces: the final English strings for E1, E2, E4, the seven endings (title and consequence) and the seven `[brief, acceptLine]` badge pairs. Task 2 copies them verbatim.

- [ ] **Step 1: Ask about the evidence wording.** One AskUserQuestion call with three questions, one each for E1, E2 and E4. Give each 2–3 alternative wordings and use the spec draft as "(Önerim)". Use `preview` to show the full text of each alternative.
- [ ] **Step 2: Ask about the ending wording.** One or two AskUserQuestion calls covering the seven endings. Group them by how alike they are (habit/paper/reminder, then vague/fired, then handoff/absent). Give 2–3 alternatives each, with the spec draft marked "(Önerim)".
- [ ] **Step 3: Ask about the badge lines.** One question: keep the spec table, make the lines shorter, or make them more role-specific. Show each option as a table in `preview`.
- [ ] **Step 4: Write the chosen strings into the spec** and mark those sections "owner-approved wording".
- [ ] **Step 5: Commit**

```bash
git add docs/superpowers/specs/2026-12-12-k1-policy-case-design.md
git commit -m "Record owner-approved wording for K1 evidence, endings and badges"
```

### Task 2: K1 scene graph and route walker

**Files:**
- Create: `material/k1.js`
- Create: `skills/seng440-testing/scripts/check-k1.cjs`

**Interfaces:**
- Consumes: `Missions.register(unit)` and `Missions.begin(floor, badge, name)` from `material/missions.js`. Also `Studio.roles`, `Studio.people`, `Studio.map(floor)` and `Studio.nearest(scene, player)` from `material/world.js`.
- Produces: `Missions.units.get(1)` = `{floor:1, title:'K1', start:'offer', stations:[desk], scene(id,data), records(data), hint(node)}`.
  - Record fields set by choices:
    - `accepted`, `goal` ∈ {`bugfree`,`stuck`,`every`,`none`}
    - `rule` ∈ {`vague`,`delivery`,`three`}
    - `habit` ∈ {`reminder`,`wiki`,`checklist`}
    - `verified` ∈ {`claim`,`word`,`records`}
    - `gap` ∈ {`quiet`,`logged`,`hidden`}
    - `seen` (object with `E2`/`E4` booleans; always a new object per patch)
    - `claimAll` (boolean), `result` (ending key)
  - Scene IDs: `offer`, `draft`, `decline`, `goal`, `rule`, `habit`, `claim`, `jay`, `notes`, `decision`, `end`.

- [ ] **Step 1: Write `check-k1.cjs`.** Model it on `check-k3.cjs`: require `world.js`, `missions.js` and `../../../material/k1.js`, and get `unit = missions.units.get(1)`. Assert:
  - `studio.nearest(room, {x:55, y:152})` returns the desk station after pushing `{...unit.stations[0], type:'station'}` onto `studio.map(1).targets`.
  - For each badge in `studio.roles`, a recursive `visit(path)` holds these:
    - Path length stays below 14.
    - `story.choose(prev,i)` succeeds once and fails when repeated.
    - `studio.people[node.speaker]` exists.
    - `node.at` is a target on its floor.
    - `JSON.stringify(unit.records(data))` contains no `undefined`.
    - Option labels within a scene are unique.
    - Every non-ending `node.goal` matches `/^[A-Z][^.]*[^.]$/`.
    - Before an ending, no record label starts with `Expert`.
    - Every ending has `floor === 7`, and no choice is allowed after it.
  - Every badge reaches all of `['absent','fired','handoff','habit','paper','reminder','vague']`.
  - The ending rules hold:
    - `fired` implies `data.seen.E4`.
    - `habit` implies `goal==='stuck' && rule==='three' && habit==='checklist' && verified==='records' && gap==='logged' && !claimAll`.
    - `reminder` implies `habit==='reminder'`.
    - After an ending, the records include four `Expert path` rows that mention `2.1 P1.1`, `2.1 P1.2`, `2.6 P2.1` and `2.6 P2.4`.
  - The seven opening texts are distinct.
  - It prints `"<n> complete routes across seven badges. All seven outcomes reached with each badge."`
- [ ] **Step 2: Run it and check it fails.**
  Run: `node skills/seng440-testing/scripts/check-k1.cjs`
  Expected: FAIL with `Cannot find module '../../../material/k1.js'`.
- [ ] **Step 3: Implement `material/k1.js`.** Use the IIFE and `registry` pattern from `k3.js`. Small builders go at the top: `option(label,to,set,log)`, `lead`, `pia`, `jay`, `desk(text,options,local)` and `meeting`. The table in the spec fixes the scene texts and options. Paste the strings from Task 1 verbatim.
  - **Reactions.** Each choice's feedback is the first sentence of the next scene, keyed by the record field: `rule` reacts to `goal`, `habit` reacts to `rule`, `claim` reacts to `habit`.
  - **Ending resolution.** `outcome(data)` applies the spec's priority list. The `paper` text adds the `gap:'quiet'` variant.
  - **`scope(data)`.** Returns the one-line status that prefixes the `decision` and `end` text.
  - **`records(data)`** returns these rows:
    - Evidence rows `E1` (always), `E2` (once `seen.E2`) and `E4` (once `seen.E4`).
    - `K1-01` and `K1-02`, each showing a pending or chosen status.
    - Once `data.result` is set, four `Expert path · …` rows. Each row gives the player's choice, the expert choice, one reason and the reference with pages from the spec.
    - A `Field notes` row.
  - **`hint(node)`** gives directions:
    - Pia (10): near the bookshelves by the elevator.
    - Jay (25): right of the city model.
    - Desk: the drafting table at the top left.
    - Otherwise Sam: middle desk on 7.
  - Finish with `registry.register({floor:1,title:'K1',start:'offer',stations:[station],scene,records,hint})`.
- [ ] **Step 4: Run the walker and check it passes.**
  Run: `node skills/seng440-testing/scripts/check-k1.cjs`
  Expected: PASS, printing the route count line.
- [ ] **Step 5: Run the shared graph checks.**
  Run: `node skills/seng440-testing/scripts/check-k3.cjs && node skills/seng440-testing/scripts/check-studio.cjs`
  Expected: both print their pass lines.
- [ ] **Step 6: Commit**

```bash
git add material/k1.js skills/seng440-testing/scripts/check-k1.cjs
git commit -m "Play K1: set a checkpoint test goal and rule, then check the taxi team uses it"
```

### Task 3: Load K1 in the game and play it in Chrome

**Files:**
- Modify: `material/index.html:16` (add `<script defer src="k1.js"></script>` before the `k3.js` line)
- Create: `skills/seng440-testing/scripts/play-k1.cjs`
- Modify: `skills/seng440-testing/scripts/check-browser.cjs` (add a `--k1` branch next to the `--k3` branch around line 185, and pick the Game Designer badge and floor 1 when `--k1` is passed)

**Interfaces:**
- Consumes: the `walk`, `press`, `value` and `page` helpers inside `check-browser.cjs`. Also the unit from Task 2: scene headings are speaker names, and the desk scene heading is the player's name for the designer.
- Produces: `module.exports = async function play({page,walk,value,press,name})`, with the same shape as `play-k3.cjs`.

- [ ] **Step 1: Write `play-k1.cjs`.**
  - **Route.** Start at Leo's opening scene and take the habit ending: accept → walk to the desk → `stuck` → `three` → walk to Pia → `checklist` → "look at the notes" → walk to Jay → `logged` → elevator to 7 → Sam → honest rollout → assert the `#heading` and message for "A rule that sticks".
  - **Review Focus 2.** At Jay's notes scene, resize to 800 × 450 and assert that `#panel` has `scrollWidth<=clientWidth && scrollHeight<=clientHeight`. Then restore 1280 × 720.
  - **Review Focus 3.** At Pia's `habit` scene, press `Escape`, then press `e` again. Assert that the same `#message` text reappears.
  - **After the ending.** Open the notebook (`Tab`) and assert `#contents` matches `/Expert path/` and `/2\.6 P2\.4/`.
- [ ] **Step 2: Wire `--k1` into `check-browser.cjs`.** Choose the Junior Game Designer badge, ride to floor 1, walk to Leo, press `e` and call `play-k1.cjs`. Assert `errors` is empty. Keep the default route and all existing flags unchanged.
- [ ] **Step 3: Run it and check it fails** (before the `index.html` change).
  Run: `NODE_PATH=<scratchpad>/node_modules node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k1`
  Expected: FAIL, because Leo only chats and no K1 case opens.
- [ ] **Step 4: Add the script tag to `index.html`.** Tune the walk durations in `play-k1.cjs` until the route reaches each target.
- [ ] **Step 5: Run it and check it passes.**
  Run: the same command with `--k1`.
  Expected: PASS. Add a final `console.log('K1 browser route passed through the desk, Pia, Jay’s notes, Esc resume and a rule that sticks.')`.
- [ ] **Step 6: Run the regression suite (Review Focus 5).**
  Run: `check-browser.cjs material/index.html` with `--social`, then `--office`, `--k3` and `--k3 --visitor`.
  Expected: all four print their existing pass lines.
- [ ] **Step 7: Commit**

```bash
git add material/index.html skills/seng440-testing/scripts/play-k1.cjs skills/seng440-testing/scripts/check-browser.cjs
git commit -m "Load K1 on floor 1 and play the habit ending in Chrome"
```

### Task 4: Course records and README

**Files:**
- Modify: `okf/k1.md` (TMMi basis summary and Task cards tables)
- Modify: `README.md` (under "Current prototype": a "Play K1" subsection before "Play K3", plus `check-k1` and `--k1` in the command list)
- Modify: `okf/declarations.md` (AI-use table: a K1 row)

- [ ] **Step 1: Fill in `okf/k1.md`** from the spec and the final `k1.js`.
  - **TMMi basis summary.** 2.1 G1 (P1.1 pp. 28–29, P1.2 p. 29) → K1-01. 2.6 G2 (P2.1 pp. 68–69, P2.4 pp. 69–70) and G1 P1.3 (p. 68) → K1-02.
  - **Task cards.** For each card: moment, evidence IDs, decision, options with scene IDs, expert answer and reason, consequence, and the misconception "written policy = practice" on K1-02.
  - Keep the class-copy page check as an open checkbox.
- [ ] **Step 2: Add "Play K1" to the README.** Three to five sentences in the README's style:
  - Pick Junior Game Designer, ride to 1 and talk to Leo.
  - What the desk, Pia and Jay do.
  - That the notebook shows the expert path after Sam's decision.
  - Note that the first department lead you talk to sets the day's case.
- [ ] **Step 3: Add a declarations row.** Tool: Claude (Claude Code). Area: K1 branch. Use: drafted the K1 case content and code. The K1 owner chose every content decision (goals, evidence, misconception, options, endings, wording) through multiple-choice questions, under an arrangement approved by the instructor. Team review of teaching content pending.
- [ ] **Step 4: Verify.**
  Run: `node skills/seng440-testing/scripts/check-k1.cjs && node skills/seng440-testing/scripts/check-routes.cjs`
  Expected: both pass. Check that the README links resolve (`material/k1.js` and `okf/k1.md` exist).
- [ ] **Step 5: Commit**

```bash
git add okf/k1.md README.md okf/declarations.md
git commit -m "Document the K1 case, its TMMi mapping and AI use"
```
