import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://woodcuttool.com";
const errors = [];

function read(relative) {
  return readFileSync(join(root, relative), "utf8");
}

function routeFile(route) {
  return route === "/"
    ? join(root, "index.html")
    : join(root, route.replace(/^\/|\/$/g, ""), "index.html");
}

function normalizeRoute(value) {
  const decoded = String(value || "").replaceAll("&amp;", "&").trim();
  if (
    !decoded ||
    decoded.startsWith("#") ||
    decoded.startsWith("mailto:") ||
    decoded.startsWith("tel:") ||
    decoded.startsWith("javascript:")
  ) {
    return "";
  }

  let url;
  try {
    url = new URL(decoded, siteUrl);
  } catch {
    return "";
  }

  if (url.origin !== siteUrl) {
    return "";
  }

  let pathname = url.pathname.replace(/\/index\.html$/, "/");
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  if (!pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(pathname)) pathname += "/";
  return pathname;
}

const sitemapIndex = read("sitemap.xml");
const childSitemaps = [...sitemapIndex.matchAll(/<sitemap><loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname.replace(/^\//, ""));

if (!childSitemaps.length) {
  errors.push("sitemap.xml does not reference any child sitemaps.");
}

const sitemapRoutes = childSitemaps.flatMap((file) => {
  if (!existsSync(join(root, file))) {
    errors.push(`Missing child sitemap: ${file}`);
    return [];
  }
  return [...read(file).matchAll(/<url><loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname);
});
const routeSet = new Set(sitemapRoutes);

if (routeSet.size !== sitemapRoutes.length) {
  errors.push("Sitemap routes are not unique.");
}
if (!routeSet.has("/")) {
  errors.push("Sitemap is missing the home route.");
}

const siteChrome = read("assets/site-chrome.js");
let renderedHeader = "";
let renderedFooter = "";
const headerTarget = {
  set outerHTML(value) {
    renderedHeader = String(value);
  }
};
const footerTarget = {
  set outerHTML(value) {
    renderedFooter = String(value);
  }
};

try {
  runInNewContext(siteChrome, {
    window: { location: { pathname: "/" } },
    document: {
      querySelector(selector) {
        if (selector === "[data-site-header]") return headerTarget;
        if (selector === "[data-site-footer]") return footerTarget;
        return null;
      }
    }
  }, { timeout: 1000 });
} catch (error) {
  errors.push(`Unable to render shared site chrome for architecture audit: ${error.message}`);
}

if (!renderedHeader.includes('class="site-header"') || !renderedFooter.includes('class="site-footer"')) {
  errors.push("Shared site chrome did not render both the header and footer.");
}

const renderedSharedChrome = `${renderedHeader}${renderedFooter}`;
const sharedInternalTargets = new Set(
  [...renderedSharedChrome.matchAll(/\bhref=["']([^"']+)["']/gi)]
    .map((match) => normalizeRoute(match[1]))
    .filter(Boolean)
);

for (const target of sharedInternalTargets) {
  if (routeSet.has(target)) continue;

  const clean = target.replace(/^\/|\/$/g, "");
  const staticTarget = target.endsWith("/")
    ? join(root, clean, "index.html")
    : join(root, clean);
  const functionTarget = join(root, "functions", `${clean}.js`);
  if (!existsSync(staticTarget) && !existsSync(functionTarget)) {
    errors.push(`Shared runtime navigation references a missing local target: ${target}`);
  }
}

const sharedNavigationRoutes = new Set(
  [...sharedInternalTargets].filter((route) => routeSet.has(route))
);
const linksByRoute = new Map();
const rawLinksByRoute = new Map();
const renderedInboundSources = new Map([...routeSet].map((route) => [route, new Set()]));
const contextualInboundSources = new Map([...routeSet].map((route) => [route, new Set()]));

for (const route of routeSet) {
  const file = routeFile(route);
  if (!existsSync(file)) {
    errors.push(`Sitemap route has no index.html: ${route}`);
    continue;
  }

  const html = readFileSync(file, "utf8");
  const headerMounts = html.match(/<div\b[^>]*\bdata-site-header\b[^>]*>\s*<\/div>/gi) ?? [];
  const footerMounts = html.match(/<div\b[^>]*\bdata-site-footer\b[^>]*>\s*<\/div>/gi) ?? [];
  const staticWood = route.startsWith("/wood/");
  const staticHeaders = html.match(/<header class="site-header">/g) ?? [];
  const staticFooters = html.match(/<footer class="site-footer">/g) ?? [];
  if (staticWood ? (headerMounts.length !== 1 || footerMounts.length || staticHeaders.length || staticFooters.length !== 1) : (headerMounts.length !== 1 || footerMounts.length !== 1)) {
    errors.push(`Sitemap route lacks the expected shared header and footer: ${route}`);
  }

  const contextualHtml = staticWood ? html.replace(/<header class="site-header">[\s\S]*?<\/header>|<footer class="site-footer">[\s\S]*?<\/footer>/g, "") : html;
  const contextualTargets = new Set(
    [...contextualHtml.matchAll(/\bhref=["']([^"']+)["']/gi)]
      .map((match) => normalizeRoute(match[1]))
      .filter((target) => target && routeSet.has(target))
  );
  const rawTargets = new Set([...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)]
    .map(match => normalizeRoute(match[1])).filter(target => target && routeSet.has(target)));
  rawLinksByRoute.set(route, rawTargets);
  const targets = new Set([...sharedNavigationRoutes, ...contextualTargets]);
  linksByRoute.set(route, targets);

  for (const target of targets) {
    if (target !== route) renderedInboundSources.get(target)?.add(route);
  }
  for (const target of contextualTargets) {
    if (target !== route) contextualInboundSources.get(target)?.add(route);
  }
}

const depth = new Map([["/", 0]]);
const queue = ["/"];
for (let index = 0; index < queue.length; index += 1) {
  const route = queue[index];
  for (const target of linksByRoute.get(route) || []) {
    if (depth.has(target)) continue;
    depth.set(target, depth.get(route) + 1);
    queue.push(target);
  }
}

const unreachable = [...routeSet].filter((route) => !depth.has(route));
if (unreachable.length) {
  errors.push(`Unreachable sitemap routes (${unreachable.length}): ${unreachable.slice(0, 20).join(", ")}`);
}

const deepRoutes = [...depth].filter(([, value]) => value > 3);
if (deepRoutes.length) {
  errors.push(`Sitemap routes deeper than 3 clicks (${deepRoutes.length}): ${deepRoutes.slice(0, 20).map(([route, value]) => `${route} (${value})`).join(", ")}`);
}

const zeroInbound = [...routeSet].filter((route) => route !== "/" && !(renderedInboundSources.get(route)?.size));
if (zeroInbound.length) {
  errors.push(`Sitemap routes with no internal inbound source (${zeroInbound.length}): ${zeroInbound.slice(0, 20).join(", ")}`);
}

const expectedSharedHubs = [
  "/tools/",
  "/tools/components/",
  "/projects/",
  "/one-sheet-projects/",
  "/templates/",
  "/examples/",
  "/worksheets/",
  "/learn/",
  "/troubleshooting/",
  "/checklists/",
  "/compare/",
  "/research/",
  "/glossary/",
  "/wood/",
  "/material-library/",
  "/blog/",
  "/apps/"
];
for (const hub of expectedSharedHubs) {
  if (!sharedNavigationRoutes.has(hub)) {
    errors.push(`Shared runtime navigation does not expose hub: ${hub}`);
  }
}

const expectedRuntimeNav = '${navMenuItem({ href: "/tools/", label: "Tools"';
if (!siteChrome.includes(expectedRuntimeNav) ||
    !siteChrome.includes("${resourceNavMenu(projectsMenu)}") ||
    !siteChrome.includes("${resourceNavMenu(learnMenu)}") ||
    !siteChrome.includes("${resourceNavMenu(resourcesMenu)}") ||
    !siteChrome.includes('${navMenuItem({ href: "/apps/", label: "Apps"')) {
  errors.push("Runtime navigation does not render the five consolidated top-level destinations.");
}
if (!siteChrome.includes('class="nav-menu-toggle"')) {
  errors.push("Runtime navigation does not separate destination links from mobile menu toggles.");
}

for (const route of ["/tools/", "/tools/components/", "/projects/", "/one-sheet-projects/", "/learn/", "/apps/", "/glossary/", "/timber-industry/", "/wood-mechanics/", "/wood-durability/", "/wood-anatomy/", "/wood-drying/", "/wood-panel-atlas/", "/furniture-anatomy/", "/furniture-anatomy/tables/", "/furniture-anatomy/cabinets/", "/furniture-anatomy/beds/", "/furniture-anatomy/desks/", "/furniture-anatomy/screens/", "/furniture-anatomy/benches/", "/furniture-anatomy/shelves/", "/furniture-anatomy/mirrors/", "/furniture-anatomy/stands/", "/furniture-anatomy/boxes/", "/furniture-anatomy/vessels/", "/furniture-anatomy/doors/", "/furniture-anatomy/timber-details/", "/furniture-anatomy/stringed/", "/furniture-anatomy/sound/", "/furniture-anatomy/textile-tools/", "/furniture-anatomy/clocks/", "/furniture-anatomy/gameboards/", "/furniture-anatomy/boat-models/", "/furniture-anatomy/hand-tools/", "/timber-dictionary/", "/tinnitus/"]) {
  const file = routeFile(route);
  if (!existsSync(file) || !/"@type"\s*:\s*"BreadcrumbList"/.test(readFileSync(file, "utf8"))) {
    errors.push(`Primary hub is missing BreadcrumbList structured data: ${route}`);
  }
}

for (const legacyRoute of ["/apps/pdfscanner/", "/apps/receipt/"]) {
  if (routeSet.has(legacyRoute)) {
    errors.push(`Thin legacy app route remains in the sitemap: ${legacyRoute}`);
  }
  const html = readFileSync(routeFile(legacyRoute), "utf8");
  if (!/name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b/i.test(html)) {
    errors.push(`Thin legacy app route is not noindex: ${legacyRoute}`);
  }
}

const depthCounts = {};
for (const value of depth.values()) {
  depthCounts[value] = (depthCounts[value] || 0) + 1;
}
const maxDepth = Math.max(...depth.values());
const renderedInboundValues = [...renderedInboundSources]
  .filter(([route]) => route !== "/")
  .map(([, sources]) => sources.size);
const contextualInboundValues = [...contextualInboundSources]
  .filter(([route]) => route !== "/")
  .map(([, sources]) => sources.size);
const zeroContextualInbound = [...routeSet]
  .filter((route) => route !== "/" && !(contextualInboundSources.get(route)?.size));

const rawDepth = new Map([["/", 0]]);
const rawQueue = ["/"];
for (let i = 0; i < rawQueue.length; i++) {
  const route = rawQueue[i];
  for (const target of rawLinksByRoute.get(route) || []) {
    if (rawDepth.has(target)) continue;
    rawDepth.set(target, rawDepth.get(route) + 1);
    rawQueue.push(target);
  }
}
const rawUnreachable = [...routeSet].filter(route => !rawDepth.has(route));
if (rawUnreachable.length) errors.push(`Routes unreachable through raw HTML anchors: ${rawUnreachable.join(", ")}`);

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}

console.log(JSON.stringify({
  rawHtmlReachableRoutes: rawDepth.size,
  rawHtmlMaxClickDepth: Math.max(...rawDepth.values()),
  rawHtmlUnreachableRoutes: rawUnreachable,
  sitemapRoutes: routeSet.size,
  reachableRoutes: depth.size,
  maxClickDepth: maxDepth,
  depthDistribution: depthCounts,
  sharedNavigationRoutes: sharedNavigationRoutes.size,
  minimumRenderedInboundSources: Math.min(...renderedInboundValues),
  zeroRenderedInboundRoutes: zeroInbound.length,
  minimumContextualInboundSources: Math.min(...contextualInboundValues),
  zeroContextualInboundRoutes: zeroContextualInbound.length
}, null, 2));
