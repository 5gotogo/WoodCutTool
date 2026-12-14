function initDrillBitFinder() {
  const form = document.getElementById("drill-bit-form");
  const result = document.getElementById("drill-bit-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const screwDiameter = Math.max(0.01, numberValue(form, "screwDiameter", 0.164));
    const material = form.elements.material?.value || "softwood";
    const ratio = material === "hardwood" ? 0.85 : material === "clearance" ? 1 : 0.7;
    const target = screwDiameter * ratio;
    const bit = nearestDrillSize(target);

    result.innerHTML = `
      <h2>Drill bit match</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${bit[0]} in</strong><span>Nearest bit</span></div>
        <div class="metric"><strong>${format(bit[1], 4)} in</strong><span>Bit decimal</span></div>
        <div class="metric"><strong>${format(bit[1] * 25.4, 2)} mm</strong><span>Bit metric</span></div>
        <div class="metric"><strong>${format(target, 4)} in</strong><span>Target hole</span></div>
      </div>
      <p class="notice">Test on scrap first. Pilot holes depend on screw type, species, moisture, and whether threads should bite or clear.</p>
    `;
    translateElement(result, getActiveLang());
  });
}
