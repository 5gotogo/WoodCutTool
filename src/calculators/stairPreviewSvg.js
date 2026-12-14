function stairPreviewSvg({ risers, treads, totalRise, actualRun, riserHeight, treadDepth, stairAngle, stringerLength }) {
  const width = 720;
  const height = 360;
  const left = 72;
  const bottom = 286;
  const stairWidth = 520;
  const stairHeight = 210;
  const stepW = stairWidth / Math.max(treads, 1);
  const stepH = stairHeight / Math.max(risers, 1);
  const topX = left + stepW * Math.max(treads, 1);
  const topY = bottom - stepH * Math.max(risers, 1);
  const path = [`M ${left} ${bottom}`];

  for (let index = 0; index < risers; index += 1) {
    const nextY = bottom - stepH * (index + 1);
    path.push(`V ${nextY}`);
    if (index < treads) {
      const nextX = left + stepW * (index + 1);
      path.push(`H ${nextX}`);
    }
  }

  const angleArc = `M ${left + 24} ${bottom} A 44 44 0 0 0 ${left + 24 + 44 * Math.cos(-stairAngle * Math.PI / 180)} ${bottom - 44 * Math.sin(stairAngle * Math.PI / 180)}`;

  return `
    <svg class="stair-preview-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Visual stair elevation preview">
      <defs>
        <marker id="stair-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#8e96a2"></path>
        </marker>
        <linearGradient id="stair-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#fbfcff"></stop>
          <stop offset="1" stop-color="#f1f3f8"></stop>
        </linearGradient>
      </defs>
      <rect class="stair-svg-bg" x="0" y="0" width="${width}" height="${height}" rx="18" fill="url(#stair-bg)"></rect>
      <path class="stair-ground-line" d="M ${left - 12} ${bottom} H ${topX + 24}"></path>
      <path class="stair-stringer-line" d="M ${left} ${bottom} L ${topX} ${topY}"></path>
      <path class="stair-step-line" d="${path.join(" ")}"></path>
      <path class="stair-angle-arc" d="${angleArc}"></path>
      <line class="stair-dimension-line" x1="${left}" y1="${bottom + 46}" x2="${topX}" y2="${bottom + 46}" marker-start="url(#stair-arrow)" marker-end="url(#stair-arrow)"></line>
      <line class="stair-dimension-line" x1="${topX + 44}" y1="${bottom}" x2="${topX + 44}" y2="${topY}" marker-start="url(#stair-arrow)" marker-end="url(#stair-arrow)"></line>
      <text class="stair-svg-label" x="${left + 50}" y="${bottom - 34}">${format(stairAngle, 1)}°</text>
      <text class="stair-svg-label" x="${left + stairWidth * 0.5}" y="${bottom + 72}">${format(actualRun)} in run</text>
      <text class="stair-svg-label" x="${topX + 60}" y="${topY + stairHeight * 0.5}">${format(totalRise)} in rise</text>
      <text class="stair-svg-caption" x="${left}" y="42">${risers} risers @ ${format(riserHeight)} in</text>
      <text class="stair-svg-caption muted" x="${left}" y="66">${format(stringerLength)} in stringer before end cuts</text>
    </svg>
  `;
}
