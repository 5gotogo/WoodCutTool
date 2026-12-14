import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function buildBlogTranslationShards(root, articles, translations, escapeHtml) {
  const outputDirectory = join(root, "assets", "blog-translations");
  rmSync(outputDirectory, { recursive: true, force: true });
  mkdirSync(outputDirectory, { recursive: true });

  // Index a short substring of each candidate once. A hit still needs an
  // exact match, including escaped HTML. Preserve dictionary insertion order.
  const span = 10;
  const index = new Map();
  const short = [];
  const dictionaries = Object.entries(translations).map(([lang, dictionary]) => {
    const entries = Object.entries(dictionary);
    for (const [source] of entries) {
      for (const text of new Set([source, escapeHtml(source)])) {
        if (text.length < span) { short.push({source, text}); continue; }
        const start = Math.floor((text.length - span) / 2);
        const key = text.slice(start, start + span);
        if (!index.has(key)) index.set(key, []);
        index.get(key).push({source, text, start});
      }
    }
    return [lang, entries];
  });

  for (const route of ["index", ...articles.map((article) => article.slug)]) {
    const html = readFileSync(join(root, "blog", ...(route === "index" ? ["index.html"] : [route, "index.html"])), "utf8");
    const matched = new Set();
    for (const {source, text} of short) if (html.includes(text)) matched.add(source);
    for (let i = 0; i <= html.length - span; i++) {
      const candidates = index.get(html.slice(i, i + span));
      if (!candidates) continue;
      for (const {source, text, start} of candidates) {
        if (i >= start && html.startsWith(text, i - start)) matched.add(source);
      }
    }
    const shard = {};
    for (const [lang, entries] of dictionaries) {
      shard[lang] = Object.fromEntries(entries.filter(([source]) => matched.has(source)));
    }
    writeFileSync(join(outputDirectory, `${route}.json`), `${JSON.stringify(shard)}\n`);
  }
}
