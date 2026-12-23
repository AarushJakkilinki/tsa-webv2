(() => {
  "use strict";
  const STORAGE_KEY = "ai-academy-progress-v1";
  const MODULES = {
    fundamentals: { label: "AI Fundamentals module", xp: 25 },
    tools: { label: "Practical AI tools module", xp: 25 },
    ethics: { label: "Responsible AI module", xp: 25 }
  };

  function readProgress() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        xp: Number.isFinite(value.xp) && value.xp >= 0 ? value.xp : 0,
        completed: value.completed && typeof value.completed === "object" ? value.completed : {},
        history: Array.isArray(value.history) ? value.history : [],
        badges: Array.isArray(value.badges) ? value.badges : [],
        activeTheme: ["default", "forest", "sunset", "ice", "violet"].includes(value.activeTheme) ? value.activeTheme : "default"
      };
    } catch {
      return { xp: 0, completed: {}, history: [], badges: [] };
    }
  }

  let progress = readProgress();
  document.body.dataset.theme = progress.activeTheme || "default";

  // Mix every learning-module multiple-choice question on each page load.
  document.querySelectorAll(".exercise").forEach(exercise => {
    const labels = Array.from(exercise.querySelectorAll("label")).filter(label => label.querySelector('input[type="radio"]'));
    for (let index = labels.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [labels[index], labels[swapIndex]] = [labels[swapIndex], labels[index]];
    }
    if (labels.length > 1) {
      const parent = labels[0].parentNode;
      const anchor = document.createTextNode("");
      parent.insertBefore(anchor, labels[0]);
      labels.forEach(label => parent.insertBefore(label, anchor));
      parent.removeChild(anchor);
    }
  });

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      showMessage("Progress could not be saved in this browser. Check your storage settings.");
    }
    renderProgress();
  }

  function showMessage(message) {
    const node = document.getElementById("learning-save-message");
    if (node) node.textContent = message;
  }

  function renderProgress() {
    const ids = Object.keys(MODULES);
    const count = ids.filter(id => progress.completed[id]).length;
    const label = document.getElementById("module-progress-label");
    const xp = document.getElementById("module-xp");
    const fill = document.getElementById("module-progress-fill");
    if (label) label.textContent = count + " of 3 modules complete";
    if (xp) xp.textContent = progress.xp + " XP";
    if (fill) fill.value = count;
    ids.forEach(id => {
      const status = document.getElementById("status-" + id);
      if (!status) return;
      const done = !!progress.completed[id];
      status.textContent = done ? "COMPLETED ✓" : "NOT COMPLETE";
      status.classList.toggle("done", done);
      const button = document.getElementById(id === "fundamentals" ? "check-fundamentals" : id === "tools" ? "complete-tools" : "check-ethics");
      if (button && done) {
        button.disabled = false;
        button.textContent = "Completed ✓ · retry without extra XP";
      }
    });
  }

  function completeModule(id) {
    if (progress.completed[id]) return false;
    const module = MODULES[id];
    if (!module) return false;
    progress.completed[id] = true;
    progress.xp += module.xp;
    progress.history.unshift({ label: module.label, xp: module.xp, date: new Date().toLocaleDateString() });
    progress.history = progress.history.slice(0, 20);
    saveProgress();
    return true;
  }

  document.getElementById("check-fundamentals")?.addEventListener("click", () => {
    const answer = document.querySelector('input[name="fundamentals-check"]:checked');
    const feedback = document.getElementById("fundamentals-feedback");
    if (!answer) {
      feedback.textContent = "Choose an answer before checking.";
      return;
    }
    if (answer.value !== "a") {
      feedback.textContent = "Not quite. A model can struggle when the examples it trained on do not represent the conditions it meets later. Try again.";
      return;
    }
    feedback.textContent = "Correct. A model may not generalize well to examples unlike its training data.";
    completeModule("fundamentals");
  });

  document.getElementById("check-prompt-review")?.addEventListener("click", () => {
    const answer = document.querySelector('input[name="prompt-review"]:checked');
    const feedback = document.getElementById("prompt-review-feedback");
    if (!answer) { feedback.textContent = "Choose a prompt before checking."; return; }
    if (answer.value !== "strong") {
      feedback.textContent = "Not quite. A useful prompt gives the task, audience, output format, and details needed to judge the answer. Try again.";
      return;
    }
    feedback.textContent = "Correct. This prompt defines the task, audience, structure, required details, and source-checking expectation. +25 XP awarded.";
    completeModule("tools");
  });

  document.getElementById("check-ethics")?.addEventListener("click", () => {
    const answer = document.querySelector('input[name="ethics-check"]:checked');
    const feedback = document.getElementById("ethics-feedback");
    if (!answer) {
      feedback.textContent = "Choose a decision before checking.";
      return;
    }
    if (answer.value !== "b") {
      feedback.textContent = "Review the risks. More data is not automatically better, and no AI tool can promise perfect results. Try again.";
      return;
    }
    feedback.textContent = "Correct. Responsible use means limiting personal data, evaluating the tool, and keeping people accountable.";
    completeModule("ethics");
  });

  const coverageSlider = document.getElementById("coverage-slider");
  const coverageValue = document.getElementById("coverage-value");
  const coverageOutput = document.getElementById("coverage-output");
  const testPhotoButton = document.getElementById("test-photo-button");
  function updateCoverage() {
    if (!coverageSlider || !coverageValue) return;
    coverageValue.textContent = coverageSlider.value + "%";
    if (coverageOutput) coverageOutput.textContent = "Training variety set to " + coverageSlider.value + "%. Test a new photo to inspect the model's behavior.";
  }
  coverageSlider?.addEventListener("input", updateCoverage);
  testPhotoButton?.addEventListener("click", () => {
    const coverage = Number(coverageSlider?.value || 0);
    if (!coverageOutput) return;
    coverageOutput.textContent = coverage >= 70
      ? "The model handles this unfamiliar photo more reliably in this simplified demonstration because its training examples included more varied conditions. Real systems still need careful testing."
      : "The model struggles with this unfamiliar photo. Its training examples were too similar, so it did not see enough variation to recognize the new conditions.";
  });
  updateCoverage();
  renderProgress();
})();