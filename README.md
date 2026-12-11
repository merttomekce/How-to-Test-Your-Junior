# How to Test Your Junior?

*A branching TMMi learning game for SENG 440.*

**Prototype status** · [Run the local preview](#current-repository-and-how-to-run-it) to try K2 in the earlier event-ticketing case. The Popstar Games story, seven junior roles and K3 route below are the design for the next version.

[Junior roles and K1–K6](#junior-roles-and-course-units) · [K3 route](#k3-build-and-release) · [K2 release decision](#k2-release-decision) · [Development handoff](#development-handoff)

## Game premise

**Popstar Games** is a fictional studio preparing to launch **Grand Test Auto**. On your first day as a junior employee, you choose a role and join the team during the final stretch before launch. QA has reported that the finish line can disappear after a race restart. The studio needs to determine what happened, whether the release candidate is affected, and whether the remaining test window is enough to make a decision.

The player experiences the same release from different roles. Each role starts with different information, talks to different teammates, and can take different actions. What the player checks, documents, and communicates changes what the release team knows and how launch day unfolds.

## How a run works (K1–K5)

1. **Choose a role.** Learn the junior employee's responsibilities and receive the first message or task.
2. **Inspect the evidence.** Open items such as a QA report, a build manifest, a test-environment status card, or a progress report.
3. **Make a decision.** Each decision scene offers two or three plausible actions. Where relevant, the choices trade speed against coverage or confidence.
4. **See the consequence.** Show what happened at the studio and explain what the evidence supports. Carry earlier choices into later scenes when they affect the result.
5. **Reach the release meeting.** Show which questions are settled, which risks remain, and what the team decides. End with a short debrief that connects the outcome to the player's decisions and the relevant TMMi practices.

Role selection changes the route. In each decision scene, keep the objective, evidence, choices, and feedback easy to find. The writing can be playful while test results and their consequences stay technically consistent.

## Junior roles and course units

Each junior sees the same incident from a different angle. The table assigns a primary learning unit to each role. K5 has two complementary perspectives. K6 uses the QA role in a separate assessment exercise after the release meeting.

| Unit | Junior role | Task in the studio | Evidence the player produces |
| --- | --- | --- | --- |
| **K1** | **Junior Game Designer** | Compare the race rules with the studio’s test policy. Decide which restart checks belong in the standard review of every race and how to verify that teams use them. | A reusable acceptance checklist and an example of its use on a second race. |
| **K2** | **Junior Producer** | Prioritize tests within the launch window, compare actual progress with the plan and recommend what to do about an unverified race. | A revised test plan and a release recommendation that names the remaining risk. |
| **K3** | **Junior Build & Release Engineer** | Identify the release candidate, prepare the race save, agree on a targeted restart check with QA and run it. | A test record with the build, environment, data, steps, expected and observed results, and verdict. |
| **K4** | **Junior Player Support Specialist** | Route a playtester report to the right people, identify what a new teammate needs to learn and define when QA should hear back about a fix. | A support-to-QA handoff with owners, training needs and a retest checkpoint. |
| **K5** | **Junior Game Programmer** | Review a teammate’s restart change against the race rules. Flag a possible event-ordering issue and request a follow-up check under load. | A peer review comment with a proposed verification step. |
| **K5** | **Junior Technical Artist** | Review the finish effect with the programmer. Compare marker visibility and frame times under load with the agreed performance budget. Check the completion event separately. | A visual and performance comparison linked to the review finding. |
| **K6** | **Junior QA Tester** | Reconstruct what the studio actually tested from QA reports, run logs and interviews. Identify gaps and propose an improvement for the next release. | A TAMAR assessment worksheet with evidence, a justified rating proposal and an improvement action. |

### Scope of each unit

| Unit | Course scope | Process areas or assessment basis |
| --- | --- | --- |
| K1 | Policy and institutionalization | 2.1 Test Policy and Strategy · 2.6 Implementation and Habit |
| K2 | Planning and monitoring | 2.2 Test Planning · 2.3 Test Monitoring and Control |
| K3 | Design, execution and environment | 2.4 Test Design and Execution · 2.5 Test Environment |
| K4 | Organization and test process infrastructure | Level 3 · Test Organization · Test Training Program · Test Lifecycle and Integration |
| K5 | Reviews and non-functional testing | Level 3 · Peer Reviews · Non-functional Testing |
| K6 | Assessment and improvement | TAMAR · assessment planning, evidence, ratings, maturity level decision and improvement recommendations |

**K6 format.** The [course registration notes](okf/registration.md) require a different format for K6. The proposed exercise is a standalone evidence review. The learner defines the assessment scope, compares interview claims with records across races, and marks any missing evidence. They then explain whether the evidence supports a maturity level decision and recommend one improvement with a way to check its effect. A single passing test cannot establish studio-wide maturity.

**Team registration.** The seven roles are fictional. The six contributors record unit ownership in the [registration record](okf/registration.md). Teams in a two-team co-group select three units each. In CO2, each team selects two. Coordinate selections so no two teams register the same unit. The role assignments above leave those selections open.

## K3 Build and Release

**TMMi scope**

- **2.4 Test Design and Execution** covers selecting a test scenario, defining expected behavior, running the test, and recording the result.
- **2.5 Test Environment** covers identifying and preparing the build, environment, and test data needed to run the scenario.

**The junior's assignment**

> QA has seen the finish line disappear after a race restart. Can you check whether this also happens on the release candidate?

| Scene | Choices and actions | What the player learns |
| --- | --- | --- |
| **1. Prepare the test environment** | Inspect the active build. Choose whether to run a comparison on yesterday's build or prepare the release candidate. Check whether the required race save is available. | A test result applies to its recorded build, environment, and data. Missing prerequisites can block the requested run. |
| **2. Design the check with QA** | Choose a normal race or a targeted restart scenario. For the restart check, start from an in-progress race, restart it, and specify what should happen when the player crosses the finish line. | The normal race checks the baseline. The restart scenario exercises the condition in the report. The expected behavior should be defined before the run. |
| **3. Run and interpret the check** | Compare observed behavior with the expected result. Record the build, scenario, and verdict, then share the result with the team. | A passing baseline provides limited evidence about restart behavior. A failed restart check on the release candidate provides a finding the team can act on. A run blocked by missing data leaves the behavior unverified. |

**Expected behavior for the restart scenario.** After restarting the race, the finish marker appears, crossing it completes the race, and the result screen opens.

**Evidence candidates.** A QA report, a list of builds, a test-environment status card, the race specification, a test-run record, and the release team's status report. The team will author the final artifacts and verify the TMMi goal, practice, and page references against the course copy of the framework.

## K2 Release Decision

K2 covers **2.2 Test Planning** and **2.3 Test Monitoring and Control**. In the Popstar Games scenario, the team first decides how to spend its limited test window. Later it compares the plan with actual test progress and decides how to respond to gaps or new findings.

In **K2-01**, the Producer allocates time for the normal race, the restart check and a possible retest. In **K2-02**, the Producer compares the plan with the K3 record and updates the recommendation. Keep the build and scenario visible alongside the verdict so the player can tell which question the run answered.

> **Example handoff from K3** — The release candidate passed a normal race. The restart check was blocked because the in-progress save was missing. The Producer can reserve time to restore the save and rerun the check. Until then, the restart risk remains open.

| Evidence available to the team | Possible consequence |
| --- | --- |
| The release candidate passes the targeted restart check and the team reviews the remaining launch criteria. | The race can remain in the release if the remaining criteria are met. |
| The release candidate fails the targeted restart check. | The team can schedule a fix and retest, postpone the release, or keep the affected race out of the initial release. |
| Only the older build or the normal race passes, or the targeted run is blocked. | The restart issue on the release candidate remains open. The team can arrange a targeted run, change scope, or accept the risk explicitly. If it ships the affected build with the risk open, the issue may surface in player reports. |

These are planned outcome types. A finale should follow from the evidence and the team's decision. Finding a defect gives the team time to act and can be a successful learning outcome even if the release is delayed.

## Learning design and course deliverables

**Target learner.** A software testing student who is new to TMMi, or a newly hired test engineer. The completed material is designed for a 30–45 minute independent session.

**Proposed learning outcomes for the first K3 and K2 routes**

1. Select a build and test environment that can answer a stated release question.
2. Design and carry out a targeted test, then explain what the result establishes and what remains unverified.
3. Compare planned and actual test progress and recommend an action based on the release evidence.

The [course requirements](okf/requirements.md) cover observable outcomes, TMMi mapping, original evidence, active decisions, explained feedback, assessment, piloting, and submission. The project calls for at least six evidence items, six active decisions, three explained misconceptions, and at least eight pre/post-assessment questions mapped to outcomes, with an answer key. Each selected unit needs at least two goals explored in depth through tasks. Use the [design worksheet](okf/design.md) for exact process areas, goals, practices, and page references. The team authors the final mapping, evidence, expert answers, and misconceptions.

The broader course scope lists **K1–K6**. Keep ownership and material format aligned with the [registration record](okf/registration.md), including the course brief's format instruction for K6. Record the anonymous pilot and revisions in the [assessment and pilot worksheet](okf/pilot.md). The [submission checklist](okf/submission.md) tracks the playable material and editable sources, user guide, demo video, design document, and declarations.

## Current repository and how to run it

Clone the repository or download and extract the ZIP. Open [`material/index.html`](material/index.html) in a browser with JavaScript enabled. The current prototype runs locally without a server or dependency installation.

The prototype shows a **K1–K6 unit picker**. **K2 is the only playable preview**, using an earlier event-ticketing draft with the K2-01 and K2-02 decision nodes. The Popstar Games role picker and K3 Build & Release route described in this README are planned.

| File | Purpose |
| --- | --- |
| [`material/index.html`](material/index.html) | Browser entry point and scene layout. |
| [`material/scenario.js`](material/scenario.js) | Unit definitions and the shared scene registry. |
| [`material/k2.js`](material/k2.js) | Existing K2 preview scenes. See the [K2 worksheet](okf/k2.md) for its task design. |
| [`material/simulation.js`](material/simulation.js) | Renders units, scenes, evidence, choices, feedback, and navigation. |
| [`material/styles.css`](material/styles.css) | Styles for the prototype. |
| [`okf/index.md`](okf/index.md) | Index for the course templates and project records. |

## Development handoff

1. **Implement the Build & Release route.** Start with the three K3 scenes above. Use the existing scene structure for prompts, evidence, choices, feedback, and destinations. Load the K3 scenes before `scenario.js`, add them to `scenario.scenes` and set the K3 unit’s `start` field to its first scene ID.
2. **Verify the branches.** Walk through a passing older build, a baseline-only pass, a targeted pass and failure on the release candidate, and a run blocked by missing data. Check that each path explains what the result covers, reaches an ending, and can be restarted.
3. **Connect K2 and role selection.** Bring the K3 result into a Popstar Games release decision. Adapt the existing K2 tasks to the shared setting once their content is agreed, then expand the role picker and other routes.
4. **Complete learning and delivery records.** Add the verified TMMi references, final evidence, assessment, pilot results, and submission materials in the linked worksheets.
