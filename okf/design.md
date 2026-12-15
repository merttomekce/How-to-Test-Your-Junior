---
type: Template
title: Material design
description: Design card, TMMi mapping, and learning alignment.
status: draft
sources:
  - id: course-brief
    resource: SENG 440 – TMMi Learning Material Project (course brief, 3 November 2026)
---

# Design card

| Component | Team input |
| --- | --- |
| Target learner and context | Prior knowledge, conditions of use, and a 30–45 minute individual session. Keep the learner profile to half a page. The default learner is a student who has taken software testing and is new to TMMi, or a newly hired test engineer. Justify any other profile. |
| Scope | The [shared material](registration.md) covers K1–K6. Unit owners describe the purposes and goals of their process areas. |
| Learning outcomes | Write 3–5 measurable outcomes. At least two must be at the apply, analyze, or evaluate level. |
| TMMi content | Use the reference mapping below. |
| Case and evidence | Units share a fictional company, triggering incident, and learner role. Include at least six original evidence items in the submission. |
| Task mechanics | Units open from a shared entry screen and use evidence, decisions, reasoned feedback, and scenes that follow from the learner's choices. Include at least six active task points in the submission. Confirm the K6 format against the [course registration](registration.md). |
| Feedback and misconceptions | Explain the reasoning behind the feedback for each task and record at least three misconceptions. |
| Assessment and pilot | Record the [pre-test, post-test, and pilot notes](pilot.md). |

The course brief requires both the design card and the alignment table.[^course-brief]

## K2 Production

The [Production worksheet](k2.md) describes the two playable decisions. The teaching content and assessment keys await team review.

## Learning alignment

Add one row per outcome. Connect the TMMi basis, task, feedback, and assessment question in each row.

| Outcome and Bloom's level | TMMi basis | Task | Feedback and misconception | Assessment question |
| --- | --- | --- | --- | --- |
| K4-A · Analyze reports for distinct symptoms | 3.1 (draft) | K4-01 · E4-1 to E4-4 | Compare Kit’s delivery with Ozan’s before merging | K4-Q1, Q2 |
| K4-B · Apply the responsibility split | 3.1 (draft) | K4-01 · assign owners | Sam handles escalation. An unassigned fix leaves Owen without a new build. | K4-Q3, Q4 |
| K4-C · Evaluate closure evidence | 3.1 and 3.3 context (draft) | K4-02 · E4-4 and E4-7 | The notebook distinguishes merge time, retest coverage and closure. | K4-Q5, Q6 |
| K4-D · Apply a checklist and evaluate a trainee’s report | 3.2 (draft) | K4-02 · E4-5 and E4-6 | Dev checks whether Owen can repeat Ken’s report. | K4-Q7, Q8 |
| LO1-1 · Apply · Given E1 (Sam: “1 in 20 refund requests… I loaded my save and couldn’t finish the job”), derive a test goal traceable to that business need that a test can show. | 2.1 Test Policy and Strategy · G1 · P1.1 · pp. 28–29 | K1-01 | Choosing “bug-free” hears “No test can prove a game is bug-free.” Choosing “test every mission” hears that it says what we will do, not what we want to learn. A vague goal ends in **A rule nobody can check**. | Q1-1 (pre and post) |
| LO1-2 · Apply · Write the checkpoint policy rule as separate pass/fail checks tied to the goal, so a missing map pin cannot hide behind a finished delivery. | 2.1 Test Policy and Strategy · G1 · P1.2 · p. 29 | K1-01 | The delivery-only rule hears “Yesterday’s build passes that rule, and the map pin was missing.” A vague rule ends in **A rule nobody can check**. | Q1-2 (pre and post) |
| LO1-3 · Evaluate · Judge a claim that a team uses the rule by checking its records (E4), embedding the rule in every mission’s test template with a named owner, monitoring use, and logging/reporting any gap to the owner and Sam. | 2.6 Implementation and Habit · G2 · P2.1 · pp. 68–69; P2.4 subpractices 1–3 · pp. 69–70; G1 · P1.3 · p. 68 | K1-02 | A chat reminder ends in **A forgotten reminder**. Unchecked claims, a wiki-only plan or a quiet fix end in **A rule on paper**. Claiming every team uses the rule after reading E4 ends in **Job lost**. Misconception: “Written policy = practice.” | Q1-3, Q1-4 (pre and post) |
| LO2-1 · Apply · Schedule a test order and define exit criteria within 40 minutes. | 2.2 G2 P2.2, P2.4 and G4 P4.1 | K2-01 | Booking three initial runs leaves time for only one retest. | Q2-1 (pre and post) |
| LO2-2 · Analyze · Compare time and coverage by build and justify corrective action. | 2.3 G1 P1.1 and G3 P3.2 | K2-02 | Recovering a file takes time and leaves the run open until Owen tests it. | Q2-2 (pre and post) |
| LO5-1 · Evaluate · Review a code change against its acceptance rule and justify whether to request a revision or accept it with evidence. | 3.5 Peer Reviews · G2 · P2.1, P2.3 · pp. 105–106 | K5-01 | Approving because the pin is back ends in **stuck**. Misconception: “The pin came back, so the bug is fixed.” | Q5-1 (pre and post) |
| LO5-2 · Analyze · Distinguish functional verification from performance measurement and explain why a smoother frame rate does not confirm a fix. | 3.4 Non-functional Testing · G5 · P5.1 · p. 101 | K5-02 | Choosing “the frames look smooth, so the fix works” skips the depot check. Misconception: “The frames are smooth, so the fix works.” | Q5-2 (pre and post) |
| LO5-3 · Apply · Measure under normal and heavy load and compare the results with a non-functional exit criterion defined in advance. | 3.4 Non-functional Testing · G2 · P2.3 · pp. 97–98; G5 · P5.1, P5.3 · pp. 101–102 | K5-02 | Without a target the rig cannot rate the run. Normal traffic only ends in **lag** or **pending**. Misconception: “It passed in normal traffic, so it is fine.” | Q5-3 (pre and post) |
| LO6-1 · Analyze · Establish which checkpoint tests the records document across delivery and passenger pickup. | 2.4 G3 · P3.2, P3.4 · TAMAR §§3.2–3.3 | K6-01 A–C | Reopen the cited row and identify the mission, build or observation still missing from the justification. | Q6-1 (pre and post) |
| LO6-2 · Evaluate · Justify a practice rating and the limits of a Level 2 conclusion. | 2.6 G2 · P2.1, P2.4 · TAMAR §3.4 | K6-02 A–B | Trace the conclusion back to the monitored practice and show which coverage gaps affect the decision. | Q6-2 (pre and post) |
| LO6-3 · Create · Turn a documented gap into a follow-up that another person can verify. | 2.6 G2 · P2.4 · TAMAR §3.5.3 and course improvement task | K6-02 C | Preview the next review and identify any missing owner, data source, measurement rule or review date. | Q6-3 (pre and post) |

The [K6 worksheet](k6.md) uses one offline evidence-sorting activity, accessible directly or through floor 6. Both use K5’s RC-43 timeline. The K6 rows use published v2.0 references pending comparison with the course copies. See the [reading guide](k6.md#reference-guide-for-the-author) for page numbers.

## TMMi mapping

Use the copies of TMMi v2.0 and TAMAR shared in class. Cover at least two goals in depth through tasks in each selected unit. The TMMi Foundation publishes the [Framework Model v2.0](https://www.tmmi.org/download/tmmi-framework-model-v2-0/) and [TAMAR](https://www.tmmi.org/download/tmmi-assessment-method-application-requirements/). Record page numbers from the copy used in class.

| Content or task ID | Unit | Process area | Goal | Practice or TAMAR clause | Source, version, and page |
| --- | --- | --- | --- | --- | --- |
| K4-01 | K4 | Test Organization | G2 | [P2.1 and P2.3](k4.md#tmmi-mapping) | TMMi v2.0 pp. 75–77 |
| K4-02 | K4 | Test Training Program | G2 | [P2.1–P2.3](k4.md#tmmi-mapping) | TMMi v2.0 pp. 85–86 |
| K4-02 | K4 | Test Process and Integration | G1, context only | [P1.2](k4.md#tmmi-mapping) | TMMi v2.0 pp. 88–89 |
| K1-01 | K1 | 2.1 Test Policy and Strategy | G1 Establish a Test Policy | P1.1 Define test goals · P1.2 Define test policy | TMMi Framework Model v2.0, pp. 28–29 |
| K1-02 | K1 | 2.6 Implementation and Habit | G2 Implement infrastructure | P2.1 Develop and maintain test processes · P2.4 Monitor implementation, subpractices 1–3 | TMMi Framework Model v2.0, pp. 68–70 |
| K1-02 | K1 | 2.6 Implementation and Habit | G1 Establish Governance | P1.3 Assign authority for test process improvement | TMMi Framework Model v2.0, p. 68 |
| K2-01 | K2 | 2.2 Test Planning | G2 and G4 | [P2.2, P2.4 and P4.1](k2.md#tmmi-mapping) | TMMi v2.0 pp. 35, 37, 40 |
| K2-02 | K2 | 2.3 Test Monitoring and Control | G1 and G3 | [P1.1 and P3.2](k2.md#tmmi-mapping) | TMMi v2.0 pp. 45, 50 |
| K5-01 | K5 | 3.5 Peer Reviews | G2 Perform Peer Reviews | P2.1 Conduct peer reviews · P2.3 Resolve issues identified in peer reviews | TMMi Framework Model v2.0, pp. 105–106 |
| K5-02 | K5 | 3.4 Non-functional Testing | G2 Establish a Non-functional Test Approach | P2.3 Define non-functional exit criteria | TMMi Framework Model v2.0, pp. 97–98 |
| K5-02 | K5 | 3.4 Non-functional Testing | G5 Perform Non-functional Test Execution | P5.1 Execute non-functional tests · P5.3 Establish test log | TMMi Framework Model v2.0, pp. 101–102 |
| E5-3 (context) | K5 | 3.5 Peer Reviews | G1 Establish a Peer Review Approach | P1.1 Develop peer review procedures | TMMi Framework Model v2.0, p. 104 |
| K6-01 A · scope | K6 | Planning | Define sample | §3.2 | TAMAR 2.0, pp. 11–14 |
| K6-01 B–C · E6-1 to E6-8 | K6 | Data management | Trace sources and check coverage | §§3.3.1–3.3.2 | TAMAR 2.0, pp. 14–15 |
| K6-02 A · E6-2, E6-3, E6-6, E6-8 | K6 | 2.4 Test Design and Execution | G3 Perform Test Execution | P3.2 Execute test cases, P3.4 Establish test log | TMMi v2.0, pp. 53, 57–58 |
| K6-02 A · E6-1, E6-2, E6-7 | K6 | 2.6 Implementation and Habit | G2 Implement Infrastructure | P2.1 Develop and maintain test processes, P2.4 Monitor implementation | TMMi v2.0, pp. 67–70 |
| K6-02 A–B | K6 | Process component rating | Explain a decision and its limits | §§3.4.1–3.4.3, Table 3.1 | TAMAR 2.0, pp. 15–19 |
| K6-02 C | K6 | Reporting and improvement | Record a gap and action | §§3.5.1, 3.5.3 and the course improvement task | TAMAR 2.0, pp. 19, 21–22 and brief p. 4 |

## Case, evidence, and task flow

Write the company profile, triggering incident, and role of the learner as a team. Connect evidence and tasks using the tables below.

| Evidence ID | Type | Fictional document, observation, or data | Linked task |
| --- | --- | --- | --- |
| E4-1 to E4-4 | Tickets, replies and reproduction logs | [Port delivery records](k4.md#evidence) | K4-01 |
| E4-5 to E4-7 | Training example, trainee report and retest logs | [Training and retest records](k4.md#evidence) | K4-02 |
| K1 · E1 | Email | Sam: “Last month, 1 in 20 refund requests said: ‘I loaded my save and couldn’t finish the job.’ I don’t want that at launch.” | K1-01 |
| K1 · E2 | Wiki draft | “Missions should work after loading a save. Test it if you have time.” Author: Leo · Last edit: 8 months ago · Owner: none · Reviewed by: none · Views in 3 months: 2 | K1-01, K1-02 |
| K1 · E4 | Test notes | Hotel Run · RC-42 · own template: pick up passenger Pass, drive to the hotel Pass, fare paid Pass, then “Checkpoints: see Design wiki.” No step loads a save or checks the map pin. | K1-02 |
| E2-1, E2-2 | Incident, board and file list | [Rig 3 schedule and required checks](k2.md#evidence) | K2-01 |
| E2-3 to E2-7 | Run reports, change, profile and save | [Build-specific observations and remaining time](k2.md#evidence) | K2-02 |
| E5-1 | Change note | Iris’s RC-43 note: “The map refreshes after the save loads. The pin comes back.” It does not mention the delivery. | K5-01 |
| E5-2 | Rule | K1 checkpoint rule: steps kept, objective on the map, the mission moves on. For Garage 18: the box stays in the car, the pin is on the map and the depot takes the box. | K5-01 |
| E5-3 | Procedure | Studio review checklist: compare the change with its rule, write each finding with an owner and a status, keep it open until a retest passes. | K5-01 |
| E5-4 | Metric | Profiler capture, normal traffic: 14 ms a frame, pin after 0.3 s. | K5-02 |
| E5-5 | Metric | Profiler capture, harbor at rush hour: 22 ms a frame, pin after 2.4 s. | K5-02 |
| E5-6 | Criterion | Technical art budget note signed by Kai: 16.7 ms a frame (60 FPS) and the pin within 1 second of loading. | K5-02 |
| [E6-1 to E6-8](k6.md#source-register) | Studio case packet | Seven initial records plus the requested Taxi 04 run. Keep the K5 Garage 18 outcome and compare builds separately. | K6-01, K6-02 |

| Task ID | Learner's decision or action | Evidence ID | Expert answer, rationale, and TMMi basis | Next step in the flow |
| --- | --- | --- | --- | --- |
| K2-01 · board | Allocate Rig 3, set launch criteria and request the file. | E2-1, E2-2 | Schedule Drive and Dock first. Keep two slots for both reloads on the new build. TPL G2 P2.2, P2.4 and G4 P4.1 | Ben, Owen and Kai |
| K2-02 · board | Compare actual progress with the booking and revise the order. | E2-3 to E2-7 | Retest on RC-43, document the remaining gap and request more time when needed. TMC G1 P1.1 and G3 P3.2 | June or Owen if needed, then Sam |
| K6-01 | Select builds, classify records and request a log or document the gap. | E6-1 to E6-8 | Trace each reload to its build and mission. See the [draft rubric](k6.md#guided-answers-and-learning-score) and TAMAR §3.3. | Review notes |
| K6-02 | Cite sources, rate practices, check coverage and propose one action. | K6-01 notes | Unrated areas leave the level NR. Review practice justifications separately. TAMAR §§3.4–3.5. | Preview, submit and review with Sam |
| K1-01 · `draft` | Decide where to start with the old wiki page. | E2 | Set the goal first. Publishing the page as it is skips the goal and keeps the vague rule. TPS G1 P1.1 | `goal`, or `habit` after publishing |
| K1-01 · `goal` | Choose the test goal from Sam’s email. | E1 | No player gets stuck after loading a checkpoint. The goal answers Sam’s business need and a test can show it. TPS G1 P1.1 | `rule` |
| K1-01 · `rule` | Choose the rule for the page. | E2 | Three checks: steps kept, objective on the map, the mission moves on. Each check passes or fails on its own, so a missing map pin cannot hide behind a finished delivery. TPS G1 P1.2 | `habit` |
| K1-02 · `habit` | Choose how every team will use the rule. | E2 | Put it in every mission’s test template. Pia owns it and checks one team’s notes each sprint. A rule becomes a habit when it is part of the process, has an owner and someone checks its use. IH G2 P2.1, G1 P1.3 | `claim` |
| K1-02 · `claim` | Pia says the taxi team follows the rule. | E2 | Read the taxi team’s notes. A claim is not proof of use: only the team’s records are. IH G2 P2.4 | `notes`, `jay` or `decision` |
| K1-02 · `jay` | Jay says: “Checkpoints? Sure, we always check them!” | — | Ask to see the Hotel Run notes. A claim is not proof of use. IH G2 P2.4 | `notes` or `decision` |
| K1-02 · `notes` | The notes have no checkpoint step. | E4 | Log the gap, give it to Pia as owner and tell Sam. Issues are tracked to closure. IH G2 P2.4 | `decision` |
| K1-02 · `decision` | Sam asks: is this rule ready for every mission team? | E4 | Roll it out. Pia owns it, and the taxi team’s gap is with her. IH G2 P2.4 | ending |
| K5-01 · `change` | Choose what to check RC-43 against. | E5-1, E5-2 | Compare it with the checkpoint rule. The note covers only the pin. PR G2 P2.1 | `diff`, or `budget` after an approval |
| K5-01 · `diff` | Decide what to do with the missing delivery step. | E5-2, E5-3 | Log the finding with Iris as owner and status open, and ask for a revision. A chat message leaves no record. PR G2 P2.3 | `iris`, or `budget` after an approval |
| K5-01 · `iris` | Decide when the finding closes. | E5-3 | When Owen retests Garage 18 on RC-44. A merge does not show the issue is resolved. PR G2 P2.3 | `budget`, or `owen` after the rig |
| K5-02 · `budget` | Choose the target before the rig run. | E5-6 | Write 16.7 ms a frame and the pin within 1 s first. Exit criteria come before execution. NFT G2 P2.3 | `load` |
| K5-02 · `load` | Choose the traffic to load. | E5-4, E5-5 | Normal traffic and the harbor at rush hour. Test where the risk is. NFT G5 P5.1 | `perf` |
| K5-02 · `perf` | Decide what the rig result means. | E5-4, E5-5, E5-6 | Log it, then drive Garage 18 to the depot. Frame time does not verify the delivery. NFT G5 P5.3 | `functional`, `owen` or `decision` |
| K5-02 · `owen` | Choose the RC-44 retest scope. | E5-2 | Dock 17 and Garage 18, all the way to the depot. Only the same steps on the new build confirm the fix. PR G2 P2.3 | `decision` with Sam |

## Misconceptions

| Misconception | Task where it appears | Explanation shown to the learner and TMMi basis |
| --- | --- | --- |
| “A completed drive proves the checkpoint works.” | K2-01 · criteria and RC-42 report | Owen can deliver by memory with a missing pin. Define separate reload checks. TPL G2 P2.4 |
| “Getting the save closes the block and proves the fix.” | K2-02 · June | Recovery can consume the final slot. A new run on RC-43 is still needed. TMC G3 P3.2 |
| A failed delivery means no test took place. | K6-01 · E6-6 · Contradicts | Emre asks whether a failed run still occurred. Revisit the reload and depot observation, then revise the label. 2.4 G3 P3.2 and P3.4. |
| A change note verifies the fix. | K6-01 · E6-5 · Supports | Emre asks for a record of execution. Compare Iris’s change note with E6-6. TAMAR §3.3.2. |
| A few strong practices establish Level 2. | K6-02 · Level 2 achieved | Emre points to the four areas outside scope. Inspect the coverage grid and revise the decision. TAMAR §§3.4.2.6 and 3.4.3. |
| “Written policy = practice.” | K1-02 · `claim`, `jay`, `notes`, endings **A rule on paper** and **Job lost** | Pia assumes the rule is followed because it is written down. E4 even cites the wiki, but no step carries out the checks. A claim, or a link to the wiki, is not proof of use: only the team’s records are. IH G2 P2.4 |
| “The frames are smooth, so the fix works.” | K5-02 · `perf`, ending **stuck** | The rig measures frame time, not the delivery. Garage 18 still fails at the depot on RC-43. Performance and functional results answer different questions. NFT G5, PR G2 P2.1 |
| “The pin came back, so the bug is fixed.” | K5-01 · `change`, `diff`, ending **stuck** | The checkpoint rule asks for the box, the pin and the depot. Iris’s note covers only the pin. A review compares the change with the whole rule. PR G2 P2.1 |
| “It passed in normal traffic, so it is fine.” | K5-02 · `load`, ending **lag** | The risk is in the busy harbor. The exit criterion is checked where the risk is, and the harbor run misses the budget. NFT G2 P2.3, G5 P5.1 |

The team authors the [TMMi mapping, evidence, expert answers, and misconceptions](declarations.md).[^course-brief]

[^course-brief]: Course brief, pp. 2–6, 8–10.
