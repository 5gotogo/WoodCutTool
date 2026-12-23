function initCutList() {
  const form = document.getElementById("cut-list-form");
  const result = document.getElementById("cut-list-result");
  if (!form || !result) return;

  setupRows("cut-rows", "add-cut-row", () => `
    <div class="piece-row four">
      <label>Part name <input name="label" value="Shelf"></label>
      <label>Length (in) <input name="length" type="number" min="0.01" step="0.01" value="24"></label>
      <label>Width (in) <input name="width" type="number" min="0.01" step="0.01" value="8"></label>
      <label>Qty <input name="qty" type="number" min="1" step="1" value="2"></label>
      <button class="button secondary remove-row" type="button">Remove</button>
    </div>
  `);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const boardLength = numberValue(form, "boardLength", 96);
    const boardWidth = numberValue(form, "boardWidth", 8);
    const kerf = numberValue(form, "kerf", 0.125);
    const parts = getRows(document.getElementById("cut-rows"));
    const plan = optimizeLinearCuts(parts, boardLength, boardWidth, kerf);
    const rejected = plan.rejected.length
      ? `<p class="notice">${plan.rejected.length} pieces are too large for the selected board and were excluded.</p>`
      : "";

    result.innerHTML = `
      <h2>Optimized cutting plan</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${plan.boards.length}</strong><span>Boards required</span></div>
        <div class="metric"><strong>${format(plan.wastePercent)}%</strong><span>Waste</span></div>
        <div class="metric"><strong>${format(plan.usedLength)} in</strong><span>Cut length</span></div>
        <div class="metric"><strong>${format(plan.kerfLoss, 3)} in</strong><span>Kerf loss</span></div>
      </div>
      ${renderLinearPlan(plan, boardLength)}
      ${rejected}
      ${appCta({ mode: "board" })}
    `;
    translateElement(result, getActiveLang());
    window.WCTConversion?.track("calculator_complete", {
      source: "linear-calculator",
      calculator: "cut-list",
      boards: plan.boards.length,
      waste_percent: plan.wastePercent,
      rejected_count: plan.rejected.length,
    });
  });
}
