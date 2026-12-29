import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { makerByRoute, makers } from "./maker-workflows.mjs";
import { plywoodCoreSource } from "./build-plywood-core.mjs";
import { homeRuntimeSource, workflowUrl } from "./build-home-runtime.mjs";
import { sheetRuntimeSource } from "./build-sheet-runtime.mjs";
import { buildAppStyles, inlineAppStyles } from "./build-app-styles.mjs";
import { buildEditorialStyles, inlineArticleStyles, inlineBlogIndexStyles, inlineCompareStyles } from "./build-editorial-styles.mjs";
import { buildSiteStyles, inlineWoodStyles, inlineScreenshotRouteStyles } from "./build-site-styles.mjs";
import { buildFastAssets, homeSnapshot, writeChanged } from "./build-fast-assets.mjs";
import { scheduleImages } from "./image-delivery.mjs";
import { applyReadingIndexes } from "./build-reading-indexes.mjs";
import { postprocessCache } from "./page-cache.mjs";
import { performanceProfile } from "./site-performance-profile.mjs";
import { buildWoodRuntime, renderWoodChrome } from "./build-wood-runtime.mjs";
import { buildSiteNavigation } from "./build-site-navigation.mjs";
import { applyBootstrapHints, deferStructuredData } from "./loading-hints.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirs = new Set([".git", ".github", ".agents", ".codex", "node_modules", "dist", "assets"]);
const megaMenuFallbackStyle = "  <style>.mega-menu{display:none}</style>";
const HEADER_START = "<!-- shared-header:start -->";
const HEADER_END = "<!-- shared-header:end -->";
const FOOTER_START = "<!-- shared-footer:start -->";
const FOOTER_END = "<!-- shared-footer:end -->";
const headerMount = "<div data-site-header></div>";
const footerMount = "<div data-site-footer></div>";
const siteChromeScript = '  <script defer src="/assets/site-navigation.js"></script>';
const appStoreId = makers.cutlist.id;
const providerToken = String(process.env.APPLE_PROVIDER_TOKEN || "").trim();

function collectHtmlFiles(dir = root, prefix = "") {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ignoredDirs.has(entry.name)) continue;
    const absolute = join(dir, entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(absolute, relative));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(relative);
    }
  }
  return files.sort();
}

function applyStylesVersion(html, stylesheet) {
  if (!stylesheet) return html;
  return html.replace(/\/assets\/(?:styles|apps|editorial|compare|blog-article|content|learn|home|interactive|cut-list|projects|wood|wood-species|wood-database|planning|templates|construction|plywood|checklists|legal|glossary|workflow-shell)\.css(?:\?v=[^"]+)?/g, stylesheet);
}

function applyAppVersion(html) {
  return html.replace(/\/assets\/app\.js(?:\?v=[^"]+)?/g, "/assets/app.js");
}

function applySiteChromeVersion(html) {
  return html.replace(/\/assets\/(?:site-chrome|site-navigation)\.js(?:\?[^\"]*)?/g, "/assets/site-chrome.js");
}

function applyConversionVersion(html) {
  return html.replace(/\/assets\/conversion\.js(?:\?[^\"]*)?/g, "/assets/conversion.js");
}

function applyMegaMenuFallback(html) {
  if (html.includes("<style>.mega-menu{display:none}</style>")) return html;
  return html.replace("</head>", `${megaMenuFallbackStyle}\n</head>`);
}

function applySiteChromeScript(html) {
  let next = html.replace(/\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:site-chrome|site-navigation)\.js(?:\?[^\"]*)?")[^>]*>\s*<\/script>/g, "");
  const runtimeScriptPattern = /(\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:app|content-page|wood-page)\.js")[^>]*>\s*<\/script>)/;
  if (runtimeScriptPattern.test(next)) {
    return next.replace(runtimeScriptPattern, `\n${siteChromeScript}$1`);
  }
  return next.replace("</head>", `${siteChromeScript}\n</head>`);
}

function applyConversionScript(html, profile) {
  const conversionScript = profile.deferExtras
    ? '  <script defer fetchpriority="low" src="/assets/conversion.js"></script>'
    : '  <script defer src="/assets/conversion.js"></script>';
  const next = html.replace(/\s*<script\b(?=[^>]*\bsrc="\/assets\/conversion\.js(?:\?[^\"]*)?")[^>]*>\s*<\/script>/g, "");
  const appScriptPattern = /(\s*<script\b(?=[^>]*\bsrc="\/assets\/app\.js")[^>]*>\s*<\/script>)/;
  if (appScriptPattern.test(next)) {
    return next.replace(appScriptPattern, `$1\n${conversionScript}`);
  }
  const siteChromePattern = /(\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:site-chrome|site-navigation)\.js")[^>]*>\s*<\/script>)/;
  if (siteChromePattern.test(next)) {
    return next.replace(siteChromePattern, `$1\n${conversionScript}`);
  }
  return next.replace("</head>", `${conversionScript}\n</head>`);
}

function applyProfiledRuntime(html, profile) {
  const { runtimes } = profile;
  let next = html.replace(/\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:app|content-page|directory-page|blog-index|home|sheet|wood-page)\.js(?:\?[^"]*)?")[^>]*>\s*<\/script>/g, "");
  const priority = profile.deferExtras ? ' fetchpriority="low"' : "";
  const markup = runtimes.map(path => path.startsWith("/assets/fast/calc-")
    ? `  <script defer data-calculator src="${path}"></script>`
    : `  <script defer${priority} src="${path}"></script>`).join("\n");
  const siteChromePattern = /(\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:site-chrome|site-navigation)\.js")[^>]*>\s*<\/script>)/;
  if (siteChromePattern.test(next)) return next.replace(siteChromePattern, `$1\n${markup}`);
  return next.replace("</head>", `${markup}\n</head>`);
}

function applyImageConnections(html) {
  let next = html.replace(/\s*<link rel="preconnect" data-image-origin[^>]*>/g, "");
  const origins = new Set();
  for (const [tag, src] of next.matchAll(/<img\b[^>]*\bsrc="(https:\/\/[^\"]+)"[^>]*>/g)) {
    if (/loading="lazy"/.test(tag)) continue;
    origins.add(new URL(src).origin);
  }
  if (origins.size) next = next.replace(/(<meta\s+name="viewport"[^>]*>)/,
    `$1\n${[...origins].slice(0, 2).map(origin => `  <link rel="preconnect" data-image-origin href="${origin}">`).join("\n")}`);
  return next;
}

function stripSharedChrome(html) {
  return html
    .replace(/\s*<style>\.mega-menu\{display:none\}<\/style>/g, "")
    .replace(/\s*<script\b(?=[^>]*\bsrc="\/assets\/(?:site-chrome|site-navigation|conversion|app|content-page|directory-page|blog-index|home|sheet|wood-page)\.js(?:\?[^"]*)?")[^>]*>\s*<\/script>/g, "")
    .replace(/\s*<div\b[^>]*\bdata-site-header\b[^>]*>\s*<\/div>/gi, "")
    .replace(/\s*<div\b[^>]*\bdata-site-footer\b[^>]*>\s*<\/div>/gi, "");
}

function cutlistCampaignFor(file) {
  if (file === "index.html") return "smart-home";
  if (file === "apps/cutlist/index.html") return "smart-app-page";
  if (/^(cutlist|cut-list-calculator|plywood-cut-calculator|cabinet-cut-list-calculator)\//.test(file)) return "smart-calculator";
  if (file.startsWith("tools/components/")) return "smart-component";
  if (file.startsWith("templates/")) return "smart-template";
  if (file.startsWith("examples/")) return "smart-example";
  if (file.startsWith("learn/")) return "smart-learn";
  if (file.startsWith("troubleshooting/")) return "smart-troubleshoot";
  if (file.startsWith("blog/") && /(cutlist|cut-list|plywood|cabinet|sheet-layout|kerf|wood-waste)/.test(file)) return "smart-blog";
  return "";
}

function tileFitCampaignFor(file) {
  if (file === "tile-calculator/index.html") return "smart-tilefit-calculator";
  if (file === "apps/tilefit-tile-layout-planner/index.html") return "smart-tilefit-app-page";
  if (file.startsWith("legal/TileFit/")) return "smart-tilefit-legal";
  return "";
}

function applySmartAppBanner(html, file) {
  const route = "/" + file.replace(/index\.html$/, "");
  const maker = makerByRoute.get(route);
  const kind = route === maker?.landing ? "app-page" : route === maker?.guide || file.startsWith("learn/") ? "guide" : "calculator";
  // Preserve existing campaign names so historical CutList and TileFit counts stay comparable.
  const campaign = tileFitCampaignFor(file) || (maker && maker !== makers.cutlist
    ? `smart-${maker.key}-${kind}` : cutlistCampaignFor(file) || (maker ? "smart-calculator" : ""));
  const selectedAppStoreId = maker?.id ?? (file.startsWith("legal/TileFit/") ? makers.tilefit.id : appStoreId);
  const withoutExisting = html.replace(/\s*<meta\s+name="apple-itunes-app"[^>]*>/g, "");
  if (!campaign || !withoutExisting.includes('name="viewport"')) return withoutExisting;
  const affiliateData = [
    providerToken && /^\d+$/.test(providerToken) ? `pt=${providerToken}` : "",
    `ct=${campaign}`,
  ].filter(Boolean).join("&amp;");
  const workflow = maker ? ` data-maker="${maker.key}" data-name="${maker.name}" data-app="${maker.landing}" data-guide="${maker.guide}" data-calculator="${maker.tool}" data-store-id="${maker.id}"` : "";
  const content = `app-id=${selectedAppStoreId}, affiliate-data=${affiliateData}, app-argument=https://woodcuttool.com${route}`;
  return withoutExisting.replace(/(<meta\s+name="viewport"[^>]*>)/, `$1\n  <meta name="apple-itunes-app" content="${content}"${workflow}>`);
}

function applySharedChromeMounts(html) {
  let next = html;
  const headerBlockPattern = new RegExp(`${HEADER_START}[\\s\\S]*?${HEADER_END}`, "g");
  const headerMountPattern = /<div\b[^>]*\bdata-site-header\b[^>]*>\s*<\/div>/gi;
  const staticHeaderPattern = /<header\b(?=[^>]*\bclass=["'][^"']*\bsite-header\b[^"']*["'])[^>]*>[\s\S]*?<\/header>/gi;
  if (headerBlockPattern.test(next)) {
    next = next.replace(headerBlockPattern, headerMount);
  } else if (headerMountPattern.test(next)) {
    next = next.replace(headerMountPattern, headerMount);
  } else if (staticHeaderPattern.test(next)) {
    next = next.replace(staticHeaderPattern, headerMount);
  } else if (next.includes('<a class="skip-link"')) {
    next = next.replace(/(<a class="skip-link"[^>]*>[\s\S]*?<\/a>)/, `$1\n  ${headerMount}`);
  } else {
    next = next.replace(/<body([^>]*)>/, `<body$1>\n  ${headerMount}`);
  }
  next = next.replace(staticHeaderPattern, "");
  let keptHeaderMount = false;
  next = next.replace(headerMountPattern, () => {
    if (keptHeaderMount) return "";
    keptHeaderMount = true;
    return headerMount;
  });

  const footerBlockPattern = new RegExp(`${FOOTER_START}[\\s\\S]*?${FOOTER_END}`, "g");
  const footerMountPattern = /<div\b[^>]*\bdata-site-footer\b[^>]*>\s*<\/div>/gi;
  const staticFooterPattern = /<footer\b(?=[^>]*\bclass=["'][^"']*\bsite-footer\b[^"']*["'])[^>]*>[\s\S]*?<\/footer>/gi;
  if (footerBlockPattern.test(next)) {
    next = next.replace(footerBlockPattern, footerMount);
  } else if (footerMountPattern.test(next)) {
    next = next.replace(footerMountPattern, footerMount);
  } else if (staticFooterPattern.test(next)) {
    next = next.replace(staticFooterPattern, footerMount);
  } else {
    next = next.replace("</body>", `  ${footerMount}\n</body>`);
  }
  next = next.replace(staticFooterPattern, "");
  let keptFooterMount = false;
  next = next.replace(footerMountPattern, () => {
    if (keptFooterMount) return "";
    keptFooterMount = true;
    return footerMount;
  });

  return next;
}

buildFastAssets();
const files = collectHtmlFiles();
const cache = postprocessCache(providerToken);
let updated = 0;
let skipped = 0;

for (const file of files) {
  const absolute = join(root, file);
  const html = readFileSync(absolute, "utf8");
  // The two planner pages also depend on script contents outside the HTML cache.
  const plywood = file === "plywood-cut-calculator/index.html";
  if (file !== "index.html" && !plywood && cache.hit(file, html)) { skipped++; continue; }
  const profile = performanceProfile(file, html);
  let next = html.replace(/\s*<script defer data-calculator src="\/assets\/fast\/calc-[\w.-]+\.js"><\/script>/g, "");
  if (!profile.stylesheet && !profile.runtimes.length) {
    next = stripSharedChrome(next);
  } else {
    next = applyStylesVersion(next, profile.stylesheet);
    next = applyConversionVersion(applySiteChromeVersion(applyAppVersion(next)));
    next = applySiteChromeScript(applyMegaMenuFallback(next));
    next = applySharedChromeMounts(applyConversionScript(next, profile));
    next = applyProfiledRuntime(next, profile);
    if (plywood) next = next.replace(/src="\/assets\/plywood-workflow\.js(?:\?[^"]*)?"/, `src="${workflowUrl}"`);
    next = applySmartAppBanner(next, file);
  }

  if (file.startsWith("wood/")) {
    const chrome = renderWoodChrome(`/${file.replace(/index\.html$/, "")}`);
    next = next.replace(/\s*<script\b[^>]*\bsrc="\/assets\/(?:site-chrome|site-navigation)\.js"[^>]*><\/script>/g, "")
      .replace(footerMount, chrome.footer);
  }

  // Avoid pushing the heading out of the first response chunk with JSON-LD.
  if (["/assets/planning.css", "/assets/learn.css", "/assets/projects.css", "/assets/checklists.css",
       "/assets/interactive.css", "/assets/cut-list.css", "/assets/plywood.css"].includes(profile.stylesheet) ||
      file.startsWith("furniture-anatomy/") ||
      /^(?:timber-dictionary|glossary|apps|tools|compare|templates)\/index\.html$/.test(file)) {
    next = deferStructuredData(next);
  } else if (file === "index.html" || file === "blog/index.html") {
    const schemas = [];
    next = next.replace(/<head>[\s\S]*?<\/head>/, (head) => head.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (schema) => {
      schemas.push(schema.trim());
      return "";
    }));
    if (schemas.length) next = next.replace("</main>", `</main>\n  ${schemas.join("\n  ")}`);
  }

  next = scheduleImages(next, profile.nearby);
  next = applyImageConnections(next);
  next = applyBootstrapHints(next, profile);
  // The header is mounted by a deferred runtime. Discover its tiny shared logo
  // in the document instead of starting another RTT only after that JS runs.
  next = next.replace(/\s*<link rel="preload" data-site-brand[^>]*>/g, "");
  if (profile.stylesheet) next = next.replace("</head>", '  <link rel="preload" data-site-brand as="image" href="/assets/icons/brand-icon.webp" fetchpriority="low">\n</head>');

  if (next === html) {
    skipped += 1;
    continue;
  }

  writeFileSync(absolute, next);
  updated += 1;
}

console.log(`Applied shared site chrome to ${updated} pages${skipped ? `, skipped ${skipped}` : ""}.`);
writeChanged("assets/home.js", homeRuntimeSource());
writeChanged("assets/sheet.js", sheetRuntimeSource());
buildSiteNavigation();
buildWoodRuntime();
// Complete the four directory pages before scanning their markup and runtime
// dependencies. A second build must produce the same CSS as the first one.
for (const route of ["tools", "learn", "glossary", "blog/archive"]) {
  const file = route + "/index.html";
  const html = readFileSync(join(root, file), "utf8");
  const next = applyReadingIndexes(file, html);
  if (next !== html) writeFileSync(join(root, file), next);
}
const styles = buildAppStyles();
const editorial = buildEditorialStyles();
buildSiteStyles();
inlineWoodStyles();
inlineScreenshotRouteStyles();
inlineBlogIndexStyles();
inlineCompareStyles(editorial);
inlineAppStyles(styles);
inlineArticleStyles(editorial);

// Preserve the authored order of route-specific CSS, including project and
// calculator controls. Refresh these on every build; never retain stale copies.
for (const file of files) {
  const path = join(root, file);
  const html = readFileSync(path, "utf8");
  const next = html.replace(/<link rel="stylesheet" href="(\/assets\/[\w-]+\.css)">|<style data-page-styles="(\/assets\/[\w-]+\.css)">[\s\S]*?<\/style>/g,
    (_, href, inlineHref) => {
      const source = href || inlineHref;
      return `<style data-page-styles="${source}">${readFileSync(join(root, source), "utf8")}</style>`;
    }).replace(/^[ \t]+$/gm, "");
  if (next !== html) writeFileSync(path, next);
  cache.record(file, next);
  if (file === "index.html") writeChanged("functions/lib/home-snapshot.js", homeSnapshot(next));
}

writeChanged("assets/plywood-core.js", plywoodCoreSource());
cache.save();
