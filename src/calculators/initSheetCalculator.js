function initSheetCalculator() {
  const form = document.getElementById("sheet-form");
  const result = document.getElementById("sheet-result");
  if (!form || !result) return;
  // The small page runtime may already be active when translations load app.js.
  if (form.dataset.sheetCalculatorBound === "true") return;
  form.dataset.sheetCalculatorBound = "true";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const sheetLength = numberValue(form, "sheetLength", 96);
    const sheetWidth = numberValue(form, "sheetWidth", 48);
    const partLength = numberValue(form, "partLength", 30);
    const partWidth = numberValue(form, "partWidth", 18);
    const qty = Math.max(1, Math.floor(numberValue(form, "qty", 8)));
    const wastePercent = Math.max(0, numberValue(form, "wastePercent", 15));
    const sheetPrice = Math.max(0, numberValue(form, "sheetPrice", 0));
    const sheetArea = sheetLength * sheetWidth;
    const partArea = partLength * partWidth * qty;
    const requiredArea = partArea * (1 + wastePercent / 100);
    const sheets = sheetArea > 0 ? Math.ceil(requiredArea / sheetArea) : 0;
    const cost = sheets * sheetPrice;
    const estimatedWaste = Math.max(0, sheets * sheetArea - partArea);

    result.innerHTML = `
      <h2>Sheet estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${sheets}</strong><span>Sheets to buy</span></div>
        <div class="metric"><strong>${format(partArea / 144)} ft²</strong><span>Net part area</span></div>
        <div class="metric"><strong>${format(estimatedWaste / 144)} ft²</strong><span>Estimated offcut</span></div>
        <div class="metric"><strong>$${format(cost, 2)}</strong><span>Sheet cost</span></div>
      </div>
      <p class="notice">This is an area estimate. Use the plywood cut calculator when exact part layout, grain direction, and kerf matter.</p>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
