function initFractionCalculator() {
  const form = document.getElementById("fraction-form");
  const result = document.getElementById("fraction-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const whole = numberValue(form, "whole", 0);
    const numerator = numberValue(form, "numerator", 0);
    const denominator = Math.max(1, numberValue(form, "denominator", 16));
    const decimal = whole + numerator / denominator;
    const millimeters = decimal * 25.4;
    const nearest32 = Math.round(decimal * 32) / 32;

    result.innerHTML = `
      <h2>Fraction estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(decimal, 4)} in</strong><span>Decimal inches</span></div>
        <div class="metric"><strong>${format(millimeters, 2)} mm</strong><span>Metric</span></div>
        <div class="metric"><strong>${format(nearest32, 4)} in</strong><span>Nearest 1/32</span></div>
        <div class="metric"><strong>${format(decimal * 64, 1)}/64</strong><span>64ths</span></div>
      </div>
      <p class="notice">Use this as a shop conversion check, then verify against your tape, calipers, or project drawing before cutting.</p>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
