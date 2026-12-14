function initScrewSizeFinder() {
  const form = document.getElementById("screw-size-form");
  const result = document.getElementById("screw-size-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const materialThickness = Math.max(0.125, numberValue(form, "materialThickness", 0.75));
    const joint = form.elements.joint?.value || "face";
    const load = form.elements.load?.value || "medium";
    const lengthMultiplier = joint === "edge" ? 2.5 : 2;
    const screwLength = Math.min(4, Math.max(0.5, materialThickness * lengthMultiplier));
    const gauge = load === "heavy" ? "#10" : load === "light" ? "#6" : "#8";
    const pilotDiameter = gauge === "#10" ? 0.136 : gauge === "#8" ? 0.116 : 0.093;
    const pilot = nearestDrillSize(pilotDiameter);

    result.innerHTML = `
      <h2>Screw recommendation</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${gauge}</strong><span>Screw gauge</span></div>
        <div class="metric"><strong>${format(screwLength, 2)} in</strong><span>Length</span></div>
        <div class="metric"><strong>${pilot[0]} in</strong><span>Pilot bit</span></div>
        <div class="metric"><strong>${format(pilot[1] * 25.4, 2)} mm</strong><span>Pilot metric</span></div>
      </div>
      <p class="notice">Check fastener manufacturer guidance for hardwood, outdoor use, structural loads, and specialty screws.</p>
    `;
    translateElement(result, getActiveLang());
  });
}
