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

  // Only defer distant drawings. Remove containment before they enter view
  // so text and segment edges use the same pixel rounding as a small plan.
  const nearby = typeof IntersectionObserver !== "undefined" && window.CSS?.supports("content-visibility", "auto")
    ? new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          nearby.unobserve(target);
          target.style.removeProperty("content-visibility");
        }
      }, { rootMargin: "1200px 0px" })
    : null;
  let pendingFrame = 0, finishForPrint;
  window.addEventListener("beforeprint", () => {
    finishForPrint?.();
    nearby?.disconnect();
    for (const board of result.querySelectorAll(".cut-board[style]")) board.style.removeProperty("content-visibility");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    nearby?.disconnect();
    if (pendingFrame) cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    finishForPrint = null;
    result.removeAttribute("aria-busy");
    const boardLength = numberValue(form, "boardLength", 96);
    const boardWidth = numberValue(form, "boardWidth", 8);
    const kerf = numberValue(form, "kerf", 0.125);
    const parts = getRows(document.getElementById("cut-rows"));
    const plan = optimizeLinearCuts(parts, boardLength, boardWidth, kerf);
    const rejected = plan.rejected.length
      ? `<p class="notice">${plan.rejected.length} pieces are too large for the selected board and were excluded.</p>`
      : "";

    // Show totals and the first screen immediately. Use larger follow-up
    // batches to avoid laying out the growing grid on every few rows.
    let offset = 0;
    function nextBatch(all = false) {
      const start = offset;
      const boardLimit = start ? 260 : 12;
      const cutLimit = start ? 640 : 48;
      let cuts = 0;
      while (offset < plan.boards.length && (all || (offset - start < boardLimit && cuts < cutLimit))) {
        cuts += plan.boards[offset++].cuts.length;
      }
      return renderLinearPlan(plan.boards.slice(start, offset), boardLength, start);
    }
    const first = nextBatch();
    if (offset < plan.boards.length) result.setAttribute("aria-busy", "true");
    result.innerHTML = `
      <h2>Optimized cutting plan</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${plan.boards.length}</strong><span>Boards required</span></div>
        <div class="metric"><strong>${format(plan.wastePercent)}%</strong><span>Waste</span></div>
        <div class="metric"><strong>${format(plan.usedLength)} in</strong><span>Cut length</span></div>
        <div class="metric"><strong>${format(plan.kerfLoss, 3)} in</strong><span>Kerf loss</span></div>
      </div>
      ${plan.boards.length ? `
        <div class="cut-visuals" aria-label="Visual cut layout">${first.cards}</div>
        <div class="cut-guide">
          <h3>Step-by-step cutting guide</h3>
          <ol>${first.guide}</ol>
        </div>
      ` : '<p class="notice">No valid cuts fit the selected board width.</p>'}
      ${rejected}
      ${appCta({ mode: "board" })}
    `;
    translateElement(result, getActiveLang());
    if (offset < plan.boards.length) {
      const visuals = result.querySelector(".cut-visuals");
      const list = result.querySelector(".cut-guide ol");
      const append = (all = false) => {
        const start = offset;
        const batch = nextBatch(all);
        visuals.insertAdjacentHTML("beforeend", batch.cards);
        if (nearby && !all) {
          for (let i = start; i < offset; i++) {
            const diagram = visuals.children[i].querySelector(".cut-board");
            diagram.style.contentVisibility = "auto";
            nearby.observe(diagram);
          }
        }
        list.insertAdjacentHTML("beforeend", batch.guide);
        if (offset < plan.boards.length) {
          pendingFrame = requestAnimationFrame(() => append());
        } else {
          pendingFrame = 0;
          finishForPrint = null;
          result.removeAttribute("aria-busy");
        }
      };
      finishForPrint = () => {
        cancelAnimationFrame(pendingFrame);
        append(true);
      };
      // The first callback runs before paint. Give the summary a frame
      // before appending anything below the fold.
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = requestAnimationFrame(() => append());
      });
    }
    window.WCTConversion?.track("calculator_complete", {
      source: "linear-calculator",
      calculator: "cut-list",
      boards: plan.boards.length,
      waste_percent: plan.wastePercent,
      rejected_count: plan.rejected.length,
    });
  });
}
