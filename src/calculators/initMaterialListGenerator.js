function initMaterialListGenerator() {
  const form = document.getElementById("material-list-form");
  const result = document.getElementById("material-list-result");
  if (!form || !result) return;

  setupRows("material-list-rows", "add-material-list-row", () => `
    <div class="piece-row four">
      <label>Item <input name="label" value="Panel"></label>
      <label>Length (in) <input name="length" type="number" min="0.01" step="0.01" value="24"></label>
      <label>Width (in) <input name="width" type="number" min="0.01" step="0.01" value="12"></label>
      <label>Qty <input name="qty" type="number" min="1" step="1" value="2"></label>
      <button class="button secondary remove-row" type="button">Remove</button>
    </div>
  `);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rows = getRows(document.getElementById("material-list-rows"));
    const wastePercent = Math.max(0, numberValue(form, "wastePercent", 10));
    const totalArea = rows.reduce((sum, row) => {
      return sum + Math.max(0, row.length || 0) * Math.max(0, row.width || 0) * Math.max(0, Math.floor(row.qty || 0));
    }, 0);
    const buyArea = totalArea * (1 + wastePercent / 100);
    const sheetArea = 48 * 96;
    const sheets = Math.ceil(buyArea / sheetArea);
    const listItems = rows.map((row) => {
      const label = escapeHtml(row.label || "Item");
      return `<li>${label}: ${format(row.length)} x ${format(row.width)} in, qty ${Math.max(0, Math.floor(row.qty || 0))}</li>`;
    }).join("");

    result.innerHTML = `
      <h2>Material list</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${rows.length}</strong><span>Line items</span></div>
        <div class="metric"><strong>${format(totalArea / 144)} ft²</strong><span>Net area</span></div>
        <div class="metric"><strong>${format(buyArea / 144)} ft²</strong><span>With waste</span></div>
        <div class="metric"><strong>${sheets}</strong><span>4x8 sheet equivalent</span></div>
      </div>
      <ul class="plan-list">${listItems}</ul>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
