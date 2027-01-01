import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirs = new Set([".git", ".github", ".agents", ".codex", "node_modules", "dist", "assets"]);
const siteHost = "woodcuttool.com";
const blogTitleMaxLength = 60;
const danglingBlogTitleWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "been", "before", "being", "but",
  "by", "can", "could", "did", "do", "does", "for", "from", "how", "in", "into",
  "is", "may", "might", "nor", "not", "of", "on", "or", "our", "over", "per",
  "should", "that", "the", "their", "these", "this", "those", "to", "versus",
  "via", "vs", "was", "were", "what", "when", "which", "while", "why", "will",
  "with", "without", "would", "your"
]);
const canonicalAliases = new Map([
  ["apps/cutlist-plywood-optimizer/index.html", "/apps/cutlist/"],
  ["apps/quiltfit-quilt-design-planner/index.html", "/apps/quiltfit/"],
  ["apps/stringer-stair-layout/index.html", "/apps/stringer/"]
]);

function collectHtmlFiles(dir = root, prefix = "") {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ignoredDirs.has(entry.name)) continue;
    const absolute = join(dir, entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(absolute, relative));
    } else if (entry.isFile() && entry.name === "index.html") {
      files.push(relative);
    }
  }
  return files.sort();
}

function routeFromFile(file) {
  return file === "index.html" ? "/" : `/${dirname(file)}/`;
}

function firstMatch(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

function decodeTitleText(value) {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#(?:39|x27);/gi, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function titleCore(value) {
  return value.replace(/\s+\|\s+WoodCutTool$/i, "").trim();
}

function lastTitleWord(value) {
  return titleCore(value)
    .toLowerCase()
    .match(/[a-z0-9]+(?:['’][a-z0-9]+)?(?=[^a-z0-9]*$)/i)?.[0] ?? "";
}

function hasLegitimateFunctionalEnding(value) {
  const core = titleCore(value);
  return /[?!]$/.test(core) || /\b(?:is|are|was|were)\s+for$/i.test(core);
}

function getAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])(.*?)\\1`, "i"));
  return match?.[2]?.trim() ?? "";
}

function* duplicateJsonKeys(json) {
  // JSON.parse has already checked the syntax, but it keeps only the last
  // value of a repeated key. Scan the source with a separate key set per object.
  const objectKeys = [];
  const tokens = /("(?:[^"\\]|\\.)*")\s*(:)?|([{}])/g;
  for (const [, string, colon, brace] of json.matchAll(tokens)) {
    if (brace === "{") {
      objectKeys.push(new Set());
    } else if (brace === "}") {
      objectKeys.pop();
    } else if (colon) {
      const key = JSON.parse(string);
      const keys = objectKeys.at(-1);
      if (keys.has(key)) yield key;
      keys.add(key);
    }
  }
}

function normalizedCopy(html) {
  return decodeTitleText(html.replace(/<[^>]*>/g, " "))
    .replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").replace(/ +([.,?!])/g, "$1").trim();
}

// Only HTML in the rendered document can serve as a static link target.
// Ignore examples in scripts, templates and commented-out markup.
const targetsByRoute = new Map();
const fragmentLinks = [];
function auditMarkup(html, file, issues) {
  const markup = html.replace(/<!--[\s\S]*?-->|<(head|script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  const ids = new Set();
  for (const [, id] of markup.matchAll(/\sid=["']([^"']+)["']/g)) {
    if (ids.has(id)) issues.push(["duplicate element id", file, id]);
    ids.add(id);
  }
  const path = routeFromFile(file);
  targetsByRoute.set(path, ids);
  const main = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  for (const [tag] of main.matchAll(/<a\b[^>]*>/gi)) {
    const href = getAttribute(tag, "href");
    if (!href.includes("#")) continue;
    try {
      const url = new URL(href, `https://${siteHost}${path}`);
      if (url.hostname === siteHost && url.hash) fragmentLinks.push([file, url.pathname, decodeURIComponent(url.hash.slice(1))]);
    } catch {
      issues.push(["invalid fragment link", file, href]);
    }
  }
  return { ids, visible: normalizedCopy(markup) };
}

function auditJsonLd(html, file, issues, { ids, visible }) {
  const seen = new Set();
  const canonical = (_, value) => value && typeof value === "object" && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b))) : value;
  let count = 0;
  for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (getAttribute(script[1], "type").toLowerCase() !== "application/ld+json") continue;
    count++;
    const json = script[2];
    const location = `${file} (JSON-LD block ${count})`;
    try {
      const parsed = JSON.parse(json);
      const nodes = Array.isArray(parsed) ? parsed : parsed?.["@graph"] || [parsed];
      for (const node of nodes) {
        if (node?.["@type"] === "FAQPage") {
          if (!Array.isArray(node.mainEntity) || !node.mainEntity.length) issues.push(["empty FAQ", location]);
          for (const q of node.mainEntity || []) {
            const fields = [q.name, q.acceptedAnswer?.text];
            if (fields.some(value => !value?.trim() || !visible.includes(normalizedCopy(value)))) {
              issues.push(["FAQ differs from visible copy", location, q.name]);
            }
          }
        }
        if (node?.["@type"] === "HowTo") {
          for (const step of node.step || []) {
            if (!step.url) continue;
            const url = new URL(step.url, `https://${siteHost}${routeFromFile(file)}`);
            if (url.hostname !== siteHost || url.pathname !== routeFromFile(file) || !url.hash) continue;
            if (!ids.has(decodeURIComponent(url.hash.slice(1)))) issues.push(["missing step anchor", location, url.hash]);
            if (step.text && !visible.includes(normalizedCopy(step.text))) {
              issues.push(["step differs from visible copy", location, step.name]);
            }
          }
        }
        const key = JSON.stringify(node, canonical);
        if (seen.has(key)) issues.push(["duplicate jsonld object", location, node?.["@type"]]);
        seen.add(key);
      }
    } catch (error) {
      issues.push(["invalid jsonld", location, error.message]);
      continue;
    }
    for (const key of duplicateJsonKeys(json)) {
      issues.push(["duplicate jsonld key", location, JSON.stringify(key)]);
    }
  }
  return count;
}

function metaContent(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const target = name.toLowerCase();
  for (const tag of tags) {
    if (getAttribute(tag, "name").toLowerCase() === target) {
      return getAttribute(tag, "content");
    }
  }
  return "";
}

function metaNameCount(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const target = name.toLowerCase();
  return tags.filter((tag) => getAttribute(tag, "name").toLowerCase() === target).length;
}

function metaPropertyCount(html, property) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const target = property.toLowerCase();
  return tags.filter((tag) => getAttribute(tag, "property").toLowerCase() === target).length;
}

function linkHref(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const target = rel.toLowerCase();
  for (const tag of tags) {
    if (getAttribute(tag, "rel").toLowerCase() === target) {
      return getAttribute(tag, "href");
    }
  }
  return "";
}

function linkRelCount(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const target = rel.toLowerCase();
  return tags.filter((tag) => getAttribute(tag, "rel").toLowerCase() === target).length;
}

function h1Texts(html) {
  return [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
  );
}

function hasNoindex(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  return metaTags.some((tag) => {
    const name = /\bname=["']robots["']/i.test(tag);
    const content = tag.match(/\bcontent=["']([^"']+)["']/i)?.[1] ?? "";
    return name && content.toLowerCase().split(",").map((part) => part.trim()).includes("noindex");
  });
}

const files = collectHtmlFiles();
const issues = [];
const titles = new Map();
const descriptions = new Map();
const canonicalsByFile = new Map();

for (const file of files) {
  const html = readFileSync(join(root, file), "utf8");
  const markup = auditMarkup(html, file, issues);
  const jsonLdCount = auditJsonLd(html, file, issues, markup);
  if (hasNoindex(html)) continue;

  const title = firstMatch(html, /<title>([^<]*)<\/title>/i);
  const description = metaContent(html, "description");
  // Check reader-facing text and page descriptions, leaving schema and editorial metadata intact.
  const internal = (markup.visible + " " + description).match(/\b(?:target keywords|research-style SEO|SEO landing page|search intent|cluster maintenance rule|before adding another URL|why this title uses|SEO guide|for SEO|keyword variants|answer-first search results|high-intent (?:query|searches)|canonical component page|canonical tool|thin pages|subscription funnel)\b/i);
  if (internal) issues.push(["editorial instructions in public copy", file, internal[0]]);
  const canonical = linkHref(html, "canonical");
  const h1s = h1Texts(html);
  const titleCount = (html.match(/<title>/gi) ?? []).length;
  const descriptionCount = metaNameCount(html, "description");
  const canonicalCount = linkRelCount(html, "canonical");
  const ogTitleCount = metaPropertyCount(html, "og:title");
  const twitterCardCount = metaNameCount(html, "twitter:card");

  if (titleCount !== 1) issues.push(["title count", file, titleCount]);
  if (!title) {
    issues.push(["missing title", file]);
  } else {
    if (title.length < 20) issues.push(["short title", file, title.length, title]);
    if (title.length > 70) issues.push(["long title", file, title.length, title]);
    if (file.startsWith("blog/")) {
      const decodedTitle = decodeTitleText(title);
      if (decodedTitle.length > blogTitleMaxLength) {
        issues.push(["blog title too long", file, decodedTitle.length, decodedTitle]);
      }
      const finalWord = lastTitleWord(decodedTitle);
      if (danglingBlogTitleWords.has(finalWord) && !hasLegitimateFunctionalEnding(decodedTitle)) {
        issues.push(["blog title dangling word", file, finalWord, decodedTitle]);
      }
    }
    titles.set(title, [...(titles.get(title) ?? []), file]);
  }

  if (!description) {
    issues.push(["missing description", file]);
  } else {
    if (descriptionCount !== 1) issues.push(["description count", file, descriptionCount]);
    if (description.length < 50) issues.push(["short description", file, description.length, description]);
    if (description.length > 170) issues.push(["long description", file, description.length, description]);
    descriptions.set(description, [...(descriptions.get(description) ?? []), file]);
  }

  if (!canonical) {
    issues.push(["missing canonical", file]);
  } else {
    if (canonicalCount !== 1) issues.push(["canonical count", file, canonicalCount]);
    try {
      const url = new URL(canonical);
      const canonicalPath = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
      canonicalsByFile.set(file, canonicalPath);
      if (url.hostname !== siteHost) issues.push(["noncanonical host", file, canonical]);
      if (canonicalPath !== routeFromFile(file) && canonicalAliases.get(file) !== canonicalPath) {
        issues.push(["canonical route mismatch", file, canonical, routeFromFile(file)]);
      }
    } catch {
      issues.push(["bad canonical", file, canonical]);
    }
  }

  if (h1s.length !== 1) issues.push(["h1 count", file, h1s.length]);
  if (ogTitleCount === 0) issues.push(["missing og:title", file]);
  if (ogTitleCount > 1) issues.push(["og:title count", file, ogTitleCount]);
  if (twitterCardCount === 0) issues.push(["missing twitter card", file]);
  if (twitterCardCount > 1) issues.push(["twitter card count", file, twitterCardCount]);
  if (jsonLdCount === 0) issues.push(["missing jsonld", file]);

  const articleSchema = /"@type"\s*:\s*"(?:Article|BlogPosting)"/i.test(html);
  if (articleSchema && !/href=["']\/about\/["']/i.test(html)) {
    issues.push(["missing visible author link", file]);
  }

  const datasetSchema = /"@type"\s*:\s*"Dataset"/i.test(html);
  if (datasetSchema) {
    if (!/"@type"\s*:\s*"DataDownload"/i.test(html)) issues.push(["dataset missing download schema", file]);
    if (!/"license"\s*:\s*"https:\/\/creativecommons\.org\/licenses\//i.test(html)) issues.push(["dataset missing license", file]);
    if (!/href=["'][^"']+\.csv["']/i.test(html)) issues.push(["dataset missing visible csv link", file]);
  }
}

for (const [source, path, id] of fragmentLinks) {
  const ids = targetsByRoute.get(path);
  if (ids && !ids.has(id)) issues.push(["missing internal anchor", source, path + "#" + id]);
}

for (const [title, titleFiles] of titles) {
  const canonicalGroups = new Set(titleFiles.map((file) => canonicalsByFile.get(file) ?? routeFromFile(file)));
  if (titleFiles.length > 1 && canonicalGroups.size > 1) {
    issues.push(["duplicate title", titleFiles.join(", "), titleFiles.length, title]);
  }
}

for (const [description, descriptionFiles] of descriptions) {
  const canonicalGroups = new Set(descriptionFiles.map((file) => canonicalsByFile.get(file) ?? routeFromFile(file)));
  if (descriptionFiles.length > 1 && canonicalGroups.size > 1) {
    issues.push(["duplicate description", descriptionFiles.slice(0, 8).join(", "), descriptionFiles.length, description]);
  }
}

const counts = {};
for (const [kind] of issues) counts[kind] = (counts[kind] ?? 0) + 1;

console.log(`Audited ${files.length} HTML files.`);
console.log(JSON.stringify(counts, null, 2));

if (issues.length) {
  console.log("\nTop issues:");
  for (const issue of issues.slice(0, 120)) {
    console.log(`- ${issue.join(" | ")}`);
  }
  process.exitCode = 1;
}
