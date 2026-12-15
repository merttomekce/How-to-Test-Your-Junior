// Small office jobs stay separate from the K3 test records.
// Each entry holds the department's tools, a quick tour task and a message to collect.
const Office = [
  {
    tools:'We use a badge printer and a staff list. Your badge opens the elevator.',
    helper:18, contact:21, ask:'What is on the café menu today?',
    answer:'Today we have salad (6 cr) and cheese sandwiches (7 cr). Filter coffee is free!'
  },
  {
    tools:'We use Blender to make the city and Unreal Engine to put roads and cars in it.',
    task:'Find a second way to the port on the city model.',
    result:'The tunnel goes under the hill. Players can use it if the bridge is closed.',
    helper:10, contact:23, ask:'Where is the fish painting?',
    answer:'I painted it on the wall next to the port. It helps players find the boat.'
  },
  {
    tools:'We use Jira to plan work. Each task has a name and a date. We use Teams for calls.',
    task:'Look at the sprint board. Which notes are for Friday?',
    result:'The yellow notes are for Friday. Now we can plan the game test.',
    helper:11, contact:27, ask:'When is our next team meeting?',
    answer:'We meet at ten. Please bring one question for the team.'
  },
  {
    tools:'Git saves our code. Jenkins puts it together to make a game version. We call this a build. Rig 3 is our test PC.',
    helper:12, contact:29, ask:'What should I check before I copy a save file?',
    answer:'Check the game version first. A save from an old version may not work.'
  },
  {
    tools:'We read player messages in Zendesk. We use OBS to record a video of each problem.',
    task:'Visit the recording booth. Find out how we show a bug.',
    result:'A short video shows each step. Now the team can try it too.',
    helper:13, contact:32, ask:'What should we teach a new player first?',
    answer:'Show them how to save. Then let them try it on their own.'
  },
  {
    tools:'We write game code in C++. We use Blender for cars and Unreal Engine for light and sound.',
    task:'Look at the concept art. Find the road by the sea.',
    result:'That last turn is hard to see. We can put a light there.',
    helper:14, contact:35, ask:'What color is the new taxi?',
    answer:'It is yellow, like the chairs in the café. It is easy to see at night.'
  },
  {
    tools:'We use TestRail to write test steps. Excel helps us see which tests are still open.',
    task:'Look at the test wall. Find the two pictures of the port.',
    result:'The pictures show the same place at two times. We need a date on each one.',
    helper:15, contact:38, ask:'How can we check if our test steps are clear?',
    answer:'Ask two people to follow the steps. Compare their results.'
  },
  {
    tools:'We check open tasks in Jira. We use Excel to see how much time and money we have.',
    task:'Check the meeting room. Is the table ready?',
    result:'Good. We can meet there to talk about the game.',
    helper:40, contact:43, ask:'What do all teams need for the meeting?',
    answer:'Everyone needs the same game version. Bring the version number.'
  }
];
