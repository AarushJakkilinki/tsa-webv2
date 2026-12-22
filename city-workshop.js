(() => {
  const root = document.querySelector("#city-workshop");
  if (!root) return;

  const controls = {
    balance: root.querySelector("#training-balance"),
    samples: root.querySelector("#training-samples"),
    threshold: root.querySelector("#decision-threshold")
  };
  const outputs = {
    balance: root.querySelector("#balance-value"),
    samples: root.querySelector("#samples-value"),
    threshold: root.querySelector("#threshold-value")
  };
  const result = root.querySelector("#workshop-results");
  const trainButton = root.querySelector("#train-model");
  const resetButton = root.querySelector("#reset-model");
  let trained = false;

  function updateLabels() {
    outputs.balance.textContent = controls.balance.value + "% balanced";
    outputs.samples.textContent = Number(controls.samples.value).toLocaleString() + " examples";
    outputs.threshold.textContent = Number(controls.threshold.value).toFixed(2);
    if (trained) result.classList.add("needs-retrain");
  }

  function train() {
    const balance = Number(controls.balance.value) / 100;
    const samples = Number(controls.samples.value);
    const threshold = Number(controls.threshold.value);
    const coverage = Math.min(98, 48 + Math.sqrt(samples) * 1.1);
    const dataQuality = 58 + balance * 31;
    const confidence = Math.min(97, dataQuality * .55 + coverage * .45);
    const falsePositive = Math.max(3, 31 - threshold * 24 - balance * 8);
    const falseNegative = Math.max(2, 12 + threshold * 19 - balance * 5);
    const gap = Math.max(1, Math.round((1 - balance) * 38 + (1000 / samples) * 7));
    const fairness = Math.max(38, Math.min(99, 100 - gap * 1.15));
    const accuracy = Math.round(Math.min(96, confidence - Math.abs(threshold - .5) * 8));
    const metrics = [
      ["Overall accuracy", accuracy, "%", "How often the model's prediction matches the test label."],
      ["Group consistency", Math.round(fairness), "%", "How evenly the model performs across groups in this simplified test."],
      ["False positives", Math.round(falsePositive), "%", "Cases incorrectly flagged as positive."],
      ["False negatives", Math.round(falseNegative), "%", "Positive cases the model misses."]
    ];
    result.innerHTML = '<div class="workshop-result-head"><div><span class="mini-label">TRAINING COMPLETE</span><h3>Your model is ready for testing.</h3></div><span class="model-status">● MODEL ONLINE</span></div>' +
      '<div class="metric-grid">' + metrics.map(([label,value,unit,tip]) =>
        '<article class="metric-card"><span>' + label + '</span><strong>' + value + unit + '</strong><div class="metric-track"><i style="width:' + Math.max(0,Math.min(100,label.includes("False")?100-value:value)) + '%"></i></div><small>' + tip + '</small></article>'
      ).join("") + '</div>' +
      '<div class="workshop-insight"><span class="insight-icon">↗</span><div><b>' + (fairness < 70 ? "The model is uneven across groups." : accuracy > 85 ? "Strong test results — but keep checking." : "A useful start, not a finished model.") + '</b><p>' +
      (fairness < 70 ? "Your training data is still unbalanced. Add more representative examples before trusting this model." : "Accuracy alone is not enough. Check the errors, test with new examples, and make sure the model works for different people.") +
      '</p></div></div><div class="sample-predictions"><span class="mini-label">TEST SET / LIVE EXAMPLES</span><div><span>Example A · familiar pattern</span><b class="prediction-good">MATCH · ' + Math.max(60,accuracy) + '%</b></div><div><span>Example B · underrepresented pattern</span><b class="' + (fairness < 70 ? "prediction-warn" : "prediction-good") + '">' + (fairness < 70 ? "REVIEW · " + Math.round(fairness) + "%" : "MATCH · " + Math.round(fairness) + "%") + '</b></div><div><span>Example C · borderline signal</span><b class="prediction-warn">HUMAN REVIEW</b></div></div>';
    result.classList.remove("needs-retrain");
    result.classList.add("is-trained");
    trained = true;
    trainButton.textContent = "Retrain model ↻";
  }

  function reset() {
    controls.balance.value = 50;
    controls.samples.value = 1200;
    controls.threshold.value = 0.5;
    trained = false;
    result.className = "workshop-results";
    result.innerHTML = '<div class="workshop-empty"><span class="empty-orbit">◎</span><b>No model trained yet.</b><p>Adjust the training setup, then run the model to see how your choices affect its results.</p></div>';
    trainButton.textContent = "Train model ↗";
    updateLabels();
  }

  Object.values(controls).forEach(control => control.addEventListener("input", updateLabels));
  trainButton.addEventListener("click", train);
  resetButton.addEventListener("click", reset);
  updateLabels();
})();