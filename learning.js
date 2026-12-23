(() => {
  "use strict";
  const STORAGE_KEY = "ai-academy-progress-v1";
  const MODULES = {
    fundamentals: { label: "AI Fundamentals module", xp: 20 },
    tools: { label: "Practical AI tools module", xp: 25 },
    ethics: { label: "Responsible AI module", xp: 20 }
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
    const track = fill?.parentElement;
    if (label) label.textContent = count + " of 3 modules complete";
    if (xp) xp.textContent = progress.xp + " XP";
    if (fill) fill.style.width = (count / 3 * 100) + "%";
    if (track) track.setAttribute("aria-valuenow", String(count));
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
    const checks = [
      meaningful(task) >= 6,
      meaningful(context) >= 7,
      meaningful(audience) >= 2,
      Boolean(format),
      meaningful(constraints) >= 5
    ];
    const score = checks.filter(Boolean).length * 20;
    const suggestions = [
      "Describe a specific action and subject in the task.",
      "Explain the situation and what information is relevant.",
      "Name the intended reader or user.",
      "Choose a clear output structure.",
      "Add useful limits, requirements, or quality checks."
    ];
    const feedback = suggestions.filter((_, index) => !checks[index]);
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
    button.disabled = score < 80 || !!progress.completed.tools;
    return score;
  };
  promptFields.forEach(id => {
    const field = document.getElementById(id);
    field?.addEventListener("input", promptScore);
    field?.addEventListener("change", promptScore);
  });
  document.getElementById("complete-tools")?.addEventListener("click", () => {
    if (promptScore() < 80) return;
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

  renderProgress();
  promptScore();
})();