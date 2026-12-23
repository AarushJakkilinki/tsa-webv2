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

  // Shuffle choices within each answer group without changing their correct values.
  document.querySelectorAll(".exercise").forEach(exercise => {
    const groups = new Map();
    exercise.querySelectorAll('label:has(input[type="radio"])').forEach(label => {
      const parent = label.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(label);
    });
    groups.forEach((labels, parent) => {
      for (let index = labels.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [labels[index], labels[swapIndex]] = [labels[swapIndex], labels[index]];
      }
      labels.forEach(label => parent.appendChild(label));
    });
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
      const button = document.getElementById(id === "fundamentals" ? "check-fundamentals" : id === "tools" ? "check-prompt-review" : "check-ethics");
      if (button && done) {
        button.disabled = false;
        button.textContent = "Check answer · XP already earned";
      }
    });
  }

  function showExerciseResult(feedback, state, message, selectedInput) {
    if (!feedback) return;
    feedback.classList.remove("result-correct", "result-wrong", "result-neutral");
    feedback.classList.add("result-" + state);
    const icons = { correct: "✓", wrong: "✕", neutral: "i" };
    feedback.innerHTML = '<span class="result-icon" aria-hidden="true">' + icons[state] + '</span><span class="result-copy">' + message + '</span>';
    const exercise = feedback.closest(".exercise");
    if (exercise) {
      exercise.querySelectorAll("label.answer-correct, label.answer-wrong").forEach(label => label.classList.remove("answer-correct", "answer-wrong"));
      if (selectedInput) {
        const label = selectedInput.closest("label");
        if (label) label.classList.add(state === "correct" ? "answer-correct" : "answer-wrong");
      }
    }
  }

  document.querySelectorAll('.exercise input[type="radio"]').forEach(input => {
    input.addEventListener("change", () => {
      const exercise = input.closest(".exercise");
      if (!exercise) return;
      exercise.querySelectorAll("label.answer-correct, label.answer-wrong").forEach(label => label.classList.remove("answer-correct", "answer-wrong"));
      const feedback = exercise.querySelector(".exercise-feedback");
      if (feedback) showExerciseResult(feedback, "neutral", "Answer selected. Check it when you're ready.");
    });
  });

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
      showExerciseResult(feedback, "neutral", "Choose an answer before checking.");
      return;
    }
    if (answer.value !== "a") {
      showExerciseResult(feedback, "wrong", "Not quite. Think about what can happen when a model meets lighting or image quality it did not see during training. Select another answer and try again.", answer);
      answer.checked = false;
      return;
    }
    const earned = completeModule("fundamentals");
    showExerciseResult(feedback, "correct", earned ? "Correct! +25 XP added to your progress automatically. You can try again, but XP is earned only once." : "Correct! This module is already complete, so its 25 XP has already been added.", answer);
    answer.checked = false;
  });

  document.getElementById("check-prompt-review")?.addEventListener("click", () => {
    const answer = document.querySelector('input[name="prompt-review"]:checked');
    const feedback = document.getElementById("prompt-review-feedback");
    if (!answer) { showExerciseResult(feedback, "neutral", "Choose a prompt before checking."); return; }
    if (answer.value !== "strong") {
      showExerciseResult(feedback, "wrong", "Not quite. Compare how clearly each option defines the requested comparison, the information to include, and how the result should be presented. Choose another option and try again.", answer);
      answer.checked = false;
      return;
    }
    const earned = completeModule("tools");
    showExerciseResult(feedback, "correct", earned ? "Correct! +25 XP added to your progress automatically. You can try again, but XP is earned only once." : "Correct! This module is already complete, so its 25 XP has already been added.", answer);
    answer.checked = false;
  });

  document.getElementById("check-ethics")?.addEventListener("click", () => {
    const answer = document.querySelector('input[name="ethics-check"]:checked');
    const feedback = document.getElementById("ethics-feedback");
    if (!answer) {
      showExerciseResult(feedback, "neutral", "Choose a decision before checking.");
      return;
    }
    if (answer.value !== "b") {
      showExerciseResult(feedback, "wrong", "Not quite. Consider which response protects people while still checking the system's reliability and fairness. Select another answer and try again.", answer);
      answer.checked = false;
      return;
    }
    const earned = completeModule("ethics");
    showExerciseResult(feedback, "correct", earned ? "Correct! +25 XP added to your progress automatically. You can try again, but XP is earned only once." : "Correct! This module is already complete, so its 25 XP has already been added.", answer);
    answer.checked = false;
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