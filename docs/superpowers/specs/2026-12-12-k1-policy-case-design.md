# K1 · Policy and institutionalization — playable case design

**Status:** owner-approved, implemented on `k1` · **Branch:** `k1` · **Owner:** K1 unit owner (berkekus)

## Intent

K1 teaches two TMMi v2.0 Level 2 process areas through play on floor 1, **Game Design**:

- **2.1 Test Policy and Strategy:** derive a test goal from a business need, then write a policy rule that can be checked against that goal.
- **2.6 Implementation and Habit:** turn a written rule into a habit that teams actually follow, and verify use from records instead of claims.

The case targets one misconception: **"A written policy means the practice exists."** The learner meets it as a colleague's claim, can test it against an independent record, and sees the consequences at the release meeting.

The course brief allows AI-drafted content only under this arrangement, which the instructor approved: Claude drafts and the K1 owner decides each content choice through multiple-choice questions. The owner made every decision recorded below.

## Owner decisions

| Topic | Decision |
| --- | --- |
| Misconception | Written policy = practice |
| Goals in depth | 2.1 G1 Establish a Test Policy (P1.1, P1.2) · 2.6 G2 Implement infrastructure (P2.1, P2.4), plus P1.3 for ownership |
| Length | Medium: 5–6 decisions on the main path, about 8 minutes |
| Ending tone | Same as K3: most endings are realistic business results; a false report leads to a dramatic ending (job lost) |
| Evidence set | E1 Sam's directive · E2 the Design wiki draft · E4 the taxi team's test notes |
| K1-01 mechanic | Choose the test goal first (P1.1), then the rule (P1.2) |
| Misconception trap | At K1-02, Pia claims the taxi team follows the rule because it is on the wiki |
| Taxi record finding | Jay says the team checks checkpoints, but the notes have no checkpoint step |
| Expert checklist | Owner (Pia) + steps in every mission's test template + usage monitoring |
| Expert action on the gap | Log it, give it to the owner and report it honestly to Sam (2.6 P2.4 subpractice 3) |
| Sam's question | "Is this rule ready for every mission team?" (process improvement, not launch) |
| Endings | A rule that sticks · A rule on paper · A forgotten reminder · A rule nobody can check · Job lost · handoff and absent, as in K3 |
| Other badges | Visitors, as in K3: Leo writes the rule and the visitor makes the decisions from their department's view |
| Build approach | Standalone `material/k1.js` following the K3 pattern. No changes to shared code |

## Approaches considered

1. **Standalone `k1.js` on the shared mission registry (chosen).** Same interface as K3, no shared code touched, testable with a Node route walker. This is what the README's department rules require.
2. **Extend the engine so K1's rule feeds K3's expected result.** This is the README's long-term goal. It changes `game.js` and `missions.js` for every team, and the engine runs one case per day. It needs a team decision first. Rejected for now.
3. **Build K1 into the legacy `preview.html`.** Players would not see it in the main game. Rejected.

## Goals, non-goals, anti-goals

**Goals:**
- A complete K1 case is playable from Leo to Sam with all seven badges.
- Every decision gives visible feedback: a colleague's reaction in the next scene, plus a notebook record with the expert answer, the reasoning and the TMMi reference.
- Each of the seven endings is reachable with every badge.

**Non-goals:**
- Passing K1's rule into the K3 run.
- Changes to `game.js`, `missions.js`, art or the shared cast.
- Pre-/post-test questions. These belong in `okf/pilot.md` and are a separate session.
- Rewriting the floor 1 guide in `learning.js`.

**Anti-goals:**
- Feedback that only says right or wrong.
- An expert path that requires a passing result.
- Old R1.3 "SG/SP" naming.
- TMMi page references that have not been checked against the PDF.
- Long dialogue. Keep it to K3's length: short sentences that fit the panel.

## Constraints

- **Registry interface** (`material/missions.js`): `scene(id, data)` returns `{at, speaker, goal, text, options}` with 2–3 options, or an ending with `ending` and no options. A choice's `set` merges into a new record. Scene resolution has no side effects. A `floor` other than 1 sends the player to that floor. A change of `at` closes the panel.
- **People IDs:** Leo 1, Pia 10, Jay 25 (floor 1, all already in `world.js` targets) and Sam 7 (floor 7). Speaker 9 is the junior's own action.
- **One station:** `{id:'desk', label:'Design desk', ...}` by the drafting table at the top left of floor 1. The coordinates must be reachable and must not overlap the city model exhibit at (285, 155). The builder confirms them with `check-studio` and a reachability assertion like the one for K3's rig.
- **Language:** English game text in the short, plain style of `k3.js`.
- **Script order:** In `index.html`, load `k1.js` after `missions.js` and before `game.js`, next to `k3.js`.

## Evidence (owner-approved wording)

The owner chose E1's wording so that Sam states only the business problem. The learner turns it into the test goal at P1.1.

- **E1 · Sam's directive.** Leo reads it out at the start. *"Last month, 1 in 20 refund requests said: 'I loaded my save and couldn't finish the job.' I don't want that at launch. — Sam"*
- **E2 · Design wiki "Checkpoint Rules" (draft).** *"Missions should work after loading a save. Test it if you have time."* Author: Leo. Last edit: 8 months ago. Owner: none. Reviewed by: none. Views in the last 3 months: 2.
- **E4 · Hotel Run test notes, taxi team (Jay).** Build RC-42, using the team's own template.
  - *1. Pick up passenger: Pass*
  - *2. Drive to the hotel: Pass*
  - *3. Fare paid: Pass*
  - *Checkpoints: see Design wiki.*

  The notes point to the policy, but no step loads a save or checks the map pin.

## Scene graph

`*` marks the expert choice. Each reaction line in a following scene is the feedback for the previous choice.

| ID | Who / where | Text summary | Options → destination (`set`) |
| --- | --- | --- | --- |
| `offer` | Leo (1) | Welcome. Reads E1. Sam wants one checkpoint rule for every mission team. Badge-specific brief. | Accept → `goal` · "I'll ask Pia what we already have." → `draft` · Decline → `decline` |
| `draft` | Pia (10) | Shows E2 (`seen.E2`). | "Let's set the goal first." → `goal` · "Can we just publish this page as the rule?" → `habit` (`goal:'none'`, `rule:'vague'`) |
| `decline` | Sam (7, floor 7) | "Who will write the rule?" | Hand off to Leo → end `handoff` · Take the job after all → `goal` · "Leave it off the schedule." → end `absent` |
| `goal` | Desk (designer speaker 9, visitor Leo 1) | E1 is on the desk. "What is our test goal?" (2.1 P1.1) | "Ship a bug-free game." (`bugfree`) · *"No player gets stuck after loading a checkpoint." (`stuck`) · "Test every mission before launch." (`every`) → `rule` |
| `rule` | Desk | Reaction to the goal. E2 is on screen (`seen.E2`). "Which rule goes on the page?" (2.1 P1.2) | "Missions should work after loading." (`vague`) · "The delivery must complete after loading." (`delivery`) · *Three separate checks: completed steps kept / map shows the current objective / reaching it advances the mission (`three`) → `habit` |
| `habit` | Pia (10) | Reaction to the rule. For `delivery`, the reaction says yesterday's build would pass this rule even though the pin was missing. "How do we make every team use it?" (2.6 P2.1, P1.3, P2.4) | "Post a reminder in the team chat." (`reminder`) · "Update the wiki page. Teams can find it." (`wiki`) · *"Put it in every mission's test template. You own it, Pia, and check one team's notes each sprint." (`checklist`) → `claim` |
| `claim` | Pia (10) | Reaction to the habit choice, then the **trap**: "It's on the wiki now, so the taxi team follows it too." | "Great. I'll tell Sam it's ready." → `decision` (`verified:'claim'`) · "I'll ask Jay how his team tests checkpoints." → `jay` · *"Let's look at the taxi team's test notes." → `notes` |
| `jay` | Jay (25) | "Checkpoints? Sure, we always check them!" | "Good to hear. I'll tell Sam." → `decision` (`verified:'word'`) · *"Can I see your Hotel Run notes?" → `notes` |
| `notes` | Jay (25) | Shows E4 (`seen.E4`, `verified:'records'`). "We talked about it, but we never wrote it down." (K1-02b) | "Let's add the steps to your notes now. No need to bother Sam." (`gap:'quiet'`) · *"I'll log the gap and give it to Pia. Sam should know." (`gap:'logged'`) · "It's only one team. I'll leave it out." (`gap:'hidden'`) → `decision` |
| `decision` | Sam (7, floor 7) | Scope summary of what is known. "Is this rule ready for every mission team?" | Honest rollout. The wording follows the record: with `gap:'logged'` it says "…the taxi team's gap is with Pia"; otherwise "Roll it out to every team." → end (result computed) · "Yes, every team already uses it." → end (`claimAll:true`) |
| `end` | Sam (7) | Ending title and consequence. | none |

**Ending resolution**, in priority order:

1. `claimAll` and E4 seen → **fired**. The player made a false report after seeing the record.
2. `goal !== 'stuck'` or `rule !== 'three'` → **vague**.
3. `habit === 'reminder'` → **reminder**.
4. `habit === 'wiki'`, or `verified !== 'records'`, or `gap !== 'logged'`, or `claimAll` without E4 → **paper**. The text has a variant for `gap:'quiet'`: "You fixed one team's notes, but nobody checked the others."
5. Otherwise → **habit**.

The decline path gives **handoff** or **absent**.

## Endings (owner-approved wording)

| Key | Title | Consequence |
| --- | --- | --- |
| `habit` | A rule that sticks | Every mission team now runs the checkpoint steps from its test notes. Pia found and closed two more gaps this month. Sam asked you to review the next team with her. |
| `paper` | A rule on paper | Sam told every team the rule was ready. Two weeks after launch, Hotel Run players lost the map pin after loading. Jay’s notes still said “Checkpoints: see Design wiki.” |
| `paper` (`gap:'quiet'` variant) | A rule on paper | You fixed the taxi notes, but nobody checked the other teams. Two weeks after launch, the bike courier mission lost its map pin after loading. |
| `reminder` | A forgotten reminder | Your message got three likes. Two weeks later nobody remembered it. The same bug came back in the bike courier mission. |
| `vague` | A rule nobody can check | Each team read the rule differently. One team only checked the delivery, so a missing map pin passed again. Sam asked you and Leo to rewrite the goal. |
| `fired` | Job lost | You told Sam every team used the rule. You had seen the taxi notes. Jay showed Sam the same page. You lost your job. |
| `handoff` | A clean handoff | Leo will write the rule. You can review it with him tomorrow. |
| `absent` | An empty chair | No one wrote the rule. Every team kept testing its own way. For now, you must work with a team leader. |

Each ending text starts with a one-line scope summary, as in K3, e.g. *"The rule has an owner. The taxi team's gap is logged."*

## Notebook records (`records(data)`)

- Evidence rows appear once seen: E1 always, E2 after `draft` or `rule`, E4 after `notes`.
- `K1-01` shows the pending, chosen goal and rule. `K1-02` shows the pending, chosen habit and verification.
- **After an ending only**, an **Expert path** row per decision lists the player's choice, the expert choice, a one-sentence reason and the reference:
  - goal: 2.1 P1.1, pp. 28–29
  - rule: 2.1 P1.2, p. 29
  - habit: 2.6 P2.1 pp. 68–69 · P1.3 p. 68 · P2.4 pp. 69–70
  - verification and gap: 2.6 P2.4 subpractices 1–3, pp. 69–70

  The rows only appear after the ending so they do not reveal the answers earlier. Together they meet MR7 ("why" plus TMMi basis) and the README's closing timeline.
- A **Field notes** row, as in K3: *"2.1 · Is the goal tied to Sam's need? 2.6 · Who owns the rule, and where is the proof teams use it?"*

## Badges (owner-approved wording)

`assignments[badge] = [brief, acceptLine]`. The Junior Game Designer works the desk as speaker 9. Other badges watch Leo at the desk (speaker 1), who asks "What should I write?" and lets them decide. Draft lines:

| Badge | Brief | Accept line |
| --- | --- | --- |
| Junior Game Designer | Can you write the rule with me? | I'll write it at the design desk. |
| Junior Producer | How much test time will the rule need? | I'll help you keep it short. |
| Junior Build & Release Engineer | Which checks can Rig 3 run after loading? | I'll make sure every check can be tested. |
| Junior Player Support Specialist | What do players report after loading a save? | I'll bring what players tell us. |
| Junior Game Programmer | Which part of the save should the rule check? | I'll check what the code restores. |
| Junior Technical Artist | What should a player see after loading? | I'll check what the screen should show. |
| Junior QA Tester | How should we review this rule? | I'll help you review it. |

`hint(node)` gives directions:
- Pia: "by the bookshelves near the elevator".
- Jay: "right of the city model".
- Desk: "top-left drafting table".
- Sam: "middle desk on 7".

The builder confirms each against the floor art.

## Tests

1. **`skills/seng440-testing/scripts/check-k1.cjs`** (Node only), modelled on `check-k3.cjs`. For each of the seven badges it walks every route and checks:
   - Every option label within a scene is unique.
   - Each `speaker` exists and each `at` is a target on its floor, including the desk station's reachability.
   - Records never contain `undefined`.
   - Every ending is on floor 7.
   - No loops (path length bound).
   - All seven endings are reached with every badge.
   - The seven briefs are distinct.

   It also asserts the ending rules:
   - `fired` only when E4 was seen.
   - `habit` only with `stuck`, `three`, `checklist`, `records` and `logged`.
   - Expert path rows exist only after an ending.
2. **`node skills/seng440-testing/scripts/check-studio.cjs`** still passes.
3. **The existing browser checks** (`--social`, `--office`, `--k3`, `--k3 --visitor`) still pass with `k1.js` loaded.
4. **Browser route.** Add `--k1` to `check-browser.cjs` with a `play-k1.cjs` route, modelled on `play-k3.cjs`. It takes the Game Designer from the street to Leo, the desk, Pia, Jay and Sam, and ends on the habit ending. The builder may defer this if walking coordinates prove costly. Report it as deferred, not as passed.

## Docs to update

- `okf/k1.md`: fill the task cards and TMMi basis summary from this design. The owner's page check against the class copy stays an open checkbox.
- `README.md` "Current prototype": add a short "Play K1" paragraph and the `check-k1` command.
- `okf/declarations.md`: add an AI-use row for K1 that states the owner-decides-via-questions arrangement.

## Left to the builder

- Exact desk station coordinates and hint wording, checked against the art.
- Exact reaction lines, within the meaning given above, in K3's short style.
- How the scope summary is phrased for each combination.
