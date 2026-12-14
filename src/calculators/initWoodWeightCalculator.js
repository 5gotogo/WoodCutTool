function initWoodWeightCalculator() {
  const form = document.getElementById("wood-weight-form");
  const result = document.getElementById("wood-weight-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const length = numberValue(form, "length", 96);
    const width = numberValue(form, "width", 48);
    const thickness = numberValue(form, "thickness", 0.75);
    const qty = Math.max(1, Math.floor(numberValue(form, "qty", 1)));
    const density = Math.max(1, numberValue(form, "density", 36));
    const volumeFeet = (length * width * thickness * qty) / 1728;
    const weight = volumeFeet * density;
    const weightKg = weight * 0.45359237;

    result.innerHTML = `
      <h2>Wood weight estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(weight, 1)} lb</strong><span>Total weight</span></div>
        <div class="metric"><strong>${format(weightKg, 1)} kg</strong><span>Metric weight</span></div>
        <div class="metric"><strong>${format(volumeFeet, 2)} ft³</strong><span>Volume</span></div>
        <div class="metric"><strong>${format(weight / qty, 1)} lb</strong><span>Per piece</span></div>
      </div>
      <p class="notice">Density varies by species and moisture. Use actual supplier data for load, delivery, or structural decisions.</p>
    `;
    translateElement(result, getActiveLang());
  });
}
