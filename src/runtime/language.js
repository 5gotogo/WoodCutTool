const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

const normalizeLang = (lang) => {
  const value = String(lang || "").toLowerCase();
  if (value.startsWith("zh-tw") || value.startsWith("zh-hk") || value.startsWith("zh-hant")) return "zh-TW";
  if (value.startsWith("zh")) return "zh-CN";
  if (value.startsWith("pt")) return "pt";
  if (value.startsWith("es")) return "es";
  if (value.startsWith("fr")) return "fr";
  if (value.startsWith("de")) return "de";
  if (value.startsWith("nl")) return "nl";
  if (value.startsWith("it")) return "it";
  if (value.startsWith("ar")) return "ar";
  if (value.startsWith("ja")) return "ja";
  return "en";
};

// Keep the canonical, server-rendered page in English unless a visitor explicitly
// selects another language. Auto-detecting the browser locale produced partially
// translated pages under the same URL, which weakened both readability and SEO.
const getActiveLang = () => {
  try { return normalizeLang(localStorage.getItem("woodcuttool-lang") || "en"); }
  catch { return normalizeLang(document.documentElement.lang); }
};
const isBlogPage = () => Boolean(document.querySelector("[data-blog-index], .blog-article-shell"));
const googleTranslateLanguages = {
  "zh-CN": "zh-CN",
  "zh-TW": "zh-TW",
  es: "es",
  pt: "pt",
  fr: "fr",
  de: "de",
  nl: "nl",
  it: "it",
  ar: "ar",
  ja: "ja"
};
let googleTranslateReady = false;
let pendingGoogleTranslateLang = null;
let blogTranslationsPromise = null;
let blogTranslationsLoaded = false;
let hasTranslatedDom = false;

const translateString = (text, lang = getActiveLang()) => {
  if (lang === "en") return text;
  const dict = translations[lang] || {};
  const trimmed = text.trim();
  if (!trimmed) return text;
  const translated = dict[trimmed];
  if (!translated) return text;
  return text.replace(trimmed, translated);
};

const t = (text, lang = getActiveLang()) => translateString(text, lang);

function translateElement(root = document.body, lang = getActiveLang()) {
  if (!root) return;
  if (lang === "en" && !hasTranslatedDom) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "TEXTAREA", "OPTION"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.matches("input, select")) return NodeFilter.FILTER_REJECT;
      return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.textContent);
    node.textContent = translateString(originalTextNodes.get(node), lang);
  });

  root.querySelectorAll?.("[aria-label], [title]").forEach((element) => {
    if (!originalAttributes.has(element)) {
      originalAttributes.set(element, {
        ariaLabel: element.getAttribute("aria-label"),
        title: element.getAttribute("title")
      });
    }
    const original = originalAttributes.get(element);
    if (original.ariaLabel) element.setAttribute("aria-label", translateString(original.ariaLabel, lang));
    if (original.title) element.setAttribute("title", translateString(original.title, lang));
  });
  if (lang !== "en") hasTranslatedDom = true;
}

window.WCTTranslation = Object.freeze({ t, getActiveLang, translateElement });

function loadBlogTranslations(lang) {
  if (!isBlogPage()) return Promise.resolve();
  if (lang !== "zh-CN" && lang !== "zh-TW") return Promise.resolve();
  if (blogTranslationsLoaded) return Promise.resolve();
  if (!blogTranslationsPromise) {
    const route = location.pathname.replace(/^\/blog\/?|\/$/g, "") || "index";
    blogTranslationsPromise = fetch(`/assets/blog-translations/${encodeURIComponent(route)}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Blog translations failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        Object.entries(data || {}).forEach(([lang, values]) => {
          translations[lang] = { ...(translations[lang] || {}), ...values };
        });
        blogTranslationsLoaded = true;
      })
      .catch((error) => {
        console.warn(error);
      });
  }
  return blogTranslationsPromise;
}

function ensureGoogleTranslateElement() {
  if (document.getElementById("google_translate_element")) return;
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  holder.className = "google-translate-holder";
  holder.setAttribute("aria-hidden", "true");
  document.body.appendChild(holder);
}

function setGoogleTranslateCookie(lang) {
  const value = lang === "en" ? "" : `/en/${googleTranslateLanguages[lang] || lang}`;
  const cookie = value ? `googtrans=${value}; path=/` : "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie = cookie;
  document.cookie = cookie.replace("path=/", `domain=.${location.hostname}; path=/`);
}

function applyGoogleTranslate(lang) {
  if (getActiveLang() !== lang) return;
  if (!isBlogPage()) return;
  if (lang === "zh-CN" || lang === "zh-TW") return;
  const code = googleTranslateLanguages[lang];
  if (lang === "en") {
    setGoogleTranslateCookie("en");
    return;
  }
  if (!code) return;

  pendingGoogleTranslateLang = lang;
  setGoogleTranslateCookie(lang);
  ensureGoogleTranslateElement();

  if (!window.google?.translate?.TranslateElement && !document.querySelector("script[data-google-translate]")) {
    window.googleTranslateElementInit = () => {
      googleTranslateReady = true;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: Object.values(googleTranslateLanguages).join(","),
          autoDisplay: false
        },
        "google_translate_element"
      );
      applyGoogleTranslate(pendingGoogleTranslateLang || lang);
    };

    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.dataset.googleTranslate = "true";
    document.head.appendChild(script);
    return;
  }

  const combo = document.querySelector(".goog-te-combo");
  if (!combo) {
    if (!googleTranslateReady || getActiveLang() !== lang) return;
    window.setTimeout(() => applyGoogleTranslate(lang), 250);
    return;
  }

  if (combo.value !== code) {
    combo.value = code;
    combo.dispatchEvent(new Event("change"));
  }
}

function setLanguage(lang) {
  const nextLang = normalizeLang(lang);
  try { localStorage.setItem("woodcuttool-lang", nextLang); } catch {}
  document.documentElement.lang = nextLang;
  document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
  const selector = document.getElementById("language-select");
  if (selector) selector.value = nextLang;
  if (nextLang !== "en" || hasTranslatedDom) {
    translateElement(document.body, nextLang);
  }
  if (isBlogPage() && nextLang !== "en") {
    loadBlogTranslations(nextLang).then(() => translateElement(document.body, getActiveLang()));
  }
  applyGoogleTranslate(nextLang);
}
