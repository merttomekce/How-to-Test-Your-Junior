// Evidence entries use { title, text }. Each choice can include its TMMi citation as source.
const k2Scenes = {
  "k2-01": {
    title: "K2-01 · Test Planning",
    prompt: "Task preview. The team will add case evidence and a test planning decision here.",
    evidence: [],
    choices: [
      {
        label: "Open the planning review",
        feedback: "This route includes a review scene before the monitoring task.",
        next: "k2-01-review",
      },
      {
        label: "Continue to monitoring",
        feedback: "This route goes straight to the monitoring task.",
        next: "k2-02",
      },
    ],
  },
  "k2-01-review": {
    title: "Test Planning review",
    prompt: "This scene is available for the team to explain a consequence of the planning decision.",
    next: "k2-02",
  },
  "k2-02": {
    title: "K2-02 · Test Monitoring and Control",
    prompt: "Task preview. The team will add a monitoring finding and a decision about how to respond.",
    evidence: [],
    choices: [
      {
        label: "Open the monitoring follow-up",
        feedback: "This route includes a follow-up scene before the preview ends.",
        next: "k2-02-review",
      },
      {
        label: "Finish the preview",
        feedback: "This route goes straight to the end of the preview.",
        next: "k2-finish",
      },
    ],
  },
  "k2-02-review": {
    title: "Monitoring follow-up",
    prompt: "This scene is available for the team to show what follows from the monitoring decision.",
    next: "k2-finish",
  },
  "k2-finish": {
    title: "K2 preview complete",
    prompt: "You reached both decision nodes. Start over to explore another route.",
  },
};
