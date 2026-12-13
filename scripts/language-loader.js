(function () {
  const files = LANGUAGE_FILES;
  const engine = ENGINE_FILE;
  const selector = document.getElementById("language-select");
  if (!selector || selector.dataset.boundContentLanguageLoader) return;
  selector.dataset.boundContentLanguageLoader = "true";
  let generation = 0, retry = 0, runtimePromise;
  async function change(lang) {
    const request = ++generation;
    if (!Object.hasOwn(files, lang)) lang = "en";
    if (lang === "en" && !window.WCTAppInitialized) {
      selector.value = "en";
      try { localStorage.setItem("woodcuttool-lang", "en"); } catch {}
      return;
    }
    const suffix = retry ? "?retry=" + retry : "";
    try {
      const [runtime, messages] = await Promise.all([
        runtimePromise ??= import(engine + suffix).catch(error => { runtimePromise = null; throw error; }),
        lang === "en" ? null : import(files[lang] + suffix)
      ]);
      if (request !== generation) return;
      runtime.apply(lang, messages?.default);
      window.WCTAppInitialized = true;
    } catch (error) {
      if (request !== generation) return;
      retry++;
      selector.value = document.documentElement.lang || "en";
      console.warn("Language could not be loaded. Select it again to retry.", error);
    }
  }
  selector.addEventListener("change", () => change(selector.value));
  let saved;
  try { saved = localStorage.getItem("woodcuttool-lang"); } catch {}
  if (saved && saved !== "en") change(saved);
})();
