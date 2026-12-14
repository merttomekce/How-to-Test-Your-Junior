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
| K1-C01 | Pre-test and post-test | K1-LO1 | Sam’s email (E1) reports refund requests from players who “loaded my save and couldn’t finish the job.” Which is the test goal that follows from this need? A. Ship a bug-free game. B. No player gets stuck after loading a checkpoint. C. Test every mission before launch. D. Publish the Design wiki page so every team can find it. | **B** (1 pt). 2.1 G1 · P1.1 · **Apply** |
| K1-C02 | Pre-test and post-test | K1-LO2 | Yesterday’s build lost the map pin after loading, but the delivery still completed. Which rule would catch the missing pin? A. Missions should work after loading a save. B. The delivery must complete after loading. C. Three checks: completed steps kept; map shows the current objective; reaching it advances the mission. D. Check checkpoints if you have time. | **C** (1 pt). 2.1 G1 · P1.2 · **Analyze** |
| K1-C03 | Pre-test and post-test | K1-LO3 | The rule is written. Which plan best makes every team keep using it? A. Post a reminder in the team chat. B. Update the wiki page; teams can find it there. C. Put the steps in every mission’s test template; Pia owns the rule and checks one team’s notes each sprint. D. Tell Sam it is ready because it is written down. | **C** (1 pt). 2.6 G2 · P2.1 + G1 · P1.3 · **Evaluate** |
| K1-C04 | Pre-test and post-test | K1-LO3 | Pia says the taxi team follows the rule because it is on the wiki. Jay’s notes (E4: pickup/drive/fare “Pass”, then “Checkpoints: see Design wiki”, with no save-load step) contradict this. Best next step? A. Believe Jay’s “we always check” and tell Sam it is ready. B. Add the steps to the taxi notes quietly; do not bother Sam. C. Log the gap, give it to Pia as owner, and report it honestly to Sam. D. Leave it out; it is only one team. | **C** (1 pt). 2.6 G2 · P2.4 (subpractices 1–3) · **Evaluate** |
| Q5-1 | Pre-test | LO5-1 | A developer’s change note says “the login button is visible again”. The rule says the button is visible and the login succeeds. What should the reviewer do? a) Approve, the button is back · b) Compare the change with both parts of the rule and log any gap with an owner · c) Approve, the developer tested it locally · d) Mention it in chat | **b** · 1 point. A peer review checks the work product against its rule, and each issue is recorded and resolved (PR G2 P2.1, P2.3). |
| Q5-1 | Post-test | LO5-1 | A fix note says “the cart icon shows the count again”. The rule says the count is shown and checkout uses that count. What should the reviewer do? a) Approve, the count is back · b) Compare the change with both parts of the rule and log any gap with an owner · c) Approve, the developer tested it locally · d) Mention it in chat | **b** · 1 point. Same basis as the pre-test. |
| Q5-2 | Pre-test | LO5-2 | After a fix, the page loads 30% faster. Does this show the fix works? a) Yes, faster means fixed · b) No, speed and correct behavior are checked separately · c) Yes, if the CPU load is also lower · d) Only if users stop complaining | **b** · 1 point. Non-functional results do not verify functional behavior. Each needs its own check (NFT G5). |
| Q5-2 | Post-test | LO5-2 | After a patch, a game holds 60 FPS in every scene. Can the team close the bug “quest marker missing”? a) Yes, 60 FPS means fixed · b) No, the marker is checked separately from the frame rate · c) Yes, if memory use is also lower · d) Only if players stop reporting it | **b** · 1 point. Same basis as the pre-test. |
| Q5-3 | Pre-test | LO5-3 | When should a team set the response-time target for a load test? a) Before the test, as an exit criterion · b) After seeing the results · c) Only if the test fails · d) A target is not needed if the average is good | **a** · 1 point. Non-functional exit criteria are defined before execution (NFT G2 P2.3). |
| Q5-3 | Post-test | LO5-3 | A frame-time target for a game is agreed. In which traffic do you measure? a) Normal and the busiest realistic case · b) Normal only · c) The empty test map · d) Any, then average them | **a** · 1 point. Tests run where the risk is and are compared with the agreed criterion (NFT G2 P2.3, G5 P5.1). |

# Pilot plan

Run the pilot with the other team in the co-group before Week 12. Include at least three participants. Recruit additional participants if needed. Record results and observations anonymously.[^course-brief]

| Field | Plan |
| --- | --- |
| Date and team member running the pilot | |
| Participating team and total headcount | |
| Material version and test procedure | |

# Pilot results and revisions

| Anonymous participant code | Pre-test score | Post-test score | Duration (min) | Observation or task the participant struggled with |
| --- | --- | --- | --- | --- |
| | | | | |

| Finding | Revision made | Related task or file |
| --- | --- | --- |
| | | |

Include the pre-test and post-test results, observations, and reasons for revisions in the [design document](submission.md). Summarize the results and revisions in the class demo.

[^course-brief]: Course brief, pp. 6–10.
