import { writeChanged } from "./build-fast-assets.mjs";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { transform } from "lightningcss";

const root = resolve(import.meta.dirname, "..");

function htmlFilesUnder(directory) {
  return readdirSync(join(root, directory), { recursive: true })
    .filter((file) => file.endsWith(".html"))
    .sort()
    .map((file) => join(directory, file));
}

export function editorialHtmlFiles() {
  return [...htmlFilesUnder("blog"), ...htmlFilesUnder("compare")];
}

export function blogArticleHtmlFiles() {
  return htmlFilesUnder("blog").filter((file) => file !== "blog/index.html" && file !== "blog/archive/index.html");
}

export function compareHtmlFiles() { return htmlFilesUnder("compare"); }

// Blog and Compare pages share the authored styles.css source, but they do not
// need calculator, App-directory, or project-workflow CSS on the critical path.
// Keep runtime tokens so translated and interactive Blog-index states remain.
function compilePages(pages, outputName) {
  // Generated inline CSS must not keep its own obsolete selectors alive.
  const html = pages.map((file) => readFileSync(join(root, file), "utf8")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/gi, ""));
  const runtimePaths = new Set([
    "assets/site-chrome.js",
    "assets/content-page.js",
    "assets/conversion.js",
  ]);
  if (outputName !== "compare.css") runtimePaths.add("assets/blog-index.js");
  for (const source of html) {
    for (const match of source.matchAll(/<script\b[^>]*\bsrc=["']\/(assets\/[^"'?]+\.js)(?:\?[^"']*)?["']/g)) {
      runtimePaths.add(match[1]);
    }
  }

  const sources = [...html, ...[...runtimePaths].map((file) => readFileSync(join(root, file), "utf8"))];
  const usedTokens = new Set(sources.join("\n").match(/[a-zA-Z_][\w-]*/g));
  const css = readFileSync(join(root, "assets/styles.css"));
  const classes = new Set();
  transform({
    filename: "styles.css",
    code: css,
    visitor: {
      Selector(selector) {
        for (const component of selector) {
          if (component.type === "class") classes.add(component.name);
        }
      },
    },
  });
  const { code } = transform({
    filename: "styles.css",
    code: css,
    minify: true,
    unusedSymbols: [...classes].filter((name) => !usedTokens.has(name)),
  });
  return { css: `/* Generated ${outputName} from styles.css by scripts/build-editorial-styles.mjs. */\n${code}\n`, pages };
}

export function compileEditorialStyles() {
  return compilePages(editorialHtmlFiles(), "editorial.css");
}

export function compileBlogArticleStyles() {
  return compilePages(blogArticleHtmlFiles(), "blog-article.css");
}

export function compileCompareStyles() { return compilePages(compareHtmlFiles(), "compare.css"); }

export function inlineCompareStyles(styles) {
  const { css, pages } = styles?.get("compare.css") ?? compileCompareStyles();
  const markup = `<style data-compare-styles>${css}</style>`;
  for (const file of pages) {
    const path = join(root, file);
    const html = readFileSync(path, "utf8");
    const next = html.replace(/<style data-compare-styles>[\s\S]*?<\/style>|<link rel="stylesheet" href="\/assets\/compare\.css">/g, () => markup);
    if (next !== html) writeFileSync(path, next);
  }
  console.log(`Inlined Compare styles for ${pages.length} pages: ${Buffer.byteLength(css)} bytes.`);
}

export function inlineArticleStyles(styles) {
  for (const [marker, result] of [
    ["blog-article", styles?.get("blog-article.css") ?? compileBlogArticleStyles()],
    ["editorial", compilePages(["blog/archive/index.html"], "Blog archive inline CSS")],
  ]) {
    for (const file of result.pages) {
      const path = join(root, file);
      const html = readFileSync(path, "utf8");
      const next = html.replace(new RegExp(`<style data-${marker}-styles>[\\s\\S]*?<\\/style>|<link rel="stylesheet" href="/assets/${marker}\\.css">`, "g"),
        () => `<style data-${marker}-styles>${result.css}</style>`);
      if (next !== html) writeFileSync(path, next);
    }
    console.log(`Inlined ${marker} styles for ${result.pages.length} pages: ${Buffer.byteLength(result.css)} bytes.`);
  }
}

export function compileBlogIndexStyles() {
  return compilePages(["blog/index.html"], "Blog index inline CSS");
}

export function inlineBlogIndexStyles() {
  const path = join(root, "blog/index.html");
  const html = readFileSync(path, "utf8");
  const css = compileBlogIndexStyles().css;
  const markup = `<style data-blog-index-styles>${css}</style>`;
  const next = html.replace(/<style data-blog-index-styles>[\s\S]*?<\/style>|<link rel="stylesheet" href="\/assets\/(?:editorial|blog-index)\.css">/g, () => markup);
  if (next !== html) writeFileSync(path, next);
  console.log(`Inlined Blog index styles: ${Buffer.byteLength(css)} bytes.`);
}

export function buildEditorialStyles() {
  const styles = new Map([
    ["editorial.css", compileEditorialStyles()],
    ["blog-article.css", compileBlogArticleStyles()],
    ["compare.css", compileCompareStyles()],
  ]);
  for (const [name, result] of styles) {
    writeChanged("assets/" + name, result.css);
    console.log(`Built ${name} for ${result.pages.length} pages: ${Buffer.byteLength(result.css)} bytes.`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  buildEditorialStyles();
}
