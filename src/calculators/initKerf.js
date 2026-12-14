function initKerf() {
  const form = document.getElementById("kerf-form");
  const result = document.getElementById("kerf-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bladeWidth = Math.max(0, numberValue(form, "bladeWidth", 0.125));
    const cuts = Math.max(0, Math.floor(numberValue(form, "cuts", 0)));
    const boardLength = Math.max(0, numberValue(form, "boardLength", 96));
    const materialLost = bladeWidth * cuts;
    const remainingLength = Math.max(0, boardLength - materialLost);
    const wastePercent = boardLength > 0 ? Math.min(100, (materialLost / boardLength) * 100) : 0;
    const overCutNotice = materialLost > boardLength
      ? `<p class="notice">${t("Kerf loss is greater than the board length. Reduce the number of cuts or use longer stock.")}</p>`
      : "";

    result.innerHTML = `
      <h2>Kerf estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(materialLost)} in</strong><span>Material lost</span></div>
        <div class="metric"><strong>${format(remainingLength)} in</strong><span>Remaining length</span></div>
        <div class="metric"><strong>${format(wastePercent)}%</strong><span>Waste</span></div>
        <div class="metric"><strong>${cuts}</strong><span>Cuts</span></div>
      </div>
      <ul class="plan-list">
        <li><strong>${t("Material lost")}</strong>: ${format(bladeWidth)} in blade width x ${cuts} cuts = ${format(materialLost)} in.</li>
        <li><strong>${t("Remaining length")}</strong>: ${format(boardLength)} in board - ${format(materialLost)} in kerf = ${format(remainingLength)} in.</li>
      </ul>
      ${overCutNotice}
      ${kerfCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
