function initStairs() {
  const form = document.getElementById("stair-form");
  const result = document.getElementById("stair-result");
  if (!form || !result) return;
  if (form.dataset.stairCalculatorBound === "true") return;
  form.dataset.stairCalculatorBound = "true";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const totalRise = numberValue(form, "totalRise", 108);
    const totalRun = numberValue(form, "totalRun", 120);
    const maxRiser = numberValue(form, "maxRiser", 7.75);
    const targetTread = numberValue(form, "targetTread", 10);
    const risers = Math.ceil(totalRise / maxRiser);
    if (!Number.isFinite(risers) || risers < 2 || risers > 500) {
      result.textContent = "Check the total rise and maximum riser. This flight preview supports 2 to 500 risers.";
      return;
    }
    const treads = Math.max(1, risers - 1);
    const riserHeight = totalRise / risers;
    const treadDepth = totalRun > 0 ? totalRun / treads : targetTread;
    const actualRun = treadDepth * treads;
    const stairAngle = Math.atan(riserHeight / treadDepth) * (180 / Math.PI);
    const plumbAngle = 90 - stairAngle;
    const stringerLength = Math.sqrt(totalRise ** 2 + actualRun ** 2);
    const codeNote = riserHeight > 7.75 ? "Check local code: riser height is above 7.75 in." : "Riser height is within the common 7.75 in residential maximum.";
    const meetsCommonRiser = riserHeight <= 7.75;
    const preview = stairPreviewSvg({ risers, treads, totalRise, actualRun, riserHeight, treadDepth, stairAngle, stringerLength });
    const options = [risers - 1, risers, risers + 1]
      .filter((count, index, list) => count >= 2 && list.indexOf(count) === index)
      .map((count) => {
        const optionTreads = count - 1;
        const optionRiser = totalRise / count;
        const optionTread = totalRun > 0 ? totalRun / optionTreads : targetTread;
        const comfort = 2 * optionRiser + optionTread;
        const status = optionRiser <= maxRiser ? "Within target riser" : "Above target riser";
        return `<article class="card"><h3>${count} risers</h3><p><strong>${format(optionRiser)} in</strong> riser · <strong>${format(optionTread)} in</strong> tread</p><p>Comfort check: 2R + T = ${format(comfort)} in · ${status}</p></article>`;
      }).join("");

    result.innerHTML = `
      <h2>Stair stringer result</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${risers}</strong><span>Risers</span></div>
        <div class="metric"><strong>${treads}</strong><span>Treads</span></div>
        <div class="metric"><strong>${format(riserHeight)} in</strong><span>Riser height</span></div>
        <div class="metric"><strong>${format(treadDepth)} in</strong><span>Tread depth</span></div>
      </div>
      <div class="stair-result-card">
        <div class="stair-result-header">
          <div>
            <span class="stair-preview-kicker">Visual elevation preview</span>
            <h3>${risers} risers at ${format(riserHeight)} in</h3>
            <p>See the stair shape, rise/run dimensions, angle, and key layout measurements before marking the stringer.</p>
          </div>
          <span class="stair-code-badge ${meetsCommonRiser ? "pass" : "warn"}">${meetsCommonRiser ? "Common riser check" : "Verify riser height"}</span>
        </div>
        <div class="stair-preview-tabs" aria-label="Stringer preview modes">
          <span>Elevation</span>
          <a href="/apps/stringer/">Stringer</a>
          <a href="/apps/stringer/">Cut sheet</a>
        </div>
        <div class="stair-preview-frame">
          ${preview}
        </div>
        <div class="stair-preview-stats" aria-label="Stair layout summary">
          <div><span>Rise</span><strong>${format(totalRise)} in</strong></div>
          <div><span>Run</span><strong>${format(actualRun)} in</strong></div>
          <div><span>Pitch</span><strong>${format(stairAngle, 1)}°</strong></div>
          <div><span>Stringer</span><strong>${format(stringerLength)} in</strong></div>
        </div>
      </div>
      <ul class="plan-list">
        <li><strong>${t("Stair angle")}</strong>: ${format(stairAngle)} ${t("degrees from level.")}</li>
        <li><strong>${t("Plumb cut angle")}</strong>: ${format(plumbAngle)} ${t("degrees from the stringer edge.")}</li>
        <li><strong>${t("Approximate stringer length")}</strong>: ${format(stringerLength)} ${t("in before end cuts.")}</li>
        <li><strong>${t("Total run")}</strong>: ${format(actualRun)} ${t("in.")}</li>
      </ul>
      <section class="stair-options"><h3>Compare nearby layout options</h3><div class="grid tools">${options}</div></section>
      <p class="notice">${t(codeNote)} ${t("Always confirm local building requirements before cutting.")}</p>
      ${stringerCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
