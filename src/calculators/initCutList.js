function initCutList() {
  const form = document.getElementById("cut-list-form");
  const result = document.getElementById("cut-list-result");
  if (!form || !result) return;

  setupRows("cut-rows", "add-cut-row", () => `
    <div class="piece-row four">
      <label>Part name <input name="label" value="Shelf"></label>
      <label>Length (in) <input name="length" type="number" min="0.01" step="any" required value="24"></label>
      <label>Width (in) <input name="width" type="number" min="0.01" step="any" required value="8"></label>
      <label>Qty <input name="qty" type="number" min="1" step="1" required value="2"></label>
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

  const compare = form.elements.lengthB;
  function stopDrawing() {
    nearby?.disconnect();
    if (pendingFrame) cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    finishForPrint = null;
    result.removeAttribute("aria-busy");
  }
  if (compare) {
    const clear = () => {
      stopDrawing();
      result.textContent = "Compare again to update the drawing and totals.";
    };
    form.addEventListener("input", clear);
    form.addEventListener("click", event => {
      if (event.target.matches(".remove-row, #add-cut-row")) clear();
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    stopDrawing();
    const lengthA = numberValue(form, "boardLength", 96);
    const lengthB = numberValue(form, "lengthB");
    const drawB = compare && form.elements.draw.value === "B";
    const boardLength = drawB ? lengthB : lengthA;
    const boardWidth = numberValue(form, "boardWidth", 8);
    const kerf = numberValue(form, "kerf", 0.125);
    const parts = getRows(document.getElementById("cut-rows"));
    if (parts.reduce((sum, part) => sum + part.qty, 0) > 10000) {
      result.textContent = "Split the list into batches of up to 10,000 pieces.";
      return;
    }
    const a = optimizeLinearCuts(parts, lengthA, boardWidth, kerf);
    const b = compare && optimizeLinearCuts(parts, lengthB, boardWidth, kerf);
    const plan = drawB ? b : a;
    function stock(label, length, option) {
      const n = option.boards.length;
      const price = form.elements["price" + label].value;
      const feet = n * length * boardWidth * numberValue(form, "boardThickness") / 144;
      const total = price === "" ? "" : ` · $${(n * Math.round(price * 100) / 100).toFixed(2)}`;
      const details = option.rejected.length
        ? `Incomplete · ${option.rejected.length} excluded`
        : `${n} board${n === 1 ? "" : "s"}${total} · ${format(feet)} board feet · ${format(option.wasteLength, 3)} in left`;
      return `<div class="metric"><strong>${label} · ${format(length, 3)} in</strong><span>${details}</span></div>`;
    }
    const rejected = plan.rejected.length
      ? `<p class="notice">${plan.rejected.length} excluded. Check length plus kerf and board width.</p>`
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
      ${compare ? `<h2>Stock comparison</h2>
      <div class="metric-grid">${stock("A", lengthA, a)}${stock("B", lengthB, b)}</div>
      <h3>Drawing for ${drawB ? "B" : "A"} · ${format(boardLength, 3)} in</h3>` : "<h2>Optimized cutting plan</h2>"}
      ${rejected}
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
      ` : '<p class="notice">No cuts fit this board with the selected kerf.</p>'}
      <div class="cta-panel adjacent-app-cta">
        <h3>Working with sheets?</h3>
        <p>This plan uses board length only. <a href="/plywood-cut-calculator/">Lay out plywood panels free</a> or save sheet projects in the <a href="/apps/cutlist/">CutList app</a> (subscription required).</p>
      </div>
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
