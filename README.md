# How to Test Your Junior?

**SENG 440 · Master game design and development guide**

[Play How to Test Your Junior?](https://how-to-test-your-junior.vercel.app/) · [Play offline](#studio-tour)

You arrive outside **Popstar Games** on your first day as a junior employee. The studio is about to launch **Grand Test Auto**. A playtester loaded a checkpoint midway through a city mission and the next objective vanished from the map. Can the player still progress if they know where to go? With one test window left, the Project Manager needs a release recommendation backed by results from the right build.

[Building and controls](#building-and-controls) · [Roles and routes](#roles-and-routes) · [Release meeting](#release-meeting) · [Technical design](#technical-design) · [Learning goals](#learning-goals) · [Current prototype](#current-prototype)

> **Project status** — The studio includes the playable [K1 case](#play-k1) on floor 1, [K2 case](#play-k2) on floor 2, [K3 case](#play-k3) on floor 3, [K4 case](#play-k4) on floor 4, [K5 case](#play-k5) on floor 5 and [K6 case](#play-k6) on floor 6, character creation, office side jobs and department guides. The full six-department release meeting remains a design goal. See [Building a department](#building-a-department) to add a case.

## Building and controls

### The walk to work

Select **New game**, choose a portrait, enter a name and select **Start my day**. A bus stop, trees and a lit studio sign frame a short walk to the front doors. A small WASD hint fades after the first movement. Crossing the threshold brings the player into the lobby, facing the receptionist.

Introduce yourself to Mina, choose one of seven jobs, collect your badge and thank her or ask for directions. Ride to your department, approach the lead and press **E** to hear the assignment. The elevator leaves you free to explore. Picking a reply moves straight to the next line or back to the map. Your own portrait appears during personal actions such as eating lunch or washing your hands. The Project Manager’s question reaches the team through the lead.

> “Yesterday a playtester picked up a package, saved at a checkpoint and came back later. The package was still in the car, but the map no longer showed the drop-off point. Can you check today’s build and see if other missions are affected?”

### Visual direction

Use original pixel art with the warmth and readable room layouts of a cozy top-down RPG. *Stardew Valley* is a reference for the outdoor-to-indoor transition and the scale of the rooms. Design the studio’s architecture, characters, furniture, signs and animations specifically for Popstar Games.

- **Outside** — Show the building façade, pavement and street in a slightly elevated view. The camera follows the player and stops at the map edges.
- **Inside** — Show one floor at a time as a roofless cutaway with connected rooms. A central corridor links the rooms to the elevator. Doorways stay visible, so the player can walk from a meeting room to a desk without opening a room menu.
- **2.5D depth** — Draw the floors as flat tiles. Show the tops and fronts of desks, cabinets and walls. Use the character’s feet to decide when a chair or colleague should appear in front of them. Fade a tall foreground object if it hides the character.
- **Orientation** — Give every floor a distinct landmark, a numbered sign and a department name. Repeat the same elevator position and interaction prompt on all eight floors. Use text and symbols alongside color.

### Eight floors

The street is outside the building. **G + floors 1–6 + floor 7 = eight indoor floors.** The elevator sits halfway along the far-right wall of every floor. The floor number matches the unit number throughout K1–K6.

| Button | Department | Rooms and landmarks | What happens here |
| --- | --- | --- | --- |
| G | Reception | Front doors, badge desk, directory | Choose a role, receive the incident report and find the elevator. |
| 1 · K1 | Game Design | City map, design desks, policy board | Define what every mission must restore when a player loads a checkpoint. |
| 2 · K2 | Production | Planning room, task board, countdown clock | Budget the test window and respond to changing results. |
| 3 · K3 | Build & Release | Build terminal, save archive, test stations | Prepare a build and reproduce the reported problem. |
| 4 · K4 | Player Support | Ticket desk, training room, handoff board | Assign responsibility from the first report through retesting. |
| 5 · K5 | Engineering & Art | Code review table, effects workstation, profiling rig | Review a change and measure how the map performs under load. |
| 6 · K6 | Quality Assessment | Interview desk, evidence wall, assessment table | Assess the studio’s process and propose a measurable improvement. |
| 7 | Project Manager’s Office | Assistant’s desk, release meeting room | Present the evidence, recommend a launch decision and see the consequences. |

### Controls

| Input | In the office or on the street | In a panel |
| --- | --- | --- |
| **W / A / S / D** | Walk up, left, down or right. | W/S moves through choices or floors. |
| **Shift** | Hold while moving to run at 1.6× walking speed. | — |
| **F** | Toggle fullscreen. | Also works in menus outside character creation. |
| **M** | Toggle sound, including footsteps. | — |
| **E** | Talk, inspect, use the elevator, get coffee, sit down or stand up. | Confirm a selection or advance dialogue. |
| **C** | Sip a coffee you picked up. | — |
| **B** | Open your bag, contacts and wallet. | Close the bag. |
| **P** | Open Pocket Star, your studio phone. | Close the phone home screen. |
| **N** | Show or hide the illustrated mini map. The red arrow shows your position and facing direction. | — |
| **Arrow keys / Enter** | Alternative movement and interaction controls. | Navigate and confirm. |
| **1 / 2 / 3** | — | Select a numbered mission response directly. |
| **Tab** | Open the district map, current objective and evidence notebook. | Close the notebook. Keep normal focus navigation inside other panels. |
| **H / ?** | Read the current department guide on floors 1–6. | Close the guide. Dialogue stays independent. |
| **Esc** | Pause the game. | Go back or leave without confirming a choice. |

Gold corners mark the nearby interaction. **Settings** in the main menu or pause screen lets you switch to IJKL, Q for interaction and Space to run. Adjust volume, enlarge panel text or reduce motion to disable camera easing and animated transitions.

**On a phone**, hold an arrow or slide your thumb across the pad to steer. Tap **Run** to switch pace and tap the gold action button near a person, object or door. The top row opens the phone, bag, notebook, sound and pause controls. Turn the phone sideways for a wider view.

Walk to the elevator and press **E**. Its panel shows G through 7, the current floor, the next objective and a short label for each department. Select a destination and confirm. The character steps out just to the left of the elevator. Closing the panel keeps the player on the current floor. Freeze walking while a panel is open.

Players can revisit any department without losing evidence. An early visit to the Project Manager reveals which reports are still missing. A blocked test is a valid report, so a player can reach the meeting even when the defect remains unresolved.

## Roles and routes

**One badge, one release, six departments.** The player keeps the same job throughout a run. The selected job determines the first message, the workstation the player operates and which decisions they own. Colleagues handle specialist work on the other floors. The player can question them, request a check or challenge a conclusion.

For example, a Build & Release junior selects the build at the K3 terminal. A Producer visiting the same floor asks the engineer to show the build ID and decides whether to reserve time for another run. Both see the same recorded result.

| Floor | Playable role | Key decision |
| --- | --- | --- |
| K1 | Junior Game Designer | What should a player see and be able to do after loading a checkpoint? |
| K2 | Junior Producer | Which test gets the remaining time? |
| K3 | Junior Build & Release Engineer | Which build and save can reproduce the report? |
| K4 | Junior Player Support Specialist | Who owns the next step, and when can the ticket close? |
| K5 | Junior Game Programmer | Does the proposed change address the observed failure? |
| K5 | Junior Technical Artist | Is the objective marker visible and within the frame-time budget? |
| K6 | Junior QA Tester | Which process claims can the studio support with records? |

### How the departments connect

1. **G · Choose a badge.** Start with a briefing from the selected department. Even a K6 starter can open an assessment plan before the test records arrive.
2. **K1 and K2 · Agree on the target.** Define how mission progress should resume and decide how much time to reserve for verification.
3. **K3, K4 and K5 · Investigate.** Link the run to the support ticket, review the suspected change and check performance. Missing player steps can send the junior to K4 before K3. A proposed fix can send them back to K3 for a retest.
4. **K2 and K6 · Review the evidence.** Update the release plan with the actual results. Assess what the records say about the studio’s testing practices.
5. **7 · Meet the Project Manager.** Give a recommendation, hear the decision and review how earlier choices affected the outcome.

Each decision offers two or three plausible actions. After a choice, show the immediate consequence in the room and record its effect in the notebook. The elevator allows exploration in any order. When a task needs an earlier record, the colleague explains what is missing and points to its source. The notebook distinguishes **pending**, **completed** and **blocked** work. Opening a room alone never completes its task.

### K1 · Junior Game Designer

**Policy and institutionalization** · 2.1 Test Policy and Strategy · 2.6 Implementation and Habit

At the city map, a designer asks, “If you remember the address and can deliver the package without a marker, should the checkpoint test pass?”

- **K1-01 · Set the acceptance rule.** Compare the mission specification with the test policy. Decide which checks to include. Did the game preserve completed steps? Does the map show the current objective? Does reaching the destination advance the mission? K3 records each selected check separately.
- **K1-02 · Make the check repeatable.** Choose between a one-time chat reminder and a reusable checkpoint checklist with an owner. Check whether the team behind a different mission, picking up a passenger across town, used the same checklist.

**Handoff** — K2 receives the test priorities. K3 receives the expected behavior. K6 can compare the documented policy with the second mission’s records.

### K2 · Junior Producer

**Planning and monitoring** · 2.2 Test Planning · 2.3 Test Monitoring and Control

The production board shows one open test station and a short window before the release meeting.

- **K2-01 · Plan the window.** Divide the available time between an uninterrupted playthrough, a checkpoint reload, a second mission and a possible retest. Name the launch criteria and record anything that will remain uncovered.
- **K2-02 · Compare the plan with progress.** Reopen the board after K3 and K5 report. If the checkpoint test is blocked, choose whether to recover the save, move another test or recommend delaying launch. Show how the choice affects time and coverage.

**Handoff** — K3 receives a test order. Floor 7 receives the revised plan, the evidence behind it and any risk the Producer recommends accepting.

### K3 · Junior Build & Release Engineer

**Design, execution and environment** · 2.4 Test Design and Execution · 2.5 Test Environment

The Project Manager asks whether the issue also affects the release candidate (RC), the build proposed for launch.

- **K3-01 · Prepare the test station.** Compare yesterday’s build with the RC in the manifest. Check the environment and locate a compatible save made after pickup but before delivery. Restore missing data, run a comparison on the older build or record why the requested test is blocked.
- **K3-02 · Design the check.** Choose between playing straight through and reloading the checkpoint after pickup. Write down the expected result before running the test. After loading, the package should still be in the car, the map should show the drop-off point and delivering the package should advance the mission.
- **K3-03 · Run and report.** Compare each observation with the expected result. Record the build ID, environment, save, steps, expected behavior, observations and verdict. Preserve the original run if a fix produces a new build.

**Handoff** — K2 receives the verdict and remaining uncertainty. K4 links the run to the ticket. K5 can investigate which part failed. An uninterrupted playthrough can pass while checkpoint recovery on the RC remains untested.

### K4 · Junior Player Support Specialist

**Organization and test process infrastructure** · Level 3 · Test Organization · Test Training Program · Test Process and Integration

Two playtesters report a missing destination after loading a checkpoint. One remembered the address and completed the delivery. The other drove to the same address, but the game never registered the delivery.

- **K4-01 · Triage the reports.** Ask for the build, mission, checkpoint and steps taken after loading. Decide whether to link the tickets or investigate the symptoms separately. Name the Project Manager as the escalation contact and assign an owner for the fix.
- **K4-02 · Teach the handoff.** Walk a new colleague through a sample report. Decide what to capture, who requests a retest and which result allows Support to close the ticket.

**Handoff** — K3 receives reproducible steps. K5 receives the distinct symptoms. K6 receives a record of who followed up and whether a retest took place.

### K5 · Junior Game Programmer or Junior Technical Artist

**Reviews and non-functional testing** · Level 3 · Peer Reviews · Non-functional Testing

Two monitors show the same checkpoint loading. On one, the mission log lists the delivery but the map shows no destination. On the other, the marker appears after a noticeable pause in a crowded district.

- **K5-01 · Review the checkpoint change.** The Programmer compares the proposed change with K1’s rules. Check whether the map refreshes before the game restores the active objective. Request a revision or accept the change with supporting evidence. Record the review finding and its owner.
- **K5-02 · Profile the map update.** The Technical Artist reloads the same checkpoint under normal and heavy load. Record when the marker appears and compare frame times with the agreed budget. Check separately whether reaching the destination advances the mission.

The selected specialist leads their own task and reviews the colleague’s result. A visitor from another department requests both findings and decides whether they support the same explanation.

**Handoff** — K3 receives a build and retest request if the code changes. K2 receives the open review findings and performance risks. A smoother frame rate alone cannot confirm a functional fix.

### K6 · Junior QA Tester

**Assessment and improvement** · TAMAR · assessment planning, evidence, ratings, maturity level decision and improvement recommendations

At the evidence wall, a lead says, “We test checkpoint recovery in every mission.” The junior can compare that claim with the policy, the delivery and passenger pickup checklists, support tickets, test runs and peer reviews.

- **K6-01 · Check the claim.** Define the assessment scope and compare the interview with independent records. Mark supported claims, contradictions and missing evidence. Request a missing record from the relevant floor or document the gap.
- **K6-02 · Recommend an improvement.** Explain which ratings the evidence supports and whether a maturity level decision is justified. Choose an improvement, assign an owner and decide how to measure adoption in the next release.

**Handoff** — The Project Manager receives the assessment rationale and one follow-up action. A successful delivery test tells the team little about how consistently other mission teams check saved progress.

## Release meeting

The Project Manager asks two questions. **Can we launch with the current checkpoint system? What should we change before the next release?** The first answer draws on the current build and launch criteria. The second draws on K6’s assessment.

| Evidence at the meeting | Player recommendation | Consequence shown in the ending |
| --- | --- | --- |
| The RC restores the expected progress and markers in the tested missions, and the remaining launch criteria are met. | Recommend launch. | The debrief identifies which missions and checkpoints the team verified. |
| Loading a checkpoint prevents players from advancing on the RC. | Delay launch for a fix and retest the affected missions. | The team prevents a progression blocker from reaching players. The ending shows the schedule cost. |
| Only an older build or an uninterrupted playthrough passed, or the reload was blocked. | Request a targeted RC check before deciding. | The team records the unanswered question and who will resolve it. |
| A risk is still open and the player recommends shipping anyway. | Explain the exposure and ask the Project Manager to accept it. | If accepted, a later player report can bring the issue back to Support. The debrief links the report to the missing check. |

**Example run.** The Producer reserves a retest slot. Build & Release needs a save from just after pickup, so Support retrieves one from a playtester. Reloading it on the RC reproduces the missing marker. Driving to the address still completes the delivery. Engineering fixes the map update, and the Producer uses the reserved slot to verify the fix on a new build. The Project Manager reviews K6’s findings and sees that only the delivery mission has a recorded checkpoint test. Before approving launch, the Project Manager requests a second check on the passenger pickup mission.

End each run with a short timeline of decisions, their consequences, remaining uncertainty and the relevant TMMi or TAMAR concepts. Let the player replay with a different badge. Discovering a defect early enough to prevent a bad release counts as a successful investigation.

## Technical design

**Language and platform** — Write the game in **JavaScript** for desktop browsers. Use **HTML5 Canvas** for the map, sprites and animation, and **HTML and CSS** for dialogue, the elevator panel, the notebook and the debrief. This keeps the existing browser prototype useful and lets students play from a downloaded folder without installing an engine or running a server.

| Component | Responsibility |
| --- | --- |
| World and camera | Load the street and eight indoor maps. Draw ground tiles, depth-sorted characters and props, then overhead details. Start with 16 × 16 pixel tiles, integer scaling and image smoothing disabled. |
| Movement | Read held keys each frame. Use elapsed time, normalize diagonal movement and check collisions at the character’s feet. Clear held keys on focus loss. |
| Interactions | Pick the nearest reachable colleague, door or workstation and show one short prompt. On exit, return keyboard control to the player. |
| Floor transitions | Store an elevator arrival point on each indoor map. Prevent an automatic return trip by requiring a fresh interaction after arrival. |
| Tasks | Give each task a stable ID, a responsible role, required records, choices, consequences and follow-up tasks. Keep narrative content separate from movement and drawing code. |
| Shared case | Track the badge, location, remaining test time, tickets, builds, test runs, review findings and assessment notes. Link records by ID so the same run appears on every floor. |

**Branching rule.** Derive the meeting summary from recorded decisions and evidence. Keep the build, scenario and verdict together. A blocked check leaves the question open. A new build requires a new run. Revisiting a completed task must not spend time twice or duplicate a report.

## Learning goals

The target learner is a software testing student new to TMMi or a newly hired test engineer. Plan for **30–45 minutes** of independent play. A first run includes one specialist role, shorter interactions with the other departments and a closing discussion.

By the end of a run, the learner should be able to do the following.

1. Turn a test policy into a repeatable check and identify evidence of its use on another mission (K1).
2. Prioritize a limited test window and revise the plan when progress differs from expectations (K2).
3. Prepare the environment, execute a checkpoint recovery test and explain exactly what its result establishes (K3).
4. Assign responsibility for a defect and distinguish a peer review finding from a measured performance issue (K4 and K5).
5. Compare claims with independent records, justify the limits of an assessment and propose a measurable improvement (K6).

### Course records

This README is the reference for the game design. The [OKF index](okf/index.md) links to the supporting course records. The seven in-game jobs are separate from the six contributors’ [unit assignments](okf/registration.md).

- **Content** — Follow the [course requirements](okf/requirements.md). The team authors the final evidence, expert answers and misconceptions. In the [design worksheet](okf/design.md), map each task to the official TMMi v2.0 goal and practice or TAMAR clause, including the page from the class copy. Cover at least two goals in depth per selected unit.
- **Learning checks** — Include at least six original evidence items, six active decisions and three explained misconceptions. Give each decision a visible consequence and explain the reasoning behind it.
- **Assessment** — Prepare at least eight questions mapped to the outcomes, with an answer key for the pre-test and post-test. Record timing, anonymous feedback and revisions from at least three participants in the [pilot worksheet](okf/pilot.md).
- **Delivery** — Use the [submission checklist](okf/submission.md) for the playable material and editable sources, user guide, demo video, design document and [declarations](okf/declarations.md).

## Building a department

Start your department branch from current `main`, or merge `main` into an existing branch. Keep the common cast, guide, inputs and mission engine shared. Put the playable case and its tests on the department branch. Use [Mission Flow Developer](skills/seng440-mission-flow/SKILL.md) and [Floor Guide Designer](skills/seng440-floor-guide/SKILL.md) with the [project skills](AGENTS.md).

| Floor | Lead / colleague (people IDs) | Department focus |
| --- | --- | --- |
| 1 | Leo 1 / Pia 10 | Policy and repeatable practice |
| 2 | Ada 2 / Ben 11 | Planning and adjustment |
| 3 | Owen 3 / Noor 12 | Test design, execution and environment |
| 4 | June 4 / Dev 13 | Ownership and training |
| 5 | Kai 5 / Iris 14 | Reviews and non-functional checks |
| 6 | Zoe 6 / Emre 15 | Assessment evidence |

1. **Arrival.** Mina (0) assigns one fixed badge. Start a case only on interaction with the registered department lead whose ID matches the floor. Sam (7) owns the release question. The junior (logical speaker 9, selected portrait 16 or 17) operates their own station or asks the specialist to run a check as a visitor. The current engine runs one case per day. Other floors remain open for visits.
2. **Conversation.** Show the speaker portrait, a short request and two or three choices. Offer a real refusal or handoff. Give the second colleague a task which changes what can happen next. Each option should change the route, evidence or outcome. Esc leaves the question open. Follow the gold marker and press E to resume.
3. **Learning.** Edit [learning.js](material/learning.js) using the scope in [registration](okf/registration.md). The HUD shows the objective and the question mark opens a separate explanation. Keep hints independent of choices. Treat prototype examples as drafts until the team checks the wording and sources against its course records.
4. **Evidence.** Append records to the notebook. Preserve previous builds and blocked checks. On 7, have Sam explain the scope of the recommendation, consequences for the player and studio and what remains unknown. Let players review decisions or restart.

Add a classic `<script defer src="kN.js"></script>` after [missions.js](material/missions.js) and before [game.js](material/game.js) in [index.html](material/index.html). Write each answer in the player's voice. The choice itself is the reply. An optional `hint(node)` supplies directions when another colleague is asked for help. This small example shows the interface. Replace the sample floor, content and outcomes with the team’s case.

```js
Missions.register({
  floor: 1, title: 'K1', start: 'offer',
  scene(id, data) {
    if (id === 'offer') return {
      at: 1, speaker: 1, goal: 'Meet Leo',
      text: 'Sam needs a checkpoint rule. Can you help as our ' + data.badge + '?',
      options: [
        {label: 'Draft it with Pia.', to: 'review', set: {owner: 'Pia and Junior'}},
        {label: 'Ask Leo to take over.', to: 'review', set: {owner: 'Leo'}}
      ]
    }
    return {floor: 7, at: 7, speaker: 7, goal: 'Meet Sam',
      ending: 'Owner assigned', text: data.owner + ' will document the checkpoint rule.'}
  },
  records: data => data.owner ? [['Owner', data.owner]] : []
})
```

Use a stable scene ID for each decision. `at` is a numeric person ID or a station ID from the unit’s optional `stations` array, e.g. `{id:'bench', label:'Test bench', x:120, y:253, range:24}`. Coordinates use the 560 × 315 map. `speaker` selects a portrait. A choice merges its `set` fields into a new record and adds its `log` or label to history. Keep scene evaluation free of side effects. A change of target or floor sends the player back to the map. Endings have an `ending` title instead of options.

Run `node skills/seng440-testing/scripts/check-studio.cjs` for reachability and `node skills/seng440-testing/scripts/check-browser.cjs` with Playwright and Chrome for the offline tour. Add a branch test that walks every choice with all seven badges, checks every new target and reopens a pending conversation. Play through a release meeting in the browser.

## Current prototype

### Play K1

Pick **Junior Game Designer**, ride to **1 · Game Design** and talk to Leo below the city model. Sam's email reports refund requests from players who loaded a save and could not finish a mission. At the design desk on the top left, turn that email into a test goal and write the checkpoint rule. Pia asks how teams will keep using the rule and says the taxi team already follows it. Ask Jay right of the city model for his team's notes, or take Pia at her word, then answer Sam on 7. The other six badges bring a department perspective, and Leo writes the rule for them.

The [K1 module](material/k1.js) has seven endings, from **A rule that sticks** to **A rule on paper**. After Sam's decision, **Tab** shows the expert path for each choice with its TMMi v2.0 reference. The [K1 worksheet](okf/k1.md) holds the mapping. The first department lead you take a job from sets the day's case, so a visitor who accepts Leo's job plays K1 instead of their home floor.

### Play K2

Choose **Junior Producer**, take the elevator to **2 · Production** and speak to Ada. At the rightmost chair under the sprint board, press **E** to book Rig 3 and set the launch rule. The other six badges ask Ada to edit the board. Ben on the left can secure the missing file before the 40-minute test window. Only test orders and late recovery spend those minutes. Walking and reading take no test time.

Get Owen’s report on 3 and Kai’s on 5. Return to the board on 2 to revise the order. Visit June on 4 if you need the save and Owen on 3 for any retests. Give Sam your recommendation on 7. **H** opens the floor guide and **Tab** shows the original order, coverage, remaining risks and, after the meeting, the reasoning behind the decisions.

The [Production module](material/k2-production.js) has ten endings. The [K2 worksheet](okf/k2.md) maps both decisions to the evidence and practice references. The other departments supply reports within this case. Start a new day to play their own assignments.

### Play K3

In VS Code choose **Play Popstar Games (Chrome)** and press **F5**, or open the offline HTML file. Pick **Junior Build & Release Engineer** for hands-on access to Rig 3. The other six badges bring a department perspective and ask Owen to operate the rig. Ride to **3 · Build & Release**. Walk over to Owen in the blue cap and press **E**. You can accept, ask Noor for a save or decline and arrange a handoff with Sam.

Talk to Tess in the lobby or Arda near the server racks for a chat or directions. Look for a coffee prompt at the street vending machine, reception counter or break areas on 2, 3 and 4. Carry your cup between floors and sit at a nearby seat. Press **E** to stand up on the same walkable spot.

### Play K4

Pick **Junior Player Support Specialist** and ride to **4 · Player Support**. Talk to June near the desks on the left and press **E**. Read the two playtester tickets at the support desk in the lower right. Gather the missing details, decide how to file the two symptoms and name an owner for each step. Take the steps to Owen on 3, teach Ken the handoff with Dev on 4, ask Owen for the RC-43 retest and report to Sam on 7. The other six badges ask June to work the desk.

The [K4 module](material/k4.js) keeps the same builds and saves as K3. The [K4 worksheet](okf/k4.md) lists the decisions, records and ten endings. Each run plays one case, so start K3 or K4 on a new day.

Press **H** on floor 4 for the guide. Use **Tab** outside dialogue to review the ticket history. A verified closure requires a full delivery from both Dock 17 and Garage 18 on RC-43. The browser checks below use Playwright and Chrome.

```sh
node skills/seng440-testing/scripts/check-k4.cjs
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k4
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k4 --visitor
```

### Play K5

Pick **Junior Game Programmer** or **Junior Technical Artist** and ride to **5 · Engineering & Art**. Talk to Kai in the middle of the floor and press **E**. Review Iris’s RC-43 change against the checkpoint rule at the coding desk in the upper left, decide what to do with the finding and when to close it. Set a frame-time target with Kai, then measure the map at the profiling rig in the lower right. Ask Owen on 3 to retest RC-44 and report to Sam on 7. The Programmer operates the coding desk, the Technical Artist operates the rig and the other five badges ask Kai.

The [K5 module](material/k5.js) keeps the same builds and saves as K3 and K4 and adds RC-44, Iris’s revision. The [K5 worksheet](okf/k5.md) lists the decisions, evidence, misconceptions and ten endings.

```sh
node skills/seng440-testing/scripts/check-k5.cjs
```

### Play K6

Open the [evidence desk](material/k6.html) offline or collect a badge, meet Zoe on 6 and talk to Emre. **How to assess** explains the sample. Classify the records, review the two missions, cite a source for each practice and decide what the Level 2 coverage permits. Preview an improvement plan and submit it. In the studio, visit Sam on 7 and open the notebook with Tab for the breakdown. The [K6 worksheet](okf/k6.md) describes the sample and provisional rubric.

Run `node skills/seng440-testing/scripts/check-k6.cjs` to exercise both packet sizes, report validation, handoff and scoring for all seven badges.

Run `node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k6` with Playwright and Chrome to verify the submitted report survives **Continue**. Append `--visitor` for the Support badge. Esc keeps an unfinished worksheet in the current session. File it before reloading to keep the report.

### A day in the studio

The clock starts at **09:00**. Two seconds of active play advance it by one minute. Menus, dialogue and hidden tabs pause the clock. At **19:00** the light stays at evening settings and play continues without a deadline. Continue restores the clock and current floor routine.

Watch for short coffee breaks and conversations on every office floor. Colleagues wait when you stand in their path. Department leads and task contacts keep their usual positions. Stand still to see the junior check a watch, read a phone or stretch.

In **Settings**, switch **Music** and **Ambient sounds** independently. **M** mutes all audio. **Reduced motion** freezes staff walks and suppresses idle gestures, floating conversation bubbles and particles. The game synthesizes the soundtrack and room sounds locally.

### Breaks, friends and your desk

You start with **24 credits** and **80 energy**. Noon adds 12 credits once. Walking uses energy and running uses more. Rest on a seat for three energy per second and a change of music. You can still walk, run and complete cases at zero energy or zero credits.

| Item | Credits | Energy | Where |
| --- | ---: | ---: | --- |
| Filter coffee | Free | 8 | Any coffee bar |
| Espresso | 3 | 16 | Any coffee bar |
| Latte | 5 | 24 | Any coffee bar |
| Apple cookie | 2 | 10 | Café coffee bar on G |
| Salad | 6 | 30 | Rosie on G |
| Cheese sandwich | 7 | 35 | Rosie on G |

Carry one coffee at a time and press **C** to drink it. Lunch includes a cold drink and is available once per day. Press **B** to eat a cookie or share one when standing near someone you have met. Ask about their day and share a cookie to progress from **Met** to **Friendly** to **Close friend**. Each action counts once per person. Check **People I know** in your bag.

Look for a mint nameplate on your badge floor. Approach the chair and press **E** to arrange a fern, lamp or stack of books. Inspect a landmark to unlock the postcard frame. Placing a decoration you already use swaps the two spots. Select **Sit and recharge**, then press **E** to stand. Your bag, credits, energy, contacts and desk layout are saved with your day.

### Explore the studio

Press **P** for messages, contacts, a floor map, your postcard gallery, keepsakes and awards. Reply to Tess for the first clue. Look for one small collectible on each floor from G through 7 and press **E** to pick it up. A red square on the map marks your position. Mint dots mark people. The map leaves hidden objects for you to discover.

Choose **Use computer** at your home desk. Popstar OS includes a notepad, studio inbox, photo viewer and music player. Save a note of up to 180 characters, then print it into your bag. Messages and notes stay in the local game. Each new day starts a fresh collection, score and set of eight awards.

| Floor | What to try |
| --- | --- |
| G and 4 | Use each water cooler once for 10 energy. |
| 1 and 7 | Select a channel on the studio TV to see a landmark close-up. |
| 2 and 6 | Print the saved desk note. A new print replaces the previous copy. |
| 3 | Toggle the office lighting. |
| 5 | Select a soundtrack or return to automatic floor music. |
| 1 and 5 | Play Star Hopper. Both cabinets share your best completed score for the day. |

**Star Hopper** — Move left or right with the arrow keys, your movement keys or the on-screen buttons. Catch gold stars and dodge purple rocks for 12 waves. Three hits end the run. Press **Space** to pause and **Esc** to leave. The office clock and case stay paused during play.

### Meet the studio

Meet Rosie at the café counter on G. Press **E** to order lunch or ask about her apple cookies. Ask **What smells so good?** before or after lunch for one free apple cookie per game day. The bag groups snacks and drinks under **Food**, purchased pieces under **Wardrobe**, and postcards, collectibles and printouts under **Keepsakes**. **Studio** shows your badge, desk and pay.

Each of the eight floors has a lead, a colleague with a side job and three more people. Talk to Remy outside for directions. Once you have a badge, a mint speech bubble marks a side job. Ask **Do you have a job for me?** Get the answer from a teammate and return to the person who asked. **Tab** shows the task and the names. These jobs are separate from the K1–K6 records. Floors 1–6 have playable cases, while Sam on floor 7 offers the meeting-room tour before a case is active. Leo keeps his city-model tour back while a case is in progress.

| Floor | Lead | Side job | Other staff | Tools in the story |
| --- | --- | --- | --- | --- |
| G | Mina | Tess | Can, Ayla, Ali | Staff list and badge printer |
| 1 | Leo | Pia | Ece, Max, Jay | Blender and Unreal Engine |
| 2 | Ada | Ben | Lina, Cem, Nia | Jira and Teams |
| 3 | Owen | Noor | Arda, Deniz, Maya | Git, Jenkins and Rig 3 |
| 4 | June | Dev | Ken, Joy, Selin | Zendesk and OBS |
| 5 | Kai | Iris | Eren, Lara, Noah | C++, Blender and Unreal Engine |
| 6 | Zoe | Emre | İpek, Omar, Duru | TestRail and Excel |
| 7 | Sam | Bora | Mei, Grace, Alex | Jira and Excel |

The **CAFE** is on the left of the ground floor (G). Press **E** to enter, get lunch or coffee, or sit at a table. Leave through **OFFICE** on the right. Every floor has a **WC** at the far right, just past the elevator. Press **E** near a door or sink. Leave through **OFFICE** on the left to return to the same floor. The green bin near each elevator takes paper and the empty can from lunch. The tools in the table are part of the fictional studio. The browser game runs locally with no extra software.

Follow the gold marker. Noor stands near the elevator, Owen stands by the middle desk and Rig 3 is the lower-left workstation. Press **E** to resume after leaving a conversation. Use **H** outside dialogue for the 2.4 and 2.5 guide. **Tab** shows the records and decision history. Travel to **7** and speak to Sam to review the release. Returning early keeps the case open.

The [K3 module](material/k3.js) simulates a comparison build, a release candidate and a changed build. It records the setup, steps, expected result, observations and verdict for each run. The ten endings depend on the handoff, evidence and recommendation. Restart to try another badge. Use **Continue** to resume a saved day. Floors 1 to 6 have playable cases. A combined release meeting remains planned.

Run these checks from the repository root. The first seven use Node alone. The browser tests require Playwright and Chrome.

```sh
node skills/seng440-testing/scripts/check-studio.cjs
node skills/seng440-testing/scripts/check-k1.cjs
node skills/seng440-testing/scripts/check-k2.cjs
node skills/seng440-testing/scripts/check-k3.cjs
node skills/seng440-testing/scripts/check-k4.cjs
node skills/seng440-testing/scripts/check-k5.cjs
node skills/seng440-testing/scripts/check-k6.cjs
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k1
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k2
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k2 --visitor
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k2 --garage
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k5
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k5 --artist
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k6
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --controls
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --daily
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --explore
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --social
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --office
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k3
node skills/seng440-testing/scripts/check-browser.cjs material/index.html --k3 --visitor
```

### Career and case progress

The goal panel tracks the current assignment. Open the notebook to see milestones and best results. Each department awards up to 40 XP for progress and 10 more for an endorsed result. Each colleague's help request earns 5 XP once. Replaying a case can improve its best score. Handing it off earns no case XP.

Every 50 XP raises your level. Sam promotes you to Associate at 150 XP with endorsements from three different departments. Your training badge still determines your role. Use the same name when starting another day to keep career progress. A different name replaces the single local save.

### Studio tour

**Online play** — [Open the game](https://how-to-test-your-junior.vercel.app/) on a computer or phone. The hosted game loads room art on first visit and keeps separate browser saves from the local HTML file.

**Publishing** — The Vercel project `how-to-test-your-junior` follows the GitHub `main` branch. Vercel builds from `material/` using [vercel.json](material/vercel.json) and serves the generated `dist/` folder at the same game URL after a successful production deployment.

Clone the repository or extract the ZIP. Keep the contents of `material/` together and open [`material/index.html`](material/index.html) directly in a desktop browser. No server or installation is required.

Walk right from the bus stop and up to the glass doors. Approach Mina at the reception desk and press **E** to choose a badge. Walk to the elevator on the right and select your home floor. Introduce yourself to your colleague, then explore freely. Each department has its own layout, from the city model in Design to the server racks in Build & Release. The Project Manager's office on 7 has a private desk and a meeting area. The notebook tracks your badge, visits and introductions.

**Hem Club** — Walk east past the coffee machine to the striped shop. Press **E** at the door and again at the counter or a rack. Choose **All**, **Men**, **Women** or **Kids**. The shoe shelf opens **Shoes**. The bench next to it lets you rest. See your full outfit alongside the front, side and back views of your in-game sprite. Changing categories keeps the draft. Select the portrait or full-length illustration to enlarge it. **Reset** restores your current outfit. **Buy & wear** charges the total for new pieces only. **Wear** applies free or previously purchased pieces. **Done** discards any unconfirmed changes. Walk south to exit. Hair color and skin tone are free. Mix tops (2–5 cr), bottoms (2–3 cr), shoes (1–3 cr), bags, hats, neckwear and accessories (1–2 cr). Haircuts cost 2 cr. Continue keeps your wardrobe for the day.

**Saving and resuming** — One day is saved locally in the current browser. Reopen the same file in the same browser profile and select **Continue**. The map position, badge, notebook, side jobs and pending case are restored. Press the interaction key at the marked target to reopen a conversation. Starting a new day replaces the previous save when you submit the character form. Moving the game folder, clearing browser data or changing case content can make a save unavailable. If the browser blocks storage, progress lasts only until you reload.

Press **E** near a landmark to see a close-up. Look for the directory in reception, the city model, the sprint board, the server racks, the recording booth, the concept painting, the evidence wall and the glass meeting room. **Esc** returns you to the same spot. These stops are optional and do not change the release case.

The [older ticketing preview](material/preview.html) is separate from the tour. It still contains the K1–K6 menu and two K2 decisions.

| Existing file | Current purpose |
| --- | --- |
| [`material/index.html`](material/index.html) | Studio tour, HUD and accessible dialogs. |
| [`material/world.js`](material/world.js) | Map geometry, movement, colleagues, jobs and interactions. |
| [`material/actors.js`](material/actors.js) | Pixel character designs, walk frames and portraits. |
| [`material/render.js`](material/render.js) | Camera, scenery, depth order and animation. |
| [`material/interiors.js`](material/interiors.js) | Room geometry, seated characters, landmarks and detail views. |
| [`material/game.js`](material/game.js) | Travel, active case, input, panels and sound effects. |
| [`material/life.js`](material/life.js) | Studio clock, staff movement, breaks and conversations. |
| [`material/daily.js`](material/daily.js) | Energy, budget, purchases, social activity and personal desks. |
| [`material/explore.js`](material/explore.js) | Phone, floor map, computer apps, interactive devices, collections and awards. |
| [`material/explore.css`](material/explore.css) | Phone, mini map and arcade panel layout. |
| [`material/arcade.js`](material/arcade.js) | Star Hopper controls, rendering and scores. |
| [`material/soundscape.js`](material/soundscape.js) | Floor music and environmental audio. |
| [`material/session.js`](material/session.js) | Local settings, autosave, map reconstruction and case replay. |
| [`material/missions.js`](material/missions.js) | Department registry, choices, history and run state. |
| [`material/k1.js`](material/k1.js) | Policy and institutionalization case on floor 1 ([K1 worksheet](okf/k1.md)). |
| [`material/k2-production.js`](material/k2-production.js) | Production board, test orders, release decisions and [K2 worksheet](okf/k2.md). |
| [`material/k3.js`](material/k3.js) | Build & Release simulation and checkpoints on floor 3. |
| [`material/k4.js`](material/k4.js) | Player Support tickets, training and retest case on floor 4 ([K4 worksheet](okf/k4.md)). |
| [`material/k5.js`](material/k5.js) | Engineering & Art review and profiling case on floor 5 ([K5 worksheet](okf/k5.md)). |
| [`material/k6.js`](material/k6.js) | Quality Assessment case packet, scoring and floor 6 flow ([K6 worksheet](okf/k6.md)). |
| [`material/evidence.js`](material/evidence.js) | Evidence sorting, practice rating and improvement plan desk for K6. |
| [`material/k6.html`](material/k6.html) | Standalone offline K6 evidence desk entry page. |
| [`material/k6.css`](material/k6.css) | Layout and styling for the K6 evidence desk and assessment form. |
| [`material/learning.js`](material/learning.js) | Independent department objectives and help. |
| [`material/office.js`](material/office.js) | Team tools, short jobs and staff handoffs. |
| [Portrait sheet](material/art/portraits.png) | Sixteen faces in people ID order, four per row. See [art notes](material/art/portraits.md). |
| [`material/studio.css`](material/studio.css) | HUD and panel layout. |
| [`material/art/`](material/art/) | [Playable pixel backgrounds and prompts](material/art/pixel/), earlier reference art and the Popstar typeface with its source. |
| [`material/preview.html`](material/preview.html) | Standalone legacy preview. |
| [`material/scenario.js`](material/scenario.js) | Unit definitions and shared scene registry. |
| [`material/k2.js`](material/k2.js) | Legacy ticketing preview tasks. |
| [`material/simulation.js`](material/simulation.js) | Evidence, choices, feedback and navigation. |
| [`material/styles.css`](material/styles.css) | Current layout and visual styles. |

### Implementation order and acceptance checks

1. **Build the walk to work.** Test the street, lobby, badge desk and all eight elevator stops. Check that walls block movement, doorways stay passable and closing a panel restores movement.
2. **Connect the first investigation.** Check K1’s checkpoint rules against K2’s test order and K3’s run records. Verify an older-build pass, a baseline-only pass, a blocked reload and both pass and fail outcomes on the RC.
3. **Complete K4–K6.** Carry the ticket through Support, both K5 workstations and the assessment room. Verify that a changed build triggers a new test request and that missing evidence stays visible.
4. **Test every badge and ending.** Start once with each of the seven roles. Check that all six departments contribute, early visits to the Project Manager give directions, and no route requires a passing test to finish. Confirm a fresh run clears the previous case.
