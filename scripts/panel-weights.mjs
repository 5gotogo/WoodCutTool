// APA D510F (September 2020), table 13. These are performance categories
// and approximate plywood weights in lb/ft². Do not use the OSB column.
export const panelSource = "https://www.apawood.org/guides-tools-training/technical-document-library/technical-guides/panel-design-specification/?q=d510";
export const panelWeights = [
  ["3/8", 1.1], ["7/16", 1.3], ["15/32", 1.4], ["1/2", 1.5],
  ["19/32", 1.8], ["5/8", 1.9], ["23/32", 2.2], ["3/4", 2.3],
  ["7/8", 2.6], ["1", 3], ["1-1/8", 3.4]
].map(([label, psf]) => ({
  label, psf, id: "panel-" + label.replace("/", "-"),
  pounds: (32 * psf).toFixed(1), kg: (32 * psf * 0.45359237).toFixed(1)
}));

export function panelOptions(html) {
  const marker = /<!-- panel-options -->[\s\S]*?<!-- end-panel-options -->/;
  if (!marker.test(html)) throw Error("Missing panel weight presets");
  const items = panelWeights.map(({ label, id, psf }) =>
    `<option id="${id}" value="${psf}">${label} CAT plywood</option>`);
  return html.replace(marker, `<!-- panel-options -->\n                ${items.join("\n                ")}\n                <!-- end-panel-options -->`);
}

export function panelWeightChart() {
  const rows = panelWeights.map(({ label, id, psf, pounds, kg }) =>
    `<tr><th scope="row"><a href="/wood-weight-calculator/#${id}" aria-label="Calculate ${label} plywood weight">${label}</a></th><td>${psf.toFixed(1)}</td><td>${pounds}</td><td>${kg}</td></tr>`);
  return `<section class="deep-compare-section" id="weight-chart">
        <h2>4 × 8 plywood weight chart</h2>
        <p>Each row uses the approximate plywood weight for one <a href="${panelSource}">APA performance category (D510F, Table 13)</a>. Select a category to open a 96 × 48 inch sheet in the calculator. Change its size or quantity to match your order.</p>
        <div class="deep-table-wrap" tabindex="0" role="region" aria-label="Weights by plywood category">
          <table class="deep-compare-table">
            <thead><tr><th scope="col">Category</th><th scope="col">lb/ft²</th><th scope="col">lb</th><th scope="col">kg</th></tr></thead>
            <tbody>${rows.join("\n              ")}</tbody>
          </table>
        </div>
        <p>Figures use 32 ft² per sheet and 0.45359237 kg per pound. These are planning estimates for structural plywood. A category is a label, so keep a separate measurement for sizing grooves and cabinet parts.</p>
      </section>`;
}
