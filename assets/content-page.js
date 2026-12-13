// Generated from scripts/language-loader.js.
(function () {
  const files = {"zh-CN":"/assets/fast/lang-zh-CN.1732c4d3fd2ab7be.js","zh-TW":"/assets/fast/lang-zh-TW.e38044e3e7d5f12c.js","es":"/assets/fast/lang-es.53d38c95b99d6abe.js","pt":"/assets/fast/lang-pt.a4313a6ae66afcd4.js","fr":"/assets/fast/lang-fr.65ed7aef0ee8428d.js","de":"/assets/fast/lang-de.4f2eb5c5b26d6e9d.js","it":"/assets/fast/lang-it.49d0fc4a4bcd9dbd.js","ar":"/assets/fast/lang-ar.daa9de864d55264d.js","ja":"/assets/fast/lang-ja.38c46f2452e5f1de.js","nl":"/assets/fast/lang-nl.ad1a35c4f42285e3.js"};
  const engine = "/assets/fast/translate.ed8cc526d3dab649.js";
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
