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
    // n tiles have n−1 internal joints. Exclude phantom joints at the walls.
    const roundUp = n => Math.ceil(n - 8 * Number.EPSILON * n);
    const positions = (feet, inches) => Math.max(1, roundUp((feet * 12 + grout) / (inches + grout)));
    const tileArea = (tileLength * tileWidth) / 144;
    const tilesLong = positions(roomLength, tileLength);
    const tilesWide = positions(roomWidth, tileWidth);
    const fieldTiles = tilesLong * tilesWide;
    const totalTiles = roundUp(fieldTiles * (1 + wastePercent / 100));
    const coverageNeeded = totalTiles * tileArea;
    const boxes = boxCoverage > 0 ? roundUp(coverageNeeded / boxCoverage) : 0;
    const estimatedCost = boxes * pricePerBox;
    if (![fieldTiles, totalTiles, boxes].every(Number.isSafeInteger) || !Number.isFinite(estimatedCost)) {
      result.textContent = "Check room dimensions, tile sizes and box details before calculating.";
      return;
    }
    const cutRows = fieldTiles - Math.max(0, tilesLong - 2) * Math.max(0, tilesWide - 2);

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
