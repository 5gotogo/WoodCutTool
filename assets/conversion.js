(function () {
  const APP_ID = "6768171871";
  const APP_PATH = "/go/cutlist/";
  // Match the raw href cheaply, then check the resolved path on candidates only.
  const storeLinks = `a[href*="id${APP_ID}"], a[href*="${APP_PATH.slice(1, -1)}"]`;
  const EVENT_ENDPOINT = "/api/conversion-event";
  const seenImpressions = new WeakSet();
  const observingImpressions = new WeakSet();

  function cleanToken(value, fallback = "website") {
    const token = String(value || fallback)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 30);
    return token || fallback;
  }

  function routeSource() {
    const path = window.location.pathname;
    if (path === "/apps/cutlist/" || path === "/apps/cutlist-plywood-optimizer/") return "app-page";
    if (path === "/plywood-cut-calculator/" || path === "/cutlist/" || path === "/cut-list-calculator/") return "calculator-page";
    if (path.startsWith("/templates/")) return "template";
    if (path.startsWith("/examples/")) return "example";
    if (path.startsWith("/estimating/")) return "estimating";
    if (path.startsWith("/projects/")) return "project";
    if (path.startsWith("/learn/")) return "learn";
    if (path.startsWith("/troubleshooting/")) return "troubleshooting";
    if (path.startsWith("/blog/")) return "blog";
    return path === "/" ? "home" : "website";
  }

  function deviceClass() {
    const ua = navigator.userAgent || "";
    if (/iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ipad";
    if (/iPhone|iPod/i.test(ua)) return "iphone";
    if (/Android/i.test(ua)) return "android";
    return window.matchMedia("(max-width: 760px)").matches ? "mobile-other" : "desktop";
  }

  function safeDetails(details = {}) {
    const allowed = {};
    for (const [key, value] of Object.entries(details)) {
      if (!/^[a-z][a-z0-9_]{0,31}$/.test(key)) continue;
      if (typeof value === "number" && Number.isFinite(value)) {
        allowed[key] = Math.round(value * 100) / 100;
      } else if (typeof value === "boolean") {
        allowed[key] = value;
      } else if (typeof value === "string") {
        allowed[key] = value.slice(0, key.endsWith("_route") ? 180 : 80);
      }
    }
    return allowed;
  }

  function track(event, details = {}) {
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
    const scenario = document.querySelector("#plywood-form, #sheet-form")?.dataset.scenario || document.querySelector("[data-cut-handoff]")?.dataset.scenario;
    if (["bookshelf", "garage-shelves", "base-cabinet", "plywood-strip-reservation", "sheet-estimate"].includes(scenario)) details = { ...details, scenario };
    const payload = JSON.stringify({
      event: cleanToken(event, "event"),
      source: cleanToken(details.source || routeSource()),
      path: window.location.pathname.slice(0, 180),
      device: deviceClass(),
      details: safeDetails(details),
      timestamp: new Date().toISOString(),
    });

    try {
      if (!navigator.sendBeacon?.(EVENT_ENDPOINT, new Blob([payload], { type: "application/json" }))) {
        fetch(EVENT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
          credentials: "same-origin",
        }).catch(() => {});
      }
    } catch {
      // Conversion measurement must never block the planning tools.
    }

    window.dispatchEvent(new CustomEvent("woodcuttool:conversion", {
      detail: JSON.parse(payload),
    }));
  }

  function placementFor(link) {
    return cleanToken(
      link.dataset.conversionPlacement ||
      link.closest("[data-conversion-cta]")?.dataset.conversionSource ||
      (link.classList.contains("nav-download-cta") ? "navigation" : "content"),
      "content",
    );
  }

  function redirectHref(source, placement) {
    const params = new URLSearchParams({
      source: cleanToken(source),
      placement: cleanToken(placement),
    });
    return `${APP_PATH}?${params.toString()}`;
  }

  function isCutListStoreLink(link) {
    if (!(link instanceof HTMLAnchorElement) || link.search.includes("see-all=reviews")) return false;
    const path = link.pathname;
    if (path === APP_PATH || path === APP_PATH.slice(0, -1)) return link.origin === location.origin;
    return path.endsWith(`/id${APP_ID}`) || path.endsWith(`/id${APP_ID}/`);
  }

  function prepareLink(link) {
    if (!isCutListStoreLink(link)) return;
    const placement = placementFor(link);
    const source = cleanToken(
      link.closest("[data-conversion-cta]")?.dataset.conversionSource || routeSource(),
    );
    link.href = redirectHref(source, placement);
    link.dataset.appStoreLink = "";
    link.dataset.conversionSource = source;
    link.dataset.conversionPlacement = placement;
    link.rel = "nofollow noopener";
    observeCta(link);
    if (link.hasAttribute("data-platform-label")) {
      const label = link.querySelector("[data-platform-label-text]");
      link.dataset.originalLabel ||= (label || link).textContent.trim();
      if (deviceClass() === "iphone" || deviceClass() === "ipad") {
        if (label) {
          label.textContent = "App Store";
        } else {
          link.textContent = "App Store";
        }
        link.setAttribute("aria-label", "Get CutList on the App Store");
      }
    }
    return true;
  }

  function prepareLinks(root = document) {
    root.querySelectorAll(storeLinks).forEach(prepareLink);
  }

  // Measure the visible store link itself, including independent QR and text links.
  // A container impression would also count hidden controls on mobile.
  const impressions = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (!isIntersecting || intersectionRatio < 0.35 || seenImpressions.has(target)) continue;
      seenImpressions.add(target);
      impressions.unobserve(target);
      track("cta_impression", {
        source: target.dataset.conversionSource,
        placement: target.dataset.conversionPlacement,
      });
    }
  }, { threshold: 0.35 }) : null;

  function observeCta(link) {
    if (!impressions || observingImpressions.has(link)) return;
    observingImpressions.add(link);
    impressions.observe(link);
  }

  // First interaction per form and scenario, including an unchanged sample submitted by hand.
  const started = new WeakMap();
  const calculators = new Map([
    ["home-cut-form", "home-plywood"], ["plywood-form", "plywood"], ["sheet-form", "sheet"],
  ]);
  function startCalculator(event) {
    const form = event.target.form || event.target;
    const calculator = calculators.get(form.id);
    if (!calculator) return;
    const scenario = form.dataset.scenario || "none";
    if (started.get(form) === scenario) return;
    started.set(form, scenario);
    track("calculator_start", { calculator, cluster: "layout-optimization", source_route: location.pathname, scenario });
  }
  document.addEventListener("input", startCalculator, true);
  document.addEventListener("submit", startCalculator, true);

  // Only emit the site's declared public destinations, never URL parameters or project data.
  const workflow = document.querySelector("meta[data-maker]")?.dataset;
  function trackMakerLink(link) {
    if (!workflow || link.hasAttribute("download") || link.hasAttribute("data-conversion-event")) return;
    const placement = link.closest(".site-header") ? "navigation" : link.closest(".site-footer") ? "footer" : "content";
    const details = { cluster: workflow.maker, source_route: location.pathname, placement };
    if (link.origin === location.origin && link.pathname !== location.pathname) {
      const type = ["app","guide","calculator"].find(key => workflow[key] === link.pathname);
      if (type) {
        track("maker_click", { ...details, destination_type: type, destination_route: workflow[type] });
        return;
      }
    }
    // CutList already has its own click and redirect events.
    if (workflow.maker === "cutlist") return;
    const url = new URL(link.href);
    const product = url.origin === location.origin && url.pathname === "/go/app-store/"
      ? url.searchParams.get("product") : url.origin === "https://apps.apple.com" ? url.pathname : null;
    if (product?.endsWith("/id" + workflow.storeId) && !url.search.includes("see-all")) {
      track("app_store_outbound", { ...details, app: workflow.maker });
    }
  }

  function trackedLinkDetails(link) {
    const details = {};
    const fields = {
      cluster: "conversionCluster",
      source_route: "conversionSourceRoute",
      placement: "conversionPlacement",
      destination_type: "conversionDestinationType",
      destination_route: "conversionDestinationRoute",
      asset_route: "conversionAssetRoute",
      dataset: "conversionDataset",
      version: "conversionVersion",
      calculator: "conversionCalculator",
      result_class: "conversionResultClass",
      app: "conversionApp",
    };
    for (const [field, datasetKey] of Object.entries(fields)) {
      if (link.dataset[datasetKey]) details[field] = link.dataset[datasetKey];
    }
    return details;
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest?.("a[href]");
    if (anchor instanceof HTMLAnchorElement && workflow) trackMakerLink(anchor);
    const link = event.target.closest?.("[data-conversion-event]");
    if (!(link instanceof HTMLAnchorElement)) return;
    track(link.dataset.conversionEvent, trackedLinkDetails(link));
  }, true);

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.(storeLinks);
    if (!link || !prepareLink(link)) return;
    track("app_store_click", {
      source: link.dataset.conversionSource || routeSource(),
      placement: link.dataset.conversionPlacement || placementFor(link),
      label: link.textContent.trim(),
    });
  }, true);

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const calculator = form.id.replace(/-form$/, "");
    if (!calculator || form.dataset.managedConversion === "true") return;
    track("calculator_submit", { calculator });
  }, true);

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (!(node instanceof Element) || !node.isConnected) continue;
        if (node instanceof HTMLAnchorElement && node.matches(storeLinks)) prepareLink(node);
        if (node.firstElementChild) prepareLinks(node);
      }
    }
  });

  function init() {
    document.documentElement.dataset.conversionDevice = deviceClass();
    prepareLinks();
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.WCTConversion = {
    track,
    appStoreHref(source = routeSource(), placement = "content") {
      return redirectHref(source, placement);
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
