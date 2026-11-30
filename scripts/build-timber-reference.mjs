import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { articles, chapters, sources } from "../data/timber-industry-articles.mjs";
import { categories } from "../data/timber-dictionary.mjs";
import { SITE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";

const root = resolve(import.meta.dirname, "..");
const industry = "/timber-industry/";
const dictionary = "/timber-dictionary/";
const industryName = "Timber Industry Guide";
const dictionaryName = "Timber Industry Dictionary";
const date = "2026-11-30";
const photo = "/assets/images/woodworking/wood-05-material-selection";
const termEntries = categories.flatMap(({ entries }) => entries);
const terms = new Map(termEntries.map(([id, name, aliases]) => [id, { name, aliases }]));
const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const articleRoute = (slug) => industry + slug + "/";
const termRoute = (id) => dictionary + "#" + id;

function escape(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function link(href, label) {
  return `<a href="${escape(href)}">${escape(label)}</a>`;
}

function sourceList(keys) {
  return `<ul>${keys.map((key) => {
    const [label, url] = sources[key];
    return `<li>${link(url, label)}</li>`;
  }).join("")}</ul>`;
}

function termLinks(ids) {
  return `<ul class="timber-chips">${ids.map((id) => `<li>${link(termRoute(id), terms.get(id).name)}</li>`).join("")}</ul>`;
}

const referenceLinks = new Map(termEntries.map(([id]) => [id, []]));
for (const article of articles) {
  for (const id of article.terms) referenceLinks.get(id).push(article);
}

async function page({ route, title, description, content, parent, schema, mode, lookup = false }) {
  const url = SITE + route;
  const name = title + " | WoodCutTool";
  const crumb = [["Home", "/"], ...(parent ? [parent] : []), [title, route]];
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(name)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
  ${ogTags({ title: name, description, canonical: url, type: parent ? "article" : "website" })}
  <link rel="icon" href="/favicon.ico">
  <meta name="theme-color" content="#25382f">
  <link rel="stylesheet" href="/assets/content.css">
  <link rel="stylesheet" href="/assets/timber-reference.css">
  ${lookup ? '<script defer src="/assets/timber-dictionary.js"></script>' : ""}
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", url, ...schema }).replaceAll("<", "\\u003c")}</script>
  ${breadcrumbJsonLd(crumb)}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="timber-page timber-${mode}">
    <nav class="timber-crumb" aria-label="Breadcrumb">
      ${crumb.slice(0, -1).map(([label, href]) => link(href, label)).join('<span aria-hidden="true">/</span>')}
      <span aria-hidden="true">/</span><span aria-current="page">${escape(title)}</span>
    </nav>
    ${content}
  </main>
  <div data-site-footer></div>
</body>
</html>
`;
  const directory = resolve(root, "." + route);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "index.html"), html.replace(/[ \t]+$/gm, ""));
}

function articleCard(article) {
  return `<a class="timber-card" href="${articleRoute(article.slug)}">
              <h3>${escape(article.title)}</h3>
              <p>${escape(article.summary)}</p>
            </a>`;
}

const industryDescription = "Explore how wood becomes lumber, panels and engineered timber. Twelve practical guides cover sawmills, moisture, grades, purchasing and reuse.";
const industryContent = `<header class="timber-hero timber-hero-photo">
      <div class="timber-hero-copy">
        <h1>${industryName}</h1>
        <p>Follow wood from the log yard to the products you buy. See how mills shape it, how moisture and grading affect the boards, and what a supplier’s label tells you.</p>
        <div class="timber-actions">
          <a class="timber-button" href="#forest-and-mill">Start with the sawmill</a>
          <a class="timber-button timber-button-light" href="${dictionary}">Look up a term</a>
        </div>
      </div>
      <img src="${photo}-480.webp" srcset="${photo}-480.webp 480w, ${photo}.webp 960w" sizes="(max-width: 720px) 94vw, (max-width: 1200px) 42vw, 500px" width="960" height="720" alt="Solid wood samples and layered plywood beside a caliper" fetchpriority="high">
    </header>
    <nav class="timber-rail" aria-label="Industry topics">
      ${chapters.map((chapter) => link("#" + chapter.id, chapter.title)).join("\n      ")}
    </nav>
    ${chapters.map((chapter) => `<section id="${chapter.id}" class="timber-chapter" aria-labelledby="${chapter.id}-title">
      <div class="timber-chapter-intro">
        <h2 id="${chapter.id}-title">${escape(chapter.title)}</h2>
        <p>${escape(chapter.summary)}</p>
      </div>
      <div class="timber-card-group">
        ${articles.filter((article) => article.chapter === chapter.id).map(articleCard).join("\n        ")}
      </div>
    </section>`).join("\n    ")}
    <aside class="timber-lookup-callout" aria-labelledby="guide-dictionary">
      <div><h2 id="guide-dictionary">${dictionaryName}</h2><p>Look up a grade stamp, mill term or material abbreviation and see how it is used.</p></div>
      <a class="timber-button" href="${dictionary}">Search ${terms.size} terms</a>
    </aside>`;

function articleContent(article) {
  const chapter = chapters.find(({ id }) => id === article.chapter);
  const withinChapter = articles.filter(({ chapter }) => chapter === article.chapter);
  const related = withinChapter.filter(({ slug }) => slug !== article.slug);
  const [exampleTitle, example] = article.example;
  return `<header class="timber-article-header">
      <a class="timber-topic" href="${industry}#${chapter.id}">${escape(chapter.title)}</a>
      <h1>${escape(article.title)}</h1>
      <p>${escape(article.summary)}</p>
      <p class="timber-byline">By <a href="/about/">WoodCutTool editorial team</a></p>
    </header>
    <div class="timber-article-grid">
      <article class="timber-prose">
        ${article.sections.map(([heading, body], index) => `<section id="section-${index + 1}"><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join("\n        ")}
        <section class="timber-example" id="example"><h2>${escape(exampleTitle)}</h2><p>${escape(example)}</p></section>
        <section id="sources" class="timber-sources"><h2>Sources</h2>${sourceList(article.refs)}</section>
      </article>
      <aside class="timber-article-aside" aria-label="Article references">
        <nav aria-label="In this guide">
          <h2>In this guide</h2>
          <ul>
            ${article.sections.map(([label], index) => `<li>${link("#section-" + (index + 1), label)}</li>`).join("\n            ")}
            <li>${link("#example", exampleTitle)}</li>
            <li>${link("#sources", "Sources")}</li>
          </ul>
        </nav>
        <div><h2>Dictionary entries</h2>${termLinks(article.terms)}</div>
        <div><h2>Try it on a project</h2>${link(...article.tool)}</div>
      </aside>
    </div>
    <section class="timber-next" aria-labelledby="related-guides">
      <h2 id="related-guides">More in ${escape(chapter.title.toLowerCase())}</h2>
      <div class="timber-card-group">${related.map(articleCard).join("")}</div>
    </section>`;
}

const dictionaryDescription = `Look up ${terms.size} timber trade terms. Search by definition, abbreviation or alias, or browse topics from sawmills to grades, panels and sourcing.`;
const dictionaryContent = `<header class="timber-dictionary-header">
      <div>
        <h1>${dictionaryName}</h1>
        <p>Read a mill report, grade stamp or supplier quote with ${terms.size} definitions and examples from the timber trade.</p>
      </div>
      <a class="timber-topic" href="${industry}">Browse the Timber Industry Guide</a>
    </header>
    <form class="timber-search" data-timber-search hidden action="${dictionary}" role="search" aria-label="Search the timber dictionary">
      <div class="timber-search-fields">
        <div><label for="timber-query">Search terms</label><input type="search" name="q" id="timber-query" placeholder="Try MC, 4/4, or ground contact" autocomplete="off" maxlength="100"></div>
        <div><label for="timber-category">Category</label><select name="category" id="timber-category">
          <option value="">All categories</option>
          ${categories.map(({ id, title }) => `<option value="${id}">${escape(title)}</option>`).join("\n          ")}
        </select></div>
        <button type="reset" class="timber-reset">Clear filters</button>
      </div>
      <div class="timber-alphabet" role="group" aria-label="Filter by first character">
        <button type="button" data-letter="" aria-pressed="true">All</button>
        ${["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) =>
          `<button type="button" data-letter="${letter}" aria-pressed="false"${letter === "#" ? ' aria-label="Numbers"' : ""}>${letter}</button>`).join("\n        ")}
      </div>
      <p class="timber-status" role="status" aria-live="polite"></p>
    </form>
    <nav class="timber-rail" aria-label="Jump to term category" data-timber-topics>
      ${categories.map(({ id, title }) => link("#" + id, title)).join("\n      ")}
    </nav>
    <section data-timber-empty class="timber-empty" hidden aria-labelledby="timber-no-matches">
      <h2 id="timber-no-matches">No matching terms</h2>
      <p>Try a shorter word, an abbreviation or another category.</p>
    </section>
    <div id="timber-terms" class="timber-category-list">
      ${categories.map(({ id, title, refs, entries, reading }) => `<section class="timber-category" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title">${escape(title)}</h2>
        <div class="timber-entries">
          ${[...entries].sort((a, b) => collator.compare(a[1], b[1])).map(([slug, term, aliases, definition, example]) => {
            const readingList = referenceLinks.get(slug);
            const furtherReading = readingList.length ? readingList.slice(0, 2) : [articleBySlug.get(reading)];
            return `<article class="timber-entry" id="${slug}" data-term>
            <h3><a href="#${slug}" aria-label="${escape(term)} permalink">${escape(term)}</a></h3>
            ${aliases ? `<p class="timber-alias">${escape(aliases)}</p>` : ""}
            <p>${escape(definition)}</p>
            <p class="timber-use"><strong>In use</strong> ${escape(example)}</p>
            <ul class="timber-term-reading" aria-label="Related guides">${furtherReading.map((item) => `<li>${link(articleRoute(item.slug), item.title)}</li>`).join("")}</ul>
          </article>`;
          }).join("\n          ")}
        </div>
        <details class="timber-sources"><summary>Sources for ${escape(title.toLowerCase())}</summary>${sourceList(refs)}</details>
      </section>`).join("\n      ")}
    </div>
    <p class="timber-dictionary-note">For workshop tools, joinery and cut-list vocabulary, browse the <a href="/glossary/">Woodworking Glossary</a>.</p>`;

await page({
  route: industry, title: industryName, description: industryDescription, content: industryContent, mode: "hub",
  schema: {
    "@type": "CollectionPage", name: industryName, description: industryDescription,
    hasPart: articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + articleRoute(slug) })),
  },
});
await page({
  route: dictionary, title: dictionaryName, description: dictionaryDescription,
  content: dictionaryContent, mode: "dictionary", lookup: true,
  schema: {
    "@type": "DefinedTermSet", name: dictionaryName, description: dictionaryDescription,
    hasDefinedTerm: termEntries.map(([slug, name, aliases, description]) => ({
      "@type": "DefinedTerm", name, description, url: SITE + termRoute(slug),
      ...(aliases ? { alternateName: aliases.split(" · ") } : {}),
    })),
  },
});
for (const article of articles) {
  await page({
    route: articleRoute(article.slug), title: article.title, description: article.summary,
    content: articleContent(article), mode: "guide", parent: [industryName, industry],
    schema: {
      "@type": "Article", headline: article.title, description: article.summary, datePublished: date, dateModified: date,
      author: { "@type": "Organization", name: "WoodCutTool editorial team", url: SITE + "/about/" },
      citation: article.refs.map((key) => sources[key][1]),
    },
  });
}
console.log(`Built ${articles.length} timber industry guides and a dictionary of ${terms.size} terms.`);
