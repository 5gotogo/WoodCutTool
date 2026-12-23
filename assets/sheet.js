// Generated from assets/app.js by scripts/build-sheet-runtime.mjs.
(function () {
const APP_STORE_URL = "https://apps.apple.com/us/app/cutlist-plywood-optimizer/id6768171871";
const getActiveLang = () => window.WCTTranslation?.getActiveLang?.() || "en";
const translateElement = (root, lang) => window.WCTTranslation?.translateElement?.(root, lang);
const format = (value, digits = 2) => {
  if (!Number.isFinite(value)) return "0";
  const fixed = value.toFixed(digits);
  return fixed.replace(/\.?0+$/, "");
};

const numberValue = (form, name, fallback = 0) => {
  const input = form.elements[name];
  const value = input ? Number(input.value) : fallback;
  return Number.isFinite(value) ? value : fallback;
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
const appCta = ({
  mode = "adjacent",
  source = "calculator-result",
  title = "",
  description = "",
} = {}) => {
  if (mode !== "plywood") {
    return `
      <div class="cta-panel adjacent-app-cta">
        <p class="eyebrow">Working with sheet goods too?</p>
        <h3>${mode === "board" ? "This result is a linear board estimate" : "Use the right workflow for the material"}</h3>
        <p>${mode === "board"
          ? "CutList is built for plywood, MDF, melamine, and other sheet stock. Open the app details when the project moves from linear boards to saved sheet layouts."
          : "CutList is the saved iPhone and iPad workspace for plywood layouts, cutting sequences, project history, and optional Pro export tools."}</p>
        <div class="cta-row">
          <a class="button secondary" href="/apps/cutlist/">See the CutList sheet-goods workflow</a>
        </div>
      </div>
    `;
  }

  return `
    <section class="conversion-cta conversion-cta-result" id="download-cutlist" data-conversion-cta data-conversion-source="${escapeHtml(source)}">
      <div class="conversion-cta-copy">
        <p class="eyebrow">Keep the checked result</p>
        <h3>${escapeHtml(title || "Do not let this reviewed plywood plan disappear with the browser tab")}</h3>
        <p>${escapeHtml(description || "Create the formal project in CutList, then keep its layout, waste, and step-by-step cutting sequence available offline in the shop.")}</p>
        <div class="cta-row">
          <a class="button" href="${APP_STORE_URL}" data-app-store-link data-platform-label data-conversion-placement="calculator-result" rel="nofollow noopener">Get CutList for saved projects</a>
          <a class="button secondary" href="/apps/cutlist/">See how the app workflow differs</a>
        </div>
        <ul class="conversion-proof-list" aria-label="CutList app features">
          <li>Subscription required</li>
          <li>No login</li>
          <li>No cloud upload</li>
          <li>Works offline</li>
        </ul>
        <p class="conversion-honesty-note">This browser draft is not transferred automatically. Re-enter the reviewed parts, or use on-device AI Scan in CutList Pro for a prepared list.</p>
      </div>
      <a class="conversion-qr" href="${APP_STORE_URL}" data-app-store-link data-conversion-placement="calculator-result-qr" aria-label="Scan or open the CutList App Store page">
        <img src="/assets/images/apps/cutlist/cutlist-app-store-qr.svg" width="132" height="132" loading="lazy" alt="QR code to get CutList on the App Store">
        <span><strong>On a computer?</strong> Scan with your iPhone or iPad.</span>
      </a>
    </section>
  `;
};
function initSheetCalculator() {
  const form = document.getElementById("sheet-form");
  const result = document.getElementById("sheet-result");
  if (!form || !result || form.dataset.sheetCalculatorBound) return;
  form.dataset.sheetCalculatorBound = "true";

  form.addEventListener("input", () => {
    if (result.querySelector(".notice")) result.textContent = "Inputs changed. Calculate again to update the estimate.";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = name => form.elements[name].valueAsNumber;
    const sheetLength = value("sheetLength"), sheetWidth = value("sheetWidth");
    const length = value("partLength"), width = value("partWidth");
    const qty = value("qty"), price = value("sheetPrice");
    const sheetArea = sheetLength * sheetWidth;
    const partArea = length * width * qty;
    const ratio = partArea * (1 + value("wastePercent") / 100) / sheetArea;
    const byArea = Math.ceil(ratio - 4 * Number.EPSILON * ratio);
    const orientations = [[length, width], [width, length]].filter(([l,w]) => l <= sheetLength && w <= sheetWidth);
    const fits = orientations.length > 0;
    // If every possible orientation spans both midlines, two parts must overlap.
    const limited = byArea < qty && orientations.every(([l,w]) => 2*l > sheetLength && 2*w > sheetWidth);
    const sheets = limited ? qty : byArea;
    window.WCTConversion?.track("calculator_complete", {
      calculator: "sheet", result_class: fits ? "estimate" : "no-fit"
    });
    if (!fits) {
      result.innerHTML = '<h2>Part too large</h2><p class="notice">One part exceeds the sheet in both orientations. Choose larger stock or revise the dimensions.</p>';
      return;
    }
    result.innerHTML = `
      <h2>Sheet estimate</h2>
      <p class="notice">${limited ? 'Only one part fits per sheet, even with rotation.' : 'Area only. Parts may need more sheets even when the total area fits.'} Check the layout before buying.</p>
      <div class="metric-grid">
        <div class="metric"><strong>${sheets}</strong><span>${limited ? 'Minimum sheets' : 'Sheets by area'}</span></div>
        <div class="metric"><strong>${format(partArea / 144)} ft²</strong><span>Net part area</span></div>
        <div class="metric"><strong>${format(Math.max(0, sheets * sheetArea - partArea) / 144)} ft²</strong><span>Unallocated area</span></div>
        <div class="metric"><strong>$${format(sheets * price)}</strong><span>Estimated cost</span></div>
      </div>
      ${qty <= 500 ? '<button class="button" type="button" data-check-fit>Check these parts in the layout calculator</button>'
        : '<p>Split the list into batches of up to 500 panels for layout checks.</p>'}
      <p role="status"></p>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
    result.querySelector("[data-check-fit]")?.addEventListener("click", async ({currentTarget: button}) => {
      button.disabled = true;
      try {
        const model = await import("/assets/cut-handoff-model.js");
        if (!button.isConnected) return;
        const project = model.sheetHandoff({sheetLength, sheetWidth, length, width, qty, price});
        sessionStorage.setItem(model.HANDOFF_KEY, JSON.stringify(project));
        location.assign("/plywood-cut-calculator/#import-cut-list");
      } catch {
        if (!button.isConnected) return;
        result.querySelector("[role=status]").innerHTML = 'List could not transfer. <a href="/plywood-cut-calculator/">Enter the parts manually</a>.';
      } finally {
        button.disabled = false;
      }
    });
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSheetCalculator, { once: true });
} else {
  initSheetCalculator();
}
})();
