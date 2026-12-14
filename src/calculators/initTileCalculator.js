function initTileCalculator() {
  const form = document.getElementById("tile-form");
  const result = document.getElementById("tile-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const roomLength = numberValue(form, "roomLength", 12);
    const roomWidth = numberValue(form, "roomWidth", 10);
    const tileLength = numberValue(form, "tileLength", 12);
    const tileWidth = numberValue(form, "tileWidth", 12);
    const grout = numberValue(form, "grout", 0.125);
    const wastePercent = numberValue(form, "wastePercent", 10);
    const boxCoverage = numberValue(form, "boxCoverage", 15);
    const pricePerBox = numberValue(form, "pricePerBox", 0);

    const roomArea = roomLength * roomWidth;
    const moduleLength = (tileLength + grout) / 12;
    const moduleWidth = (tileWidth + grout) / 12;
    const tileArea = (tileLength * tileWidth) / 144;
    const tilesLong = Math.max(1, Math.ceil(roomLength / moduleLength));
    const tilesWide = Math.max(1, Math.ceil(roomWidth / moduleWidth));
    const fieldTiles = tilesLong * tilesWide;
    const totalTiles = Math.ceil(fieldTiles * (1 + wastePercent / 100));
    const coverageNeeded = totalTiles * tileArea;
    const boxes = boxCoverage > 0 ? Math.ceil(coverageNeeded / boxCoverage) : 0;
    const estimatedCost = boxes * pricePerBox;
    const cutRows = Math.max(0, tilesLong * 2 + tilesWide * 2 - 4);

    const previewCells = Array.from({ length: Math.min(fieldTiles, 96) }, (_, index) => {
      const edge = index < tilesWide || index >= fieldTiles - tilesWide || index % tilesWide === 0 || index % tilesWide === tilesWide - 1;
      return `<span class="${edge ? "edge" : ""}"></span>`;
    }).join("");

    result.innerHTML = `
      <h2>Tile calculator result</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${totalTiles}</strong><span>Tiles to buy</span></div>
        <div class="metric"><strong>${boxes}</strong><span>Boxes required</span></div>
        <div class="metric"><strong>${format(roomArea)} ft²</strong><span>Room area</span></div>
        <div class="metric"><strong>$${format(estimatedCost, 2)}</strong><span>Estimated tile cost</span></div>
      </div>
      <div class="tile-preview" style="--tile-cols:${Math.min(tilesWide, 12)}" aria-label="Tile layout preview">
        ${previewCells}
      </div>
      <ul class="plan-list">
        <li><strong>${t("Field layout")}</strong>: ${tilesLong} ${t("tiles by")} ${tilesWide} ${t("tiles before waste allowance.")}</li>
        <li><strong>${t("Base tile count")}</strong>: ${fieldTiles} ${t("tiles, plus")} ${format(wastePercent)}% ${t("waste and breakage allowance.")}</li>
        <li><strong>${t("Coverage to buy")}</strong>: ${t("about")} ${format(coverageNeeded)} ${t("ft² based on")} ${format(tileArea)} ${t("ft² per tile.")}</li>
        <li><strong>${t("Likely perimeter cuts")}</strong>: ${t("about")} ${cutRows} ${t("edge tiles need checking against the room shape.")}</li>
      </ul>
    `;
    translateElement(result, getActiveLang());
  });
}
