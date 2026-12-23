function initSheetCalculator() {
  const form = document.getElementById("sheet-form");
  const result = document.getElementById("sheet-result");
  if (!form || !result || form.dataset.sheetCalculatorBound) return;
  form.dataset.sheetCalculatorBound = "true";

  form.addEventListener("input", () => {
    if (result.querySelector(".notice")) result.textContent = "Inputs changed. Calculate again to update the estimate.";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = name => form.elements[name].valueAsNumber;
    const sheetLength = value("sheetLength"), sheetWidth = value("sheetWidth");
    const length = value("partLength"), width = value("partWidth");
    const qty = value("qty"), price = value("sheetPrice");
    const sheetArea = sheetLength * sheetWidth;
    const partArea = length * width * qty;
    const ratio = partArea * (1 + value("wastePercent") / 100) / sheetArea;
    const byArea = Math.ceil(ratio - 4 * Number.EPSILON * ratio);
    const orientations = [[length, width], [width, length]].filter(([l,w]) => l <= sheetLength && w <= sheetWidth);
    const fits = orientations.length > 0;
    // If every possible orientation spans both midlines, two parts must overlap.
    const limited = byArea < qty && orientations.every(([l,w]) => 2*l > sheetLength && 2*w > sheetWidth);
    const sheets = limited ? qty : byArea;
    window.WCTConversion?.track("calculator_complete", {
      calculator: "sheet", result_class: fits ? "estimate" : "no-fit"
    });
    if (!fits) {
      result.innerHTML = '<h2>Part too large</h2><p class="notice">One part exceeds the sheet in both orientations. Choose larger stock or revise the dimensions.</p>';
      return;
    }
    result.innerHTML = `
      <h2>Sheet estimate</h2>
      <p class="notice">${limited ? 'Only one part fits per sheet, even with rotation.' : 'Area only. Parts may need more sheets even when the total area fits.'} Check the layout before buying.</p>
      <div class="metric-grid">
        <div class="metric"><strong>${sheets}</strong><span>${limited ? 'Minimum sheets' : 'Sheets by area'}</span></div>
        <div class="metric"><strong>${format(partArea / 144)} ft²</strong><span>Net part area</span></div>
        <div class="metric"><strong>${format(Math.max(0, sheets * sheetArea - partArea) / 144)} ft²</strong><span>Unallocated area</span></div>
        <div class="metric"><strong>$${format(sheets * price)}</strong><span>Estimated cost</span></div>
      </div>
      ${qty <= 500 ? '<button class="button" type="button" data-check-fit>Check these parts in the layout calculator</button>'
        : '<p>Split the list into batches of up to 500 panels for layout checks.</p>'}
      <p role="status"></p>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
    result.querySelector("[data-check-fit]")?.addEventListener("click", async ({currentTarget: button}) => {
      button.disabled = true;
      try {
        const model = await import("/assets/cut-handoff-model.js");
        if (!button.isConnected) return;
        const project = model.sheetHandoff({sheetLength, sheetWidth, length, width, qty, price});
        sessionStorage.setItem(model.HANDOFF_KEY, JSON.stringify(project));
        location.assign("/plywood-cut-calculator/#import-cut-list");
      } catch {
        if (!button.isConnected) return;
        result.querySelector("[role=status]").innerHTML = 'List could not transfer. <a href="/plywood-cut-calculator/">Enter the parts manually</a>.';
      } finally {
        button.disabled = false;
      }
    });
  });
}
