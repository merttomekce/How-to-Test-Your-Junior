const unitPicker = document.querySelector("#unit-picker");
const units = document.querySelector("#units");
const simulation = document.querySelector("#simulation");
const activeUnit = document.querySelector("#active-unit");
const returnButton = document.querySelector("#return-to-units");
const sceneTitle = document.querySelector("#scene-title");
const scenePrompt = document.querySelector("#scene-prompt");
const evidence = document.querySelector("#evidence");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const feedbackSource = document.querySelector("#feedback-source");
const continueButton = document.querySelector("#continue");
const restartButton = document.querySelector("#restart");

function openUnit(unit, opener) {
  unitPicker.hidden = true;
  simulation.hidden = false;
  activeUnit.textContent = `${unit.code} · ${unit.title}`;
  restartButton.onclick = () => showScene(unit.start);
  returnButton.onclick = () => {
    simulation.hidden = true;
    unitPicker.hidden = false;
    opener.focus();
  };
  showScene(unit.start);
}

function showScene(sceneId) {
  const scene = scenario.scenes[sceneId];
  const options = scene.choices ?? [];
  sceneTitle.textContent = scene.title;
  scenePrompt.textContent = scene.prompt;
  feedback.hidden = true;
  continueButton.hidden = !scene.next;
  continueButton.onclick = scene.next ? () => showScene(scene.next) : null;
  restartButton.hidden = Boolean(scene.next) || options.length > 0;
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

  for (const choice of options) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choice.label;
    button.addEventListener("click", () => selectChoice(choice, button));
    choices.append(button);
  }

  sceneTitle.focus();
}

function selectChoice(choice, selectedButton) {
  selectedButton.classList.add("selected");
  for (const button of choices.children) {
    button.disabled = true;
  }
  feedbackText.textContent = choice.feedback;
  feedbackSource.textContent = choice.source ? `TMMi reference · ${choice.source}` : "";
  feedbackSource.hidden = !choice.source;
  continueButton.onclick = () => showScene(choice.next);
  feedback.hidden = false;
  continueButton.hidden = false;
  feedbackTitle.focus();
}

for (const unit of scenario.units) {
  const item = document.createElement("li");
  const code = document.createElement("span");
  const title = document.createElement("span");
  code.className = "unit-code";
  code.textContent = unit.code;
  title.textContent = unit.title;
  if (unit.start) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "unit-row unit-button";
    button.append(code, title);
    button.addEventListener("click", () => openUnit(unit, button));
    item.append(button);
  } else {
    const row = document.createElement("div");
    const status = document.createElement("span");
    row.className = "unit-row";
    status.className = "unit-status";
    status.textContent = "In development";
    row.append(code, title, status);
    item.append(row);
  }
  units.append(item);
}
