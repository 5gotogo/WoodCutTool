function initWaste() {
  const form = document.getElementById("waste-form");
  const result = document.getElementById("waste-result");
  if (!form || !result) return;

  setupRows("waste-rows", "add-waste-row", () => `
    <div class="piece-row four">
      <label>Part name <input name="label" value="Part"></label>
      <label>Length (in) <input name="length" type="number" min="0.01" step="0.01" value="24"></label>
      <label>Width (in) <input name="width" type="number" min="0.01" step="0.01" value="12"></label>
      <label>Qty <input name="qty" type="number" min="1" step="1" value="2"></label>
      <button class="button secondary remove-row" type="button">Remove</button>
    </div>
  `);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const stockLength = numberValue(form, "stockLength", 96);
    const stockWidth = numberValue(form, "stockWidth", 48);
    const stockQty = numberValue(form, "stockQty", 1);
    const cost = numberValue(form, "cost", 0);
    const stockArea = stockLength * stockWidth * stockQty;
    const usedArea = getRows(document.getElementById("waste-rows")).reduce((sum, part) => {
      return sum + Math.max(0, part.length || 0) * Math.max(0, part.width || 0) * Math.max(0, Math.floor(part.qty || 0));
    }, 0);
    const wasteArea = Math.max(0, stockArea - usedArea);
    const wastePercent = stockArea > 0 ? (wasteArea / stockArea) * 100 : 0;
    const wasteCost = stockArea > 0 ? cost * (wasteArea / stockArea) : 0;

    result.innerHTML = `
      <h2>Wood waste estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(wastePercent)}%</strong><span>Waste</span></div>
        <div class="metric"><strong>${format(usedArea / 144)}</strong><span>Sq ft used</span></div>
        <div class="metric"><strong>${format(wasteArea / 144)}</strong><span>Sq ft waste</span></div>
        <div class="metric"><strong>${format(wasteCost)}</strong><span>Waste cost</span></div>
      </div>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
