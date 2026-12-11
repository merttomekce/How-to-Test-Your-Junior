const sceneTitle = document.querySelector("#scene-title");
const scenePrompt = document.querySelector("#scene-prompt");
const evidence = document.querySelector("#evidence");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const continueButton = document.querySelector("#continue");
const restartButton = document.querySelector("#restart");

function showScene(sceneId, moveFocus = true) {
  const scene = scenario.scenes[sceneId];
  sceneTitle.textContent = scene.title;
  scenePrompt.textContent = scene.prompt;
  feedback.hidden = true;
  continueButton.onclick = null;
  restartButton.hidden = scene.choices.length > 0;
  choices.replaceChildren();

  evidence.replaceChildren();
  for (const item of scene.evidence ?? []) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const text = document.createElement("p");
    summary.textContent = item.title;
    text.textContent = item.text;
    details.append(summary, text);
    evidence.append(details);
  }
  evidence.hidden = evidence.childElementCount === 0;

  for (const choice of scene.choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choice.label;
    button.addEventListener("click", () => selectChoice(choice, button));
    choices.append(button);
  }

  if (moveFocus) {
    sceneTitle.focus();
  }
}

function selectChoice(choice, selectedButton) {
  selectedButton.classList.add("selected");
  for (const button of choices.children) {
    button.disabled = true;
  }
  feedbackText.textContent = choice.feedback;
  continueButton.onclick = () => showScene(choice.next);
  feedback.hidden = false;
  feedbackTitle.focus();
}

restartButton.addEventListener("click", () => showScene(scenario.start));
showScene(scenario.start, false);
