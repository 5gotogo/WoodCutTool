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
