---
type: Template
title: Assessment and pilot
description: Pre-test, post-test, anonymous observations, and revisions.
status: draft
sources:
  - id: course-brief
    resource: SENG 440 – TMMi Learning Material Project (course brief, 3 November 2026)
---

# Pre-test and post-test

For MR8, prepare at least eight questions, map them to the [learning outcomes](design.md), and include an answer key.[^course-brief]

| Question ID | Pre-test or post-test | Outcome ID | Question | Correct answer and scoring |
| --- | --- | --- | --- | --- |
| Q1-1 | Pre-test | LO1-1 | A support manager reports: “Last quarter, 1 in 10 customers who reset their password could not log in afterward.” Which is a test goal that follows from this need? a) Release software with no defects · b) No customer is locked out after resetting a password · c) Run every test case before release · d) Put the password policy on the intranet | **b** · 1 point. A test goal is traceable to the business need and a test can show it (TPS G1 P1.1). |
| Q1-1 | Post-test | LO1-1 | Sam’s email (E1) reports refund requests from players who “loaded my save and couldn’t finish the job.” Which is the test goal that follows from this need? a) Ship a bug-free game · b) No player gets stuck after loading a checkpoint · c) Test every mission before launch · d) Publish the Design wiki page so every team can find it | **b** · 1 point. Same basis as the pre-test. |
| Q1-2 | Pre-test | LO1-2 | After a page reload, the cart lost its item count, but checkout still went through. Which rule would catch this? a) The cart should work after a reload · b) Checkout must complete after a reload · c) Three checks: items kept; count shown; checkout uses that count · d) Check reloads if there is time | **c** · 1 point. Each check passes or fails on its own, so a missing count cannot hide behind a finished checkout (TPS G1 P1.2). |
| Q1-2 | Post-test | LO1-2 | Yesterday’s build lost the map pin after loading, but the delivery still completed. Which rule would catch the missing pin? a) Missions should work after loading a save · b) The delivery must complete after loading · c) Three checks: completed steps kept; map shows the current objective; reaching it advances the mission · d) Check checkpoints if you have time | **c** · 1 point. Same basis as the pre-test. |
| Q1-3 | Pre-test | LO1-3 | A team has written a new code-review rule. Which plan best makes every team keep using it? a) Announce it in the team chat · b) Put it on the wiki · c) Add it to every pull-request template and name an owner who checks one team’s reviews each sprint · d) Tell the manager it is done because it is written | **c** · 1 point. A rule becomes a habit when it is part of the process, has an owner and someone checks its use (IH G2 P2.1, G1 P1.3). |
| Q1-3 | Post-test | LO1-3 | The rule is written. Which plan best makes every team keep using it? a) Post a reminder in the team chat · b) Update the wiki page; teams can find it there · c) Put the steps in every mission’s test template; Pia owns the rule and checks one team’s notes each sprint · d) Tell Sam it is ready because it is written down | **c** · 1 point. Same basis as the pre-test. |
| Q1-4 | Pre-test | LO1-3 | A lead says every team follows the new release checklist because it is on the wiki. One team’s release notes list their usual steps and “Checklist: see wiki”, with no checklist item ticked. What is the best next step? a) Trust the lead and report that the checklist is in use · b) Quietly tick the items for them · c) Log the gap, give it to the checklist owner and report it to the manager · d) Ignore it, it is only one team | **c** · 1 point. Only a team’s records show the rule is used, and a gap is tracked to closure (IH G2 P2.4). |
| Q1-4 | Post-test | LO1-3 | Pia says the taxi team follows the rule because it is on the wiki. Jay’s notes (E4: pickup, drive and fare “Pass”, then “Checkpoints: see Design wiki”, with no save-load step) contradict this. What is the best next step? a) Believe Jay’s “we always check” and tell Sam it is ready · b) Add the steps to the taxi notes quietly; do not bother Sam · c) Log the gap, give it to Pia as owner, and report it honestly to Sam · d) Leave it out; it is only one team | **c** · 1 point. Same basis as the pre-test. |
| Q2-1 | Pre-test | LO2-1 | One PC has four slots. A cart loses items after refresh. A patch arrives after two slots. Which order covers the report and leaves two patch checks? a) Four ordinary checkouts · b) Ordinary checkout, refresh, then reserve two slots · c) Three ordinary checkouts and a refresh | **b** · 1 point. The order targets the incident and keeps two slots for the new build. TPL G2 P2.2 and G4 P4.1. |
| Q2-1 | Post-test | LO2-1 | Each run takes 10 minutes. In a 40-minute window, what covers normal delivery and the reported Dock reload while keeping both RC-43 checks possible? a) Drive, Dock, Taxi · b) Drive and Taxi · c) Drive and Dock with 20 minutes reserved | **c** · 1 point. The reported checkpoint and baseline fit before the two retests. TPL G4 P4.1. |
| Q2-2 | Pre-test | LO2-2 | The last test slot went to recovering a missing account. What goes in the release report? a) Pass · b) Product failure · c) Blocked attempt, account recovered, new run needed | **c** · 1 point. Recovery enables a future run. TMC G1 P1.1 and G3 P3.2. |
| Q2-2 | Post-test | LO2-2 | Owen passed Taxi on RC-42. June used the last 10 minutes recovering Dock. What supports an RC-43 launch? a) Neither result, ask Owen to book both reloads · b) Taxi passed on the old build · c) The Dock file is available | **a** · 1 point. No reload ran on RC-43. Record the gap and request a new window. TMC G1 P1.1 and G3 P3.2. |
| Q5-1 | Pre-test | LO5-1 | A developer’s change note says “the login button is visible again”. The rule says the button is visible and the login succeeds. What should the reviewer do? a) Approve, the button is back · b) Compare the change with both parts of the rule and log any gap with an owner · c) Approve, the developer tested it locally · d) Mention it in chat | **b** · 1 point. A peer review checks the work product against its rule, and each issue is recorded and resolved (PR G2 P2.1, P2.3). |
| Q5-1 | Post-test | LO5-1 | A fix note says “the cart icon shows the count again”. The rule says the count is shown and checkout uses that count. What should the reviewer do? a) Approve, the count is back · b) Compare the change with both parts of the rule and log any gap with an owner · c) Approve, the developer tested it locally · d) Mention it in chat | **b** · 1 point. Same basis as the pre-test. |
| Q5-2 | Pre-test | LO5-2 | After a fix, the page loads 30% faster. Does this show the fix works? a) Yes, faster means fixed · b) No, speed and correct behavior are checked separately · c) Yes, if the CPU load is also lower · d) Only if users stop complaining | **b** · 1 point. Non-functional results do not verify functional behavior. Each needs its own check (NFT G5). |
| Q5-2 | Post-test | LO5-2 | After a patch, a game holds 60 FPS in every scene. Can the team close the bug “quest marker missing”? a) Yes, 60 FPS means fixed · b) No, the marker is checked separately from the frame rate · c) Yes, if memory use is also lower · d) Only if players stop reporting it | **b** · 1 point. Same basis as the pre-test. |
| Q5-3 | Pre-test | LO5-3 | When should a team set the response-time target for a load test? a) Before the test, as an exit criterion · b) After seeing the results · c) Only if the test fails · d) A target is not needed if the average is good | **a** · 1 point. Non-functional exit criteria are defined before execution (NFT G2 P2.3). |
| Q5-3 | Post-test | LO5-3 | A frame-time target for a game is agreed. In which traffic do you measure? a) Normal and the busiest realistic case · b) Normal only · c) The empty test map · d) Any, then average them | **a** · 1 point. Tests run where the risk is and are compared with the agreed criterion (NFT G2 P2.3, G5 P5.1). |

## K4 question bank for team review

Use the same eight prompts before and after play. Score each response out of one point using the team-approved key. Record both totals out of eight. The team must confirm the answers against the [worksheet](k4.md#learning-alignment) before the pilot.

| Question ID | Use | Outcome ID | Question | Key reference for team review |
| --- | --- | --- | --- | --- |
| K4-Q1 | Both | K4-A | Both maps lost a pin. Which observation distinguishes Kit’s report from Ozan’s? | E4-1 and E4-2 |
| K4-Q2 | Both | K4-A | What would Engineering miss if only Dock 17 reached Owen? | E4-4 |
| K4-Q3 | Both | K4-B | Who keeps the ticket, implements the fix, runs the retest and handles escalation? | K4-01 · owner |
| K4-Q4 | Both | K4-B | Everyone agrees to look at the ticket tomorrow. What assignment is missing and how does that affect Owen? | K4-01 · escalation |
| K4-Q5 | Both | K4-C | RC-43 restores both map pins. What remains to check before closing both tickets? | E4-7 |
| K4-Q6 | Both | K4-C | Both port deliveries pass on RC-43. What can Support tell the players about the taxi mission? | K4-02 · decision |
| K4-Q7 | Both | K4-D | Ken attached a video with no version or checkpoint. What must he add so Owen can load the same state? | E4-6 |
| K4-Q8 | Both | K4-D | Which record shows whether Ken can apply the checklist independently? What would you inspect in it? | E4-5 and E4-6 |

### K4 scoring notes for the facilitator

These observations come from the existing [K4 case](k4.md). Keep them separate from the learner prompts. The team reviews the criteria before use. Award one point when all listed observations are present, allowing equivalent wording.

| ID | Evidence to look for in the response |
| --- | --- |
| K4-Q1 | Kit completed the delivery. Ozan reached the depot but could not deliver. |
| K4-Q2 | The depot rejection after loading Garage 18 would be absent from the run. |
| K4-Q3 | Support keeps the tickets, Iris fixes the defect, Owen retests and Sam handles escalation. |
| K4-Q4 | Nobody owns the fix. Owen has no RC-43 build to retest. |
| K4-Q5 | Load Dock 17 and Garage 18 separately on RC-43 and verify that each delivery succeeds. |
| K4-Q6 | Neither port run tests the taxi mission. Its status remains unknown. |
| K4-Q7 | Include the exact build and the checkpoint or save identifier. |
| K4-Q8 | Inspect Ken’s own report for build, mission, save, steps and expected and observed results. |

For K4, record the badge, ending, time on task and any difficulty distinguishing the map check from a delivery. Start a fresh day for each participant.

## K6 parallel items for owner review

Use one version per sitting. Award one point per item when both criteria are present. Keep the three-point K6 subtotal separate from the in-game score.

| Pair | Pre-test prompt | Post-test prompt | Scoring criteria |
| --- | --- | --- | --- |
| Q6-1 · LO6-1 | A release note promises recovery in every mission. A runner reloads a delivery save and the depot rejects the box. What did the runner establish and what remains open? | A wiki says every mission supports recovery. A runner reloads a passenger save and the fare is paid. What did the runner establish and what remains open? | Identifies the observed run and its result. Limits the finding to the sampled mission. |
| Q6-2 · LO6-2 | Only execution and implementation were sampled. A manager claims Level 2 based on two strong practices. Give a decision and reason. | Only planning and environment were sampled. A manager says Level 2 failed because other areas have no data. Give a decision and reason. | Gives NR and explains that unassessed areas prevent a level decision. TAMAR §§3.4.2.6–3.4.3. |
| Q6-3 · LO6-3 | Propose a next-release measure for missing reload logs. Who checks what, when, and against which target? | Propose a next-release measure for tickets closed without retesting. Who checks what, when, and against which target? | Identifies an owner, source and review point. Specifies a target with an eligible population and the subset meeting the criterion. |

# Pilot plan

Run the pilot with the other team in the co-group before Week 12. Include at least three participants. Recruit additional participants if needed. Record results and observations anonymously.[^course-brief]

| Field | Plan |
| --- | --- |
| Date and team member running the pilot | |
| Participating team and total headcount | |
| Material version and test procedure | |

## K6 pilot protocol

Use the same [K6 worksheet](k6.md) and K5 case version for all participants. Across the group, test both direct entry and entry through floor 6. Assign one entry per learner to avoid giving someone a practice run before measurement.

| Pair | Pre-test task specification | Post-test task specification | Observable criterion |
| --- | --- | --- | --- |
| Q6-1 · LO6-1 | Identify the scope supported by two records. | Repeat with different missions and builds at the same difficulty. | Cites a matching record and identifies an uncovered part of the claim. |
| Q6-2 · LO6-2 | Review a proposed rating against a coverage summary. | Review a different summary with the same number of gaps. | Explains the practice judgment and its effect on the level decision. |
| Q6-3 · LO6-3 | Specify a check for a process gap. | Specify a check for a comparable gap in a new release. | Names an owner, data source, measurable target and review point. |

Review the [parallel items](#k6-parallel-items-for-owner-review) against the course copies and confirm acceptable answers before administering the test.

1. Record anonymous ID, entry point and case version. Administer the pre-test before showing Zoe’s claim.
2. Observe unaided use. Record time spent on scope, sorting and reporting against the proposed 2/4/3 minutes. Note help requests and any record the learner cannot locate.
3. Capture the first judgment and any revision after feedback. Administer the parallel post-test without the worksheet. Log both scores and the reason for any change to the activity.
4. If a participant cannot explain a rating, check whether they could find the evidence, interpret it and connect it to the rule. Record which step failed and retest that step after revision.

# Pilot results and revisions

| Anonymous participant code | Pre-test score | Post-test score | Duration (min) | Observation or task the participant struggled with |
| --- | --- | --- | --- | --- |
| | | | | |

| Finding | Revision made | Related task or file |
| --- | --- | --- |
| | | |

Include the pre-test and post-test results, observations, and reasons for revisions in the [design document](submission.md). Summarize the results and revisions in the class demo.

[^course-brief]: Course brief, pp. 6–10.
