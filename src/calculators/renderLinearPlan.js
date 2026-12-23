function renderLinearPlan(result, boardLength) {
  if (!result.boards.length) return "<p class=\"notice\">No valid cuts fit the selected board width.</p>";
  const guide = result.boards.flatMap((board, boardIndex) =>
    board.cuts.map((cut, cutIndex) => `
      <li>
        <strong>Board ${boardIndex + 1}, cut ${cutIndex + 1}</strong>
        ${escapeHtml(cut.label)} at ${format(cut.length)} in.
      </li>
    `)
  ).join("");

  return `
    <div class="cut-visuals" aria-label="Visual cut layout">
      ${result.boards.map((board, index) => {
        const waste = Math.max(0, board.remaining);
        const cutText = board.cuts.map((cut) => `${escapeHtml(cut.label)} ${format(cut.length)} in`).join(", ");
        const segments = board.cuts.map((cut, cutIndex) => {
          const width = Math.max(2.4, (cut.length / boardLength) * 100);
          const color = cutColors[cutIndex % cutColors.length];
          const kerfWidth = Math.max(0.6, (result.boards.length ? result.boards[index].kerf / Math.max(board.cuts.length, 1) : 0) / boardLength * 100);
          return `
            <span class="cut-segment" style="--segment-width:${width}%; --segment-color:${color};">
              <b>${cutIndex + 1}</b>
              <span>${escapeHtml(cut.label)}</span>
              <small>${format(cut.length)} in</small>
            </span>
            <span class="kerf-segment" style="--kerf-width:${kerfWidth}%;" title="Saw kerf"></span>
          `;
        }).join("");
        const wasteWidth = Math.max(0, (waste / boardLength) * 100);
        return `
          <article class="cut-board-card">
            <div class="cut-board-header">
              <div>
                <strong>Board ${index + 1}</strong>
                <p>${cutText}</p>
              </div>
              <span>${format(boardLength)} in stock</span>
            </div>
            <div class="cut-board">
              ${segments}
              ${wasteWidth > 0 ? `<span class="waste-segment" style="--waste-width:${wasteWidth}%;">Waste<br><small>${format(waste, 3)} in</small></span>` : ""}
            </div>
            <div class="cut-board-scale">
              <span>0 in</span>
              <span>${format(boardLength)} in</span>
            </div>
            <small>${format(waste, 3)} in remaining after kerf.</small>
          </article>
        `;
      }).join("")}
    </div>
    <div class="cut-guide">
      <h3>Step-by-step cutting guide</h3>
      <ol>${guide}</ol>
    </div>
  `;
}
