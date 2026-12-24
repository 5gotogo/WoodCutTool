import { writeChanged } from "./build-fast-assets.mjs";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { transform } from "lightningcss";
import { performanceProfile } from "./site-performance-profile.mjs";

const root = resolve(import.meta.dirname, "..");
const ignoredDirs = new Set([".git", ".github", ".agents", ".codex", "node_modules", "dist", "assets"]);

function collectHtmlFiles(directory = root, prefix = "") {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ignoredDirs.has(entry.name)) continue;
    const absolute = join(directory, entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...collectHtmlFiles(absolute, relative));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(relative);
  }
  return files.sort();
}

// One inventory per build process. Build and inline phases share the same
// compiled result; no subsequent phase should re-scan generated inline CSS.
const groups = new Map(), compiled = new Map();
function pagesFor(stylesheet) {
  if (!groups.size) for (const file of collectHtmlFiles()) {
    const html = readFileSync(join(root, file), "utf8");
    const key = performanceProfile(file, html).stylesheet;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(file);
  }
  return groups.get(stylesheet) || [];
}

function compile(stylesheet) {
  if (!compiled.has(stylesheet)) compiled.set(stylesheet, compileGroup(stylesheet));
  return compiled.get(stylesheet);
}

function compileGroup(stylesheet) {
  const pages = pagesFor(stylesheet);
  // Generated inline styles must not retain obsolete class names on rebuild.
  const html = pages.map((file) => readFileSync(join(root, file), "utf8")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    // A bundle name such as workflow-shell.css is not an HTML class. Exclude
    // links too so CSS selection is identical before and after inlining.
    .replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, ""));
  const runtimePaths = new Set(["assets/site-chrome.js", "assets/conversion.js"]);
  // Retain all legacy dynamically rendered result selectors during splitting.
  if (stylesheet === "/assets/interactive.css") runtimePaths.add("assets/app.js");
  // Scanned script tags cover the project's controls and the hashed cut list
  // bundle (including its result CTA). The language engine loads via import().
  if (stylesheet === "/assets/projects.css" || stylesheet === "/assets/cut-list.css") {
    runtimePaths.add("src/runtime/language.js");
  }
  for (const source of html) {
    for (const match of source.matchAll(/<script\b[^>]*\bsrc=["']\/(assets\/[^"'?]+\.js)(?:\?[^"']*)?["']/g)) {
      runtimePaths.add(match[1]);
    }
  }
  // Atlas prose and diagram labels contain words such as "lead" that
  // are also unrelated utility classes. Only scan markup for these pages.
  const markup = html.map((source, i) => pages[i].startsWith("furniture-anatomy/")
    ? source.replace(/>[^<]+</g, "><")
    : source);
  const sources = [...markup, ...[...runtimePaths].map((file) => readFileSync(join(root, file), "utf8"))];
  const usedTokens = new Set(sources.join("\n").match(/[a-zA-Z_][\w-]*/g));
  const sourceCss = readFileSync(join(root, "assets/styles.css"));
  const classes = new Set();
  transform({
    filename: "styles.css",
    code: sourceCss,
    visitor: {
      Selector(selector) {
        for (const component of selector) if (component.type === "class") classes.add(component.name);
      },
    },
  });
  const { code } = transform({
    filename: "styles.css",
    code: sourceCss,
    minify: true,
    unusedSymbols: [...classes].filter((name) => !usedTokens.has(name)),
  });
  return {
    css: `/* Generated from styles.css by scripts/build-site-styles.mjs. */\n${code}\n`,
    pages,
  };
}

export function compileContentStyles() {
  return compile("/assets/content.css");
}

export function compileProjectStyles() { return compile("/assets/projects.css"); }
export function compileCutListStyles() { return compile("/assets/cut-list.css"); }
export function compileLearnStyles() { return compile("/assets/learn.css"); }
export function compileHomeStyles() { return compile("/assets/home.css"); }

export function compileInteractiveStyles() {
  return compile("/assets/interactive.css");
}

export function compileWoodStyles() {
  return compile("/assets/wood.css");
}

export function compileWoodSpeciesStyles() { return compile("/assets/wood-species.css"); }

export function compileWoodDatabaseStyles() { return compile("/assets/wood-database.css"); }

export function compilePlanningStyles() { return compile("/assets/planning.css"); }
export function compileTemplateStyles() { return compile("/assets/templates.css"); }
export function compileConstructionStyles() { return compile("/assets/construction.css"); }
export function compilePlywoodStyles() { return compile("/assets/plywood.css"); }
export function compileChecklistStyles() { return compile("/assets/checklists.css"); }
export function compileLegalStyles() { return compile("/assets/legal.css"); }
export function compileGlossaryStyles() { return compile("/assets/glossary.css"); }
export function compileWorkflowStyles() { return compile("/assets/workflow-shell.css"); }

export function inlineScreenshotRouteStyles() {
  for (const [marker, result] of [
    ["home", compileHomeStyles()],
    ["construction", compileConstructionStyles()],
    ["learn", compileLearnStyles()],
    ["glossary", compileGlossaryStyles()],
    ["workflow", compileWorkflowStyles()],
    ["legal", compileLegalStyles()],
    ["wood-database", compileWoodDatabaseStyles()],
    ["plywood", compilePlywoodStyles()],
    ["checklists", compileChecklistStyles()],
    ["content", compileContentStyles()],
    ["projects", compileProjectStyles()],
    ["cut-list", compileCutListStyles()],
    ["interactive", compileInteractiveStyles()],
    ["planning", compilePlanningStyles()],
    ["templates", compileTemplateStyles()],
  ]) {
    for (const file of result.pages) {
      const path = join(root, file);
      const html = readFileSync(path, "utf8");
      // Keep the complete custom stylesheet after the shared shell, just as in
      // the original link order. These small text/SVG-led pages need no CSS RTT.
      const custom = marker === "workflow" ? file.split("/")[0] : marker === "plywood" ? "plywood-workflow"
        : marker === "construction" && /^(?:cabinet-cut-list-calculator|cabinet-door-calculator|drawer-box-calculator)\//.test(file) ? "component-builder" : null;
      const css = result.css + (custom ? readFileSync(join(root, "assets", `${custom}.css`), "utf8") : "");
      const markup = `<style data-${marker}-styles>${css}</style>`;
      const stylesheet = marker === "workflow" ? "workflow-shell" : marker;
      // Existing generated pages may still contain the former shared bundle.
      const markers = marker === "projects" ? "(?:projects|content)" : marker === "cut-list" ? "(?:cut-list|interactive)" : marker;
      let next = html.replace(new RegExp(`<style data-${markers}-styles>[\\s\\S]*?<\\/style>|<link rel="stylesheet" href="/assets/${stylesheet}\\.css">`, "g"), () => markup);
      if (custom) next = next.replace(new RegExp(`[ \\t]*<link rel="stylesheet" href="/assets/${custom}\\.css">\\r?\\n?`), "");
      if (marker === "home") next = next.replace(/\s*<style>\s*:root\{[\s\S]*?<\/style>/g, "");
      next = next.replace(/^[ \t]+$/gm, "");
      if (next !== html) writeFileSync(path, next);
    }
    console.log(`Inlined ${marker} styles for ${result.pages.length} pages; shared CSS ${Buffer.byteLength(result.css)} bytes.`);
  }
}

export function inlineWoodStyles() {
  // These text-led pages fit in a small complete bundle, including all menu
  // and responsive states. Inlining avoids a blocking stylesheet round trip.
  for (const { css, pages } of [compileWoodStyles(), compileWoodSpeciesStyles()]) {
    const markup = `<style data-wood-styles>${css}</style>`;
    for (const file of pages) {
      const path = join(root, file);
      const html = readFileSync(path, "utf8");
      const next = html.replace(/<style data-wood-styles>[\s\S]*?<\/style>|<link rel="stylesheet" href="\/assets\/wood(?:-species)?\.css">/g, () => markup);
      if (next !== html) writeFileSync(path, next);
    }
    console.log(`Inlined Wood styles for ${pages.length} pages: ${Buffer.byteLength(css)} bytes.`);
  }
}

export function buildSiteStyles() {
  for (const [name, result] of [
    ["content.css", compileContentStyles()],
    ["projects.css", compileProjectStyles()],
    ["cut-list.css", compileCutListStyles()],
    ["learn.css", compileLearnStyles()],
    ["home.css", compileHomeStyles()],
    ["interactive.css", compileInteractiveStyles()],
    ["wood.css", compileWoodStyles()],
    ["wood-species.css", compileWoodSpeciesStyles()],
    ["wood-database.css", compileWoodDatabaseStyles()],
    ["planning.css", compilePlanningStyles()],
    ["templates.css", compileTemplateStyles()],
    ["construction.css", compileConstructionStyles()],
    ["plywood.css", compilePlywoodStyles()],
    ["checklists.css", compileChecklistStyles()],
    ["legal.css", compileLegalStyles()],
    ["glossary.css", compileGlossaryStyles()],
    ["workflow-shell.css", compileWorkflowStyles()],
  ]) {
    writeChanged("assets/" + name, result.css);
    console.log(`Built ${name} for ${result.pages.length} pages: ${Buffer.byteLength(result.css)} bytes.`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) buildSiteStyles();
