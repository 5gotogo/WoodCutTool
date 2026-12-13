(function () {
  const picker = document.getElementById("language-select");
  if (!picker) return;
  let pending;
  function load() {
    if (!pending) pending = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/assets/wood-language.js";
      script.onload = resolve;
      script.onerror = () => { script.remove(); pending = null; reject(Error("Language load failed")); };
      document.head.appendChild(script);
    });
    return pending;
  }
  let saved;
  try { saved = localStorage.getItem("woodcuttool-lang"); } catch {}
  if (saved && saved !== "en") load().catch(console.warn);
  let latest = 0;
  picker.addEventListener("change", () => {
    if (window.WCTWoodLanguageInitialized) return;
    const request = ++latest, lang = picker.value;
    try { localStorage.setItem("woodcuttool-lang", lang); } catch {}
    load().then(() => {
      if (request === latest) window.WCTWoodLanguage.setLanguage(lang);
    }).catch(console.warn);
  });
})();
