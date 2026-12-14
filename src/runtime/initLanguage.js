function initI18n() {
  const existingSelector = document.getElementById("language-select");
  if (existingSelector && !existingSelector.dataset.boundLanguagePicker) {
    existingSelector.dataset.boundLanguagePicker = "true";
    existingSelector.addEventListener("change", (event) => setLanguage(event.target.value));
  }

  if (!existingSelector) {
    let footerInner = document.querySelector(".site-footer .footer-inner");
    if (!footerInner) {
      const footer = document.createElement("footer");
      footer.className = "site-footer";
      footer.innerHTML = `<div class="footer-inner"></div>`;
      document.body.appendChild(footer);
      footerInner = footer.querySelector(".footer-inner");
    }
    const footerBottom = document.querySelector(".site-footer .footer-bottom");
    const wrapper = document.createElement("div");
    wrapper.className = "footer-language";
    wrapper.innerHTML = `<span class="footer-language-label">Language</span>`;
    const label = document.createElement("label");
    label.className = "language-picker";
    label.innerHTML = `
      <span class="visually-hidden">Language</span>
      <select id="language-select" aria-label="Language">
        ${Object.entries(LANGUAGE_OPTIONS).map(([value, name]) => `<option value="${value}">${name}</option>`).join("")}
      </select>
    `;
    wrapper.appendChild(label);
    if (footerInner && footerBottom) {
      footerInner.insertBefore(wrapper, footerBottom);
    } else {
      footerInner.appendChild(wrapper);
    }
    const selector = label.querySelector("select");
    selector.dataset.boundLanguagePicker = "true";
    selector.addEventListener("change", (event) => setLanguage(event.target.value));
  }

  setLanguage(getActiveLang());
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) translateElement(node, getActiveLang());
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
