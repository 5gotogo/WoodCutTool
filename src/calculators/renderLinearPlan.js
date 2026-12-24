function renderLinearPlan(boards, boardLength, offset) {
  const guide = boards.flatMap((board, boardIndex) =>
    board.cuts.map((cut, cutIndex) => `
      <li>
        <strong>Board ${offset + boardIndex + 1}, cut ${cutIndex + 1}</strong>
        ${escapeHtml(cut.label)} at ${format(cut.length)} in.
      </li>
    `)
  ).join("");

  const cards = boards.map((board, index) => {
    const waste = Math.max(0, board.remaining);
    const cutText = board.cuts.map((cut) => `${escapeHtml(cut.label)} ${format(cut.length)} in`).join(", ");
    const segments = board.cuts.map((cut, cutIndex) => {
      const width = Math.max(2.4, (cut.length / boardLength) * 100);
      const color = cutColors[cutIndex % cutColors.length];
      const kerfWidth = Math.max(0.6, (board.kerf / board.cuts.length) / boardLength * 100);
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
            <strong>Board ${offset + index + 1}</strong>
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
  }).join("");
  return { cards, guide };
}
