import { readFileSync } from "node:fs";

const imports = new Map();
function moduleDependencies(path) {
  if (!imports.has(path)) {
    // The site's entry modules use named, local imports. Never chase import()
    // (e.g. language packs, the homepage solver and menu content).
    const source = readFileSync(new URL(".." + path, import.meta.url), "utf8");
    const dependencies = [...source.matchAll(/^import\s*\{[^}]*\}\s*from\s*["'](?:\.\/|\/assets\/)([\w-]+\.js)["']/gm)];
    imports.set(path, dependencies.map(match => "/assets/" + match[1]));
  }
  return imports.get(path);
}

// Discover static dependencies alongside the entry module, without a second
// network round trip. Reuse any hints supplied by individual page generators.
export function initialDependencies(html) {
  const modules = new Set();
  if (!html.includes('type="module"')) return [];
  for (const [, path] of html.matchAll(/<script\b(?=[^>]*\stype="module")[^>]*\ssrc="(\/assets\/[\w-]+\.js)"[^>]*>/g)) {
    for (const dependency of moduleDependencies(path)) modules.add(dependency);
  }
  return [...modules];
}

function dependencyHints(html) {
  return initialDependencies(html).filter(path => !html.includes('rel="modulepreload" href="' + path + '"'))
    .map(path => '<link rel="modulepreload" data-site-bootstrap href="' + path + '" fetchpriority="low">');
}

function heroHint(html) {
  // Typed <picture> fallbacks need their own matching source selection.
  if (/<link\b(?![^>]*data-site-brand)[^>]*\bas="image"/.test(html)) return "";
  const match = html.match(/<img\b(?=[^>]*\sfetchpriority="high")[^>]*>/);
  if (!match || html.lastIndexOf("<picture", match.index) > html.lastIndexOf("</picture>", match.index)) return "";
  const tag = match[0];
  const src = tag.match(/\ssrc="(\/assets\/images\/[\w./-]+\.webp)"/)?.[1];
  if (!src || tag.includes('loading="lazy"')) return "";
  const responsive = [...tag.matchAll(/\s(srcset|sizes)="[^"]*"/g)].map(([attribute]) => " image" + attribute.trim()).join("");
  return '<link rel="preload" data-site-bootstrap as="image" href="' + src + '"' + responsive + ' fetchpriority="high">';
}

// Keep deferred execution order, but discover critical bootstraps before the
// inline stylesheet is parsed. This prevents late script requests on busy CPUs.
export function applyBootstrapHints(html, profile) {
  let next = html.replace(/\s*<link rel="(?:module)?preload" data-site-bootstrap[^>]*>/g, "");
  const paths = profile.stylesheet
    ? [profile.runtimes.includes("/assets/wood-page.js") ? "/assets/wood-page.js" : "/assets/site-navigation.js",
      ...profile.runtimes.filter(path => path === "/assets/app.js" || path.startsWith("/assets/fast/calc-"))]
    : [];
  for (const module of profile.modules || []) {
    const tag = `<link rel="modulepreload" href="${module}">`;
    next = next.replace("\n  " + tag, "").replace(/(<meta\s+name="viewport"[^>]*>)/, `$1\n  ${tag}`);
  }
  if (paths.length) {
    const hints = [heroHint(next), ...paths.map(path =>
      '<link rel="preload" data-site-bootstrap as="script" href="' + path + '" fetchpriority="low">'),
      ...dependencyHints(next)];
    next = next.replace(/<meta\s+name="viewport"[^>]*>/, viewport => [viewport, ...hints.filter(Boolean)].join("\n  "));
  }
  return next;
}

// Structured data remains in the document, but must not make a streamed
// response deliver several KB of invisible JSON before the visible heading.
export function deferStructuredData(html) {
  if (!html.includes("</main>")) return html;
  const schemas = [];
  const next = html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head => head.replace(
    /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
    schema => { schemas.push(schema); return ""; }
  ));
  return schemas.length ? next.replace("</main>", `</main>\n  ${schemas.join("\n  ")}`) : html;
}
