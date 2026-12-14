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

## K2 starter plan

The [K2 worksheet](k2.md) brings together the Test Planning and Test Monitoring and Control goals, draft tasks, and assessment links.

## Learning alignment

Add one row per outcome. Connect the TMMi basis, task, feedback, and assessment question in each row.

| Outcome and Bloom's level | TMMi basis | Task | Feedback and misconception | Assessment question |
| --- | --- | --- | --- | --- |
| LO5-1 · Evaluate · Review a code change against its acceptance rule and justify whether to request a revision or accept it with evidence. | 3.5 Peer Reviews · G2 · P2.1, P2.3 · pp. 105–106 | K5-01 | Approving because the pin is back ends in **stuck**. Misconception: “The pin came back, so the bug is fixed.” | Q5-1 (pre and post) |
| LO5-2 · Analyze · Distinguish functional verification from performance measurement and explain why a smoother frame rate does not confirm a fix. | 3.4 Non-functional Testing · G5 · P5.1 · p. 101 | K5-02 | Choosing “the frames look smooth, so the fix works” skips the depot check. Misconception: “The frames are smooth, so the fix works.” | Q5-2 (pre and post) |
| LO5-3 · Apply · Measure under normal and heavy load and compare the results with a non-functional exit criterion defined in advance. | 3.4 Non-functional Testing · G2 · P2.3 · pp. 97–98; G5 · P5.1, P5.3 · pp. 101–102 | K5-02 | Without a target the rig cannot rate the run. Normal traffic only ends in **lag** or **pending**. Misconception: “It passed in normal traffic, so it is fine.” | Q5-3 (pre and post) |

## TMMi mapping

Use the copies of TMMi v2.0 and TAMAR shared in class. Cover at least two goals in depth through tasks in each selected unit. The TMMi Foundation publishes the [Framework Model v2.0](https://www.tmmi.org/download/tmmi-framework-model-v2-0/) and [TAMAR](https://www.tmmi.org/download/tmmi-assessment-method-application-requirements/). Record page numbers from the copy used in class.

| Content or task ID | Unit | Process area | Goal | Practice or TAMAR clause | Source, version, and page |
| --- | --- | --- | --- | --- | --- |
| K5-01 | K5 | 3.5 Peer Reviews | G2 Perform Peer Reviews | P2.1 Conduct peer reviews · P2.3 Resolve issues identified in peer reviews | TMMi Framework Model v2.0, pp. 105–106 |
| K5-02 | K5 | 3.4 Non-functional Testing | G2 Establish a Non-functional Test Approach | P2.3 Define non-functional exit criteria | TMMi Framework Model v2.0, pp. 97–98 |
| K5-02 | K5 | 3.4 Non-functional Testing | G5 Perform Non-functional Test Execution | P5.1 Execute non-functional tests · P5.3 Establish test log | TMMi Framework Model v2.0, pp. 101–102 |
| E5-3 (context) | K5 | 3.5 Peer Reviews | G1 Establish a Peer Review Approach | P1.1 Develop peer review procedures | TMMi Framework Model v2.0, p. 104 |

## Case, evidence, and task flow

Write the company profile, triggering incident, and role of the learner as a team. Connect evidence and tasks using the tables below.

| Evidence ID | Type | Fictional document, observation, or data | Linked task |
| --- | --- | --- | --- |
| E5-1 | Change note | Iris’s RC-43 note: “The map refreshes after the save loads. The pin comes back.” It does not mention the delivery. | K5-01 |
| E5-2 | Rule | K1 checkpoint rule: after a load, the box stays in the car, the pin is on the map and the depot takes the box. | K5-01 |
| E5-3 | Procedure | Studio review checklist: compare the change with its rule, write each finding with an owner and a status, keep it open until a retest passes. | K5-01 |
| E5-4 | Metric | Profiler capture, normal traffic: 14 ms a frame, pin after 0.3 s. | K5-02 |
| E5-5 | Metric | Profiler capture, harbor at rush hour: 22 ms a frame, pin after 2.4 s. | K5-02 |
| E5-6 | Criterion | Technical art budget note signed by Kai: 16.7 ms a frame (60 FPS) and the pin within 1 second of loading. | K5-02 |

| Task ID | Learner's decision or action | Evidence ID | Expert answer, rationale, and TMMi basis | Next step in the flow |
| --- | --- | --- | --- | --- |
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
| “The frames are smooth, so the fix works.” | K5-02 · `perf`, ending **stuck** | The rig measures frame time, not the delivery. Garage 18 still fails at the depot on RC-43. Performance and functional results answer different questions. NFT G5, PR G2 P2.1 |
| “The pin came back, so the bug is fixed.” | K5-01 · `change`, `diff`, ending **stuck** | The checkpoint rule asks for the box, the pin and the depot. Iris’s note covers only the pin. A review compares the change with the whole rule. PR G2 P2.1 |
| “It passed in normal traffic, so it is fine.” | K5-02 · `load`, ending **lag** | The risk is in the busy harbor. The exit criterion is checked where the risk is, and the harbor run misses the budget. NFT G2 P2.3, G5 P5.1 |

The team authors the [TMMi mapping, evidence, expert answers, and misconceptions](declarations.md).[^course-brief]

[^course-brief]: Course brief, pp. 2–6, 8–10.
