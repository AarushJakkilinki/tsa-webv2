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
        badges: Array.isArray(value.badges) ? value.badges : []
      };
    } catch {
      return { xp: 0, completed: {}, history: [], badges: [] };
    }
  }

  let progress = readProgress();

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
        button.disabled = true;
        button.textContent = "Module completed ✓";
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

  const promptFields = ["prompt-task", "prompt-context", "prompt-audience", "prompt-format", "prompt-constraints"];
  const promptScore = () => {
    const task = document.getElementById("prompt-task").value.trim();
    const context = document.getElementById("prompt-context").value.trim();
    const audience = document.getElementById("prompt-audience").value.trim();
    const format = document.getElementById("prompt-format").value;
    const constraints = document.getElementById("prompt-constraints").value.trim();
    const meaningful = value => value.split(/\s+/).filter(word => word.length > 1).length;
    const actionVerbs = ["create", "compare", "explain", "summarize", "design", "analyze", "plan", "generate", "write", "evaluate", "outline", "identify", "develop", "build", "classify", "recommend", "research", "draft", "organize", "calculate", "teach", "review", "solve", "describe", "prepare"];
    const hasAction = actionVerbs.some(verb => new RegExp("\\b" + verb + "\\b", "i").test(task));
    const checks = [
      { points: 25, passed: meaningful(task) >= 6, tip: "Make the task specific and describe the job in at least six meaningful words." },
      { points: 20, passed: meaningful(context) >= 7, tip: "Add context so the tool understands the situation and relevant details." },
      { points: 15, passed: meaningful(audience) >= 2, tip: "Name the intended reader or user." },
      { points: 15, passed: Boolean(format), tip: "Choose a clear output format." },
      { points: 15, passed: meaningful(constraints) >= 5, tip: "Add useful limits, requirements, or quality checks." },
      { points: 10, passed: hasAction, tip: "Use a clear action verb such as compare, explain, design, or analyze." }
    ];
    const score = checks.reduce((total, check) => total + (check.passed ? check.points : 0), 0);
    const feedback = checks.filter(check => !check.passed).map(check => check.tip);
    const prompt = [
      "TASK: " + (task || "Not provided"),
      "CONTEXT: " + (context || "Not provided"),
      "AUDIENCE: " + (audience || "Not provided"),
      "FORMAT: " + (format || "Not selected"),
      "CONSTRAINTS: " + (constraints || "Not provided")
    ].join("\n\n");
    document.getElementById("prompt-preview").textContent = prompt;
    document.getElementById("prompt-score-fill").style.width = score + "%";
    document.getElementById("prompt-score-label").textContent =
      "Prompt quality: " + score + " / 100. " +
      (feedback.length ? "Improve: " + feedback.join(" ") : "Strong structure. Review the prompt before using it.");
    const button = document.getElementById("complete-tools");
    button.disabled = score < 70 || !!progress.completed.tools;
    return score;
  };
  promptFields.forEach(id => {
    const field = document.getElementById(id);
    field?.addEventListener("input", promptScore);
    field?.addEventListener("change", promptScore);
  });
  document.getElementById("complete-tools")?.addEventListener("click", () => {
    if (promptScore() < 70) return;
    document.getElementById("prompt-score-label").textContent = "Great work. Your prompt includes a clear task, context, audience, format, and constraints.";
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
  promptScore();
})();