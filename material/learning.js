// Floor guide. Course scope follows okf/registration.md, independent of mission state.
const Learning = {
  1:['TMMi 2.1 / 2.6','Define a repeatable rule',[
    ['2.1 · Test Policy and Strategy','Decide what must work after loading a checkpoint. List the mission state, marker and next step separately.'],
    ['2.6 · Implementation and Habit','Give the rule an owner and use it again on another mission. What would show that it became routine?']]],
  2:['TMMi 2.2 / 2.3','Plan and adjust a test window',[
    ['2.2 · Test Planning','Choose which risks to cover, who will test them and how much time to reserve.'],
    ['2.3 · Test Monitoring and Control','Compare progress with the plan. If a save is missing, what can you move or recover?']]],
  3:['TMMi 2.4 / 2.5','Reproduce a checkpoint issue',[
    ['2.4 · Test Design and Execution','Pick steps that exercise the reported event. Predict the result, run the test and compare what happened. Can a drive with no reload tell you what loading does?'],
    ['2.5 · Test Environment','Check the build, test station and compatible save before running. If a required file is missing, record the blocker. Which version does each result describe?']]],
  4:['TMMi Level 3','Trace a report to its owner',[
    ['Organization and training','Specify who triages the report and teach a teammate to reproduce it.'],
    ['Lifecycle and integration','Connect the ticket to a build and keep the retest owner visible.']]],
  5:['TMMi Level 3','Review a change and its cost',[
    ['Peer Reviews','Inspect the change with another developer. Record questions and owners for unresolved findings.'],
    ['Non-functional Testing','Measure frame time under load. How would you separately check that the marker still appears?']]],
  6:['TAMAR','Check a process claim',[
    ['Assessment scope','Define the work and records to sample. Ask who can explain how the process is used.'],
    ['Evidence and improvement','Compare the claim with more than one mission. Identify a gap and propose a measurable follow-up.']]]
};
