function initMaterialCostCalculator() {
  const form = document.getElementById("material-cost-form");
  const result = document.getElementById("material-cost-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const material = numberValue(form, "material", 220);
    const hardware = numberValue(form, "hardware", 45);
    const finish = numberValue(form, "finish", 30);
    const wastePercent = Math.max(0, numberValue(form, "wastePercent", 12));
    const taxPercent = Math.max(0, numberValue(form, "taxPercent", 8));
    const laborHours = Math.max(0, numberValue(form, "laborHours", 0));
    const laborRate = Math.max(0, numberValue(form, "laborRate", 0));
    const subtotal = material + hardware + finish;
    const waste = material * wastePercent / 100;
    const labor = laborHours * laborRate;
    const taxable = subtotal + waste;
    const tax = taxable * taxPercent / 100;
    const total = taxable + tax + labor;

    result.innerHTML = `
      <h2>Project cost estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>$${format(total, 2)}</strong><span>Total estimate</span></div>
        <div class="metric"><strong>$${format(waste, 2)}</strong><span>Waste allowance</span></div>
        <div class="metric"><strong>$${format(tax, 2)}</strong><span>Tax</span></div>
        <div class="metric"><strong>$${format(labor, 2)}</strong><span>Labor</span></div>
      </div>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
