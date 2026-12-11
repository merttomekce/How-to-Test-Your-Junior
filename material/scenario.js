// Each choice names its next scene. Evidence is optional and uses { title, text } entries.
// Team-written TMMi feedback can include its goal, practice and page in the feedback field.
const scenario = {
  units: [
    { code: "K1", title: "Policy and institutionalization" },
    { code: "K2", title: "Planning and monitoring", start: "k2-01" },
    { code: "K3", title: "Design, execution, and environment" },
    { code: "K4", title: "Organization and test process infrastructure" },
    { code: "K5", title: "Reviews and non-functional testing" },
    { code: "K6", title: "Assessment and improvement" },
  ],
  scenes: {
    "k2-01": {
      title: "K2-01 · Test Planning",
      prompt: "Draft decision node. In the finished task, the learner will review evidence from the case and make a decision.",
      evidence: [],
      choices: [
        {
          label: "Open the intermediate scene",
          feedback: "This choice opens an additional scene before the end.",
          next: "k2-detail",
        },
        {
          label: "Go to the end",
          feedback: "This choice takes you directly to the end.",
          next: "k2-finish",
        },
      ],
    },
    "k2-detail": {
      title: "Intermediate scene",
      prompt: "Your first choice opened this scene. From here, you can continue to the end.",
      choices: [
        {
          label: "Complete the preview",
          feedback: "You completed the intermediate scene. The next screen ends the preview.",
          next: "k2-finish",
        },
      ],
    },
    "k2-finish": {
      title: "Preview complete",
      prompt: "Start over to explore the other path.",
      choices: [],
    },
  },
};
