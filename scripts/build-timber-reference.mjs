import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { articles, chapters, sources } from "../data/timber-industry-articles.mjs";
import * as mechanics from "../data/wood-mechanics-articles.mjs";
import * as durability from "../data/wood-durability-articles.mjs";
import * as anatomy from "../data/wood-anatomy-articles.mjs";
import * as drying from "../data/wood-drying-articles.mjs";
import * as panels from "../data/wood-panel-articles.mjs";
import { categories } from "../data/timber-dictionary.mjs";
import { SITE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";

const root = resolve(import.meta.dirname, "..");
const industry = "/timber-industry/";
const mechanicsRoute = "/wood-mechanics/";
const mechanicsName = "Wood Mechanics";
const durabilityRoute = "/wood-durability/";
const durabilityName = "Wood Durability";
const anatomyRoute = "/wood-anatomy/";
const anatomyName = "Wood Anatomy";
const dryingRoute = "/wood-drying/";
const dryingName = "Wood Drying";
const panelRoute = "/wood-panel-atlas/";
const panelName = "Wood Panel Atlas";
const panelStyles = "/assets/wood-panel-atlas.css";
const illustratedStyles = "/assets/wood-anatomy.css";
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

function sourceList(keys, references = sources) {
  return `<ul>${keys.map((key) => {
    const [label, url] = references[key];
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

async function page({ route, title, description, content, parent, schema, mode, script = "", styles = "", image }) {
  const url = SITE + route;
  const name = title + " | WoodCutTool";
  const crumb = [["Home", "/"], ...(parent ? [parent] : []), [title, route]];
  const extraStyles = styles ? `  <link rel="stylesheet" href="${styles}">\n` : "";
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(name)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
  ${ogTags({ title: name, description, canonical: url, type: schema["@type"] === "Article" ? "article" : "website", ...image })}
  <link rel="icon" href="/favicon.ico">
  <meta name="theme-color" content="#25382f">
  <link rel="stylesheet" href="/assets/content.css">
  <link rel="stylesheet" href="/assets/timber-reference.css">
${extraStyles}  ${script ? `<script defer src="${script}"></script>` : ""}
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

function articleCard(article, base) {
  const searchIndex = base === panelRoute ? ` data-atlas-card="${escape(article.aliases)}"` : "";
  return `<a class="timber-card" href="${base + article.slug + "/"}"${searchIndex}>
              <h3>${escape(article.title)}</h3>
              <p>${escape(article.summary)}</p>
            </a>`;
}

function chapterContent(chapters, articles, base, label) {
  return `<nav class="timber-rail" aria-label="${escape(label)}">
      ${chapters.map((chapter) => link("#" + chapter.id, chapter.title)).join("\n      ")}
    </nav>
    ${chapters.map((chapter) => `<section id="${chapter.id}" class="timber-chapter" aria-labelledby="${chapter.id}-title">
      <div class="timber-chapter-intro">
        <h2 id="${chapter.id}-title">${escape(chapter.title)}</h2>
        <p>${escape(chapter.summary)}</p>
      </div>
      <div class="timber-card-group">
        ${articles.filter((article) => article.chapter === chapter.id).map((article) => articleCard(article, base)).join("\n        ")}
      </div>
    </section>`).join("\n    ")}`;
}

const featureImageSizes = "(max-width: 720px) 94vw, (max-width: 1255px) 45vw, 560px";
const cardImageSizes = "(max-width: 520px) 94vw, (max-width: 920px) 46vw, (max-width: 1255px) 23vw, 285px";

function illustratedImage(base, name, alt, sizes, primary = false) {
  const image = "/assets/images" + base + name;
  return `<img src="${image}-960.webp" srcset="${image}-480.webp 480w, ${image}-960.webp 960w" sizes="${sizes}" width="960" height="720" alt="${escape(alt)}" ${primary ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function illustratedSocialImage(base, name) {
  return { image: SITE + "/assets/images" + base + name + "-960.webp", imageWidth: 960, imageHeight: 720 };
}

function illustratedCard(article, base) {
  return `<a class="timber-card anatomy-card" href="${base + article.slug}/">
        ${illustratedImage(base, article.image, "", cardImageSizes)}
        <div><h3>${escape(article.title)}</h3><p>${escape(article.summary)}</p></div>
      </a>`;
}

function panelFigure({ samples, fields, caption, measure }) {
  return `<figure class="panel-atlas-figure" aria-label="Panel diagram">
        ${samples ? `<ul class="panel-atlas-samples" role="list">
          ${samples.map(([name, layers, note]) => `<li class="panel-atlas-sample">
            <strong>${escape(name)}</strong>
            <div class="panel-atlas-cross-section${measure ? " panel-atlas-measure" : ""}" aria-hidden="true"><div class="panel-atlas-layers">${layers.map((layer) =>
              `<span class="panel-atlas-layer ${escape(layer)}"></span>`).join("")}</div></div>
            <p>${escape(note)}</p>
          </li>`).join("\n          ")}
        </ul>` : ""}
        ${fields ? `<dl class="panel-atlas-fields">${fields.map(([name, value]) =>
          `<div><dt>${escape(name)}</dt><dd>${escape(value)}</dd></div>`).join("")}</dl>` : ""}
        <figcaption>${escape(caption)}</figcaption>
      </figure>`;
}

function illustrationCredit(article) {
  return article.imageCredit
    ? `${link(article.imageCredit[1], article.imageCredit[0])} · ${link("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")} · resized.`
    : "AI-generated illustration.";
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
    ${chapterContent(chapters, articles, industry, "Industry topics")}
    <aside class="timber-lookup-callout" aria-labelledby="guide-dictionary">
      <div><h2 id="guide-dictionary">${dictionaryName}</h2><p>Look up a grade stamp, mill term or material abbreviation and see how it is used.</p></div>
      <a class="timber-button" href="${dictionary}">Search ${terms.size} terms</a>
    </aside>
    <section class="timber-chapter" aria-labelledby="wood-mechanics-heading">
      <h2 id="wood-mechanics-heading">How wood behaves in use</h2>
      <div class="timber-card-group">
        ${articleCard({ slug: "wood-mechanics", title: mechanicsName, summary: "Explore bending, grain direction, fasteners and the forces that move a cabinet." }, "/")}
        ${articleCard({ slug: "wood-durability", title: durabilityName, summary: "See how outdoor exposure, material selection and drying details affect the life of wood." }, "/")}
        ${articleCard({ slug: "wood-anatomy", title: anatomyName, summary: "Read the rings, pores, rays and color changes that show how a board grew." }, "/")}
        ${articleCard({ slug: "wood-drying", title: dryingName, summary: "Follow moisture through a board, from the air-drying stack to final milling." }, "/")}
        ${articleCard({ slug: "wood-panel-atlas", title: panelName, summary: "Compare panel cores, faces and specification marks in an illustrated reference." }, "/")}
        ${articleCard({ slug: "furniture-anatomy", title: "Furniture Anatomy Atlas", summary: "Follow the parts and forces inside chairs and stools from museum collections." }, "/")}
      </div>
    </section>`;

function articleContent(article, { base, title, topics, collection, references }) {
  const chapter = topics?.find(({ id }) => id === article.chapter);
  const related = collection.filter((item) => item.chapter === article.chapter && item.slug !== article.slug);
  const [exampleTitle, example] = article.example;
  const topic = chapter ? [base + "#" + chapter.id, chapter.title] : [base, title];
  const header = `<header class="timber-article-header">
      <a class="timber-topic" href="${topic[0]}">${escape(topic[1])}</a>
      <h1>${escape(article.title)}</h1>
      <p>${escape(article.summary)}</p>
      <p class="timber-byline">By <a href="/about/">WoodCutTool editorial team</a></p>
    </header>`;
  const intro = article.image ? `<div class="anatomy-feature">
      ${header}
      <figure>
        ${illustratedImage(base, article.image, article.alt, featureImageSizes, true)}
        <figcaption>${escape(article.caption)} <span>${illustrationCredit(article)}</span></figcaption>
      </figure>
    </div>` : article.figure ? `<div class="panel-atlas-feature">
      ${header}
      ${panelFigure(article.figure)}
    </div>` : header;
  return `${intro}
    <div class="timber-article-grid">
      <article class="timber-prose">
        ${article.sections.map(([heading, body], index) => `<section id="section-${index + 1}"><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join("\n        ")}
        <section class="timber-example" id="example"><h2>${escape(exampleTitle)}</h2><p>${escape(example)}</p></section>
        <section id="sources" class="timber-sources"><h2>Sources</h2>${sourceList(article.refs, references)}</section>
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
        ${article.terms ? `<div><h2>Dictionary entries</h2>${termLinks(article.terms)}</div>` : ""}
        <div><h2>${article.next ? "Related reference" : "Try it on a project"}</h2>${link(...(article.next ?? article.tool))}</div>
      </aside>
    </div>
    <section class="timber-next" aria-labelledby="related-guides">
      <h2 id="related-guides">More in ${escape(topic[1].toLowerCase())}</h2>
      <div class="timber-card-group">${related.map((item) => item.image ? illustratedCard(item, base) : articleCard(item, base)).join("")}</div>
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

const mechanicsDescription = "Learn how wood bends, splits and carries load. Twelve guides and an interactive bending comparison explain what you see in shelves, joints and cabinets.";
const mechanicsContent = `<header class="timber-hero mechanics-hero">
      <div class="timber-hero-copy">
        <h1>${mechanicsName}</h1>
        <p>Why does a longer shelf sag so much more? What keeps a cabinet square? Follow the grain and the load to see how wood, panels and joints behave in use.</p>
        <div class="timber-actions">
          <a class="timber-button" href="#material-behavior">Browse the guides</a>
        </div>
      </div>
      <section class="mechanics-model" aria-labelledby="bending-model">
        <h2 id="bending-model">Compare shelf bending</h2>
        <p>Change the span and thickness of a shelf on two simple supports.</p>
        <div class="mechanics-controls" data-bending-controls hidden>
          <label>Span <span data-span-label aria-hidden="true">960 mm</span><input data-span type="range" min="600" max="1100" step="10" value="960" aria-valuetext="960 millimetres"></label>
          <label>Thickness <span data-thickness-label aria-hidden="true">18 mm</span><input data-thickness type="range" min="15" max="30" step="1" value="18" aria-valuetext="18 millimetres"></label>
          <label for="mechanics-load">Distributed load</label>
          <select id="mechanics-load">
            <option value="3">Same total load</option>
            <option value="4">Same load per metre</option>
          </select>
        </div>
        <div class="mechanics-bars" aria-label="Relative bending deflection">
          <div>
            <p><span>Reference · 800 × 18 mm</span><strong>1.00×</strong></p>
            <div class="mechanics-track" aria-hidden="true"><div data-reference-bar class="mechanics-reference-bar"></div></div>
          </div>
          <div>
            <p><span>Comparison</span><strong data-bending-ratio role="status">1.73×</strong></p>
            <div class="mechanics-track" aria-hidden="true"><div data-comparison-bar class="mechanics-comparison-bar"></div></div>
          </div>
        </div>
        <noscript><p>The comparison uses a 960 × 18 mm shelf carrying the same total load as the reference.</p></noscript>
        <p class="mechanics-model-note">Relative, immediate bending under an idealised load. Material and depth stay fixed. Self-weight, support movement and creep are outside the model.</p>
        ${link(mechanicsRoute + "why-shelf-span-and-thickness-matter/", "See the model and assumptions")}
      </section>
    </header>
    ${chapterContent(mechanics.chapters, mechanics.articles, mechanicsRoute, "Wood mechanics topics")}
    <aside class="timber-lookup-callout" aria-labelledby="mechanics-timber">
      <div><h2 id="mechanics-timber">From log to shelf</h2><p>Follow the same materials upstream through sawing, drying, grading and purchasing. Explore the rings, pores and rays behind the grain in <a href="${anatomyRoute}">${anatomyName}</a>.</p></div>
      <a class="timber-button" href="${industry}">Explore the Timber Industry Guide</a>
    </aside>`;

const durabilityDescription = "Learn how wood weathers and decays. Compare five moisture scenarios and explore guides to outdoor materials, drainage, inspection and maintenance.";
const durabilityContent = `<header class="timber-hero durability-hero">
      <div class="timber-hero-copy">
        <h1>${durabilityName}</h1>
        <p>Why does a bench turn gray on top and rot at the feet? Follow the water through real details to see how wood weathers, dries and deteriorates.</p>
        <div class="timber-actions">
          <a class="timber-button" href="#how-wood-deteriorates">Browse the guides</a>
        </div>
      </div>
      <section class="durability-explorer" aria-labelledby="durability-explorer-title">
        <h2 id="durability-explorer-title">Where does the water go?</h2>
        <div class="durability-scenarios">
          ${durability.scenarios.map(({ name, entry, drying, check, guide }, index) => `<details name="durability-scenario"${index === 0 ? " open" : ""}>
            <summary>${escape(name)}</summary>
            <dl>
              <dt>Water entry</dt><dd>${escape(entry)}</dd>
              <dt>Drying path</dt><dd>${escape(drying)}</dd>
              <dt>What to check</dt><dd>${escape(check)}</dd>
            </dl>
            ${link(durabilityRoute + guide + "/", durability.articles.find(({ slug }) => slug === guide).title)}
          </details>`).join("\n          ")}
        </div>
      </section>
    </header>
    ${chapterContent(durability.chapters, durability.articles, durabilityRoute, "Wood durability topics")}
    <section class="timber-chapter" aria-labelledby="durability-related">
      <h2 id="durability-related">More wood science</h2>
      <div class="timber-card-group">
        ${articleCard({ slug: "timber-industry", title: industryName, summary: "Follow lumber through the mill and learn to read the marks on treated wood and panels." }, "/")}
        ${articleCard({ slug: "wood-mechanics", title: mechanicsName, summary: "Explore how wood, panels and joints carry load and change shape." }, "/")}
        ${articleCard({ slug: "wood-anatomy", title: anatomyName, summary: "See what the rings, pores, rays and color bands on a board can tell you." }, "/")}
        ${articleCard({ slug: "wood-drying", title: dryingName, summary: "See how rough lumber loses moisture and why its surface can dry ahead of its core." }, "/")}
      </div>
    </section>`;

const anatomyDescription = "An illustrated guide to reading wood. Find growth rings, compare hardwood pores, spot ray fleck, and recognize sapwood and heartwood on the same board.";
const anatomyContent = `<header class="timber-hero timber-hero-photo anatomy-cover">
      <div class="timber-hero-copy">
        <h1>${anatomyName}</h1>
        <p>Pick up a scrap of solid wood and look at the end. The rings, tiny openings and fine lines help explain how the tree grew and why the face looks the way it does.</p>
        <div class="timber-actions"><a class="timber-button" href="#anatomy-guides">Browse the illustrated guides</a></div>
      </div>
      <figure>${illustratedImage(anatomyRoute, "cover", "Wood samples showing curved growth rings, oak-like grain and a pale edge on a dark board, beside a hand lens", featureImageSizes, true)}</figure>
    </header>
    <section id="anatomy-guides" class="anatomy-guides" aria-labelledby="anatomy-guides-title">
      <h2 id="anatomy-guides-title">What to look for on a board</h2>
      <p>Start with a clean end grain surface in good light. Compare the end and the broad face to see how the same wood looks from different angles.</p>
      <div class="timber-card-group">
        ${anatomy.articles.map((article) => illustratedCard(article, anatomyRoute)).join("\n        ")}
      </div>
      <p class="anatomy-image-note">The cover and selected guide images are AI-generated illustrations. ${anatomy.articles.filter(({ imageCredit }) => imageCredit).map(illustrationCredit).join(" ")}</p>
    </section>
    <section class="timber-chapter" aria-labelledby="anatomy-related">
      <h2 id="anatomy-related">More wood science</h2>
      <div class="timber-card-group">
        ${articleCard({ slug: "timber-industry", title: industryName, summary: "Follow a log from the mill to the lumber rack." }, "/")}
        ${articleCard({ slug: "wood-mechanics", title: mechanicsName, summary: "See how grain direction and wood structure affect bending and joints." }, "/")}
        ${articleCard({ slug: "wood-durability", title: durabilityName, summary: "Learn how moisture and exposure affect wood in service." }, "/")}
        ${articleCard({ slug: "wood-drying", title: dryingName, summary: "Follow water as it leaves freshly sawn wood and changes the shape of a board." }, "/")}
      </div>
    </section>`;

const dryingDescription = "Four illustrated guides to drying lumber. Follow moisture through a board, stack lumber for airflow, read drying checks and test stock before milling.";
const dryingContent = `<header class="timber-hero timber-hero-photo anatomy-cover">
      <div class="timber-hero-copy">
        <h1>${dryingName}</h1>
        <p>A board can feel dry while its core is still losing water. Follow rough lumber from the drying stack to the workbench and learn what to check before milling.</p>
        <div class="timber-actions"><a class="timber-button" href="#drying-guides">Browse the illustrated guides</a></div>
      </div>
      <figure>${illustratedImage(dryingRoute, "cover", "Rough hardwood boards separated by aligned spacing sticks on a raised base in a roofed, open-sided shed", featureImageSizes, true)}</figure>
    </header>
    <section id="drying-guides" class="anatomy-guides" aria-labelledby="drying-guides-title">
      <h2 id="drying-guides-title">From green board to workable stock</h2>
      <p>Start inside a drying board, then look at how the stack is built. Use the last two guides to inspect cracks and decide which blanks are ready for final sizing.</p>
      <div class="timber-card-group">
        ${drying.articles.map((article) => illustratedCard(article, dryingRoute)).join("\n        ")}
      </div>
      <p class="anatomy-image-note">The cover and guide images are AI-generated illustrations.</p>
    </section>
    <section class="timber-chapter" aria-labelledby="drying-related">
      <h2 id="drying-related">Keep following the board</h2>
      <div class="timber-card-group">
        ${articleCard({ slug: "timber-industry/moisture-from-kiln-to-room", title: "Moisture From Kiln to Room", summary: "Read a kiln-dried label and follow what happens during delivery and storage." }, "/")}
        ${articleCard({ slug: "wood-anatomy", title: anatomyName, summary: "Look at the rings, pores and rays visible in a board's end grain." }, "/")}
        ${articleCard({ slug: "wood-movement", title: "Wood Movement Planner", summary: "Estimate how a solid wood part changes width as its moisture content changes in service." }, "/")}
      </div>
    </section>`;

const panelDescription = "An illustrated reference to wood panel cores, decorative faces and structural marks. Compare plywood, OSB, MDF, particleboard, hardboard and overlays.";
const panelPhotos = {
  "panel-cores": ["cores", "Four sample edges showing veneer plies, coarse strands, fine fibers and wood particles"],
  "panel-surfaces": ["surfaces", "Wood, white, sage green and brown faces on sample panels with exposed cores"],
  "panel-specifications": ["specs", "A caliper beside plywood samples and blank workshop tags"],
};
const panelContent = `<header class="timber-hero timber-hero-photo panel-atlas-cover">
      <div class="timber-hero-copy">
        <h1>${panelName}</h1>
        <p>A clean edge tells you what a sheet is made of. Compare the layers, strands and fibers in common wood panels, then use the label to check how the sheet can be used.</p>
        <div class="timber-actions"><a class="timber-button" href="#atlas-guides">Explore the atlas</a></div>
      </div>
      <figure>${illustratedImage(panelRoute, "cover", "Four wood panel samples fanned out with their cut edges exposed", featureImageSizes, true)}</figure>
    </header>
    <nav class="timber-rail" aria-label="Jump to a panel topic" data-atlas-topics>
      ${panels.chapters.map(({ id, title }) => link("#" + id, title)).join("\n      ")}
    </nav>
    <div id="atlas-guides" class="panel-atlas-search-wrap">
      <form class="panel-atlas-search" role="search" aria-label="Search panel guides" data-atlas-search hidden>
        <label for="atlas-query">Find a panel or term</label>
        <input id="atlas-query" type="search" placeholder="Try MDF, HPL or span rating" autocomplete="off" maxlength="100">
        <button type="reset">Clear</button>
        <p role="status" data-atlas-status></p>
      </form>
      <p data-atlas-empty hidden>Try a material name, abbreviation or shorter phrase.</p>
      ${panels.chapters.map(({ id, title, summary }) => {
        const [photoName, alt] = panelPhotos[id];
        return `<section id="${id}" class="panel-atlas-chapter" data-atlas-chapter aria-labelledby="${id}-title">
        <div class="timber-chapter-intro">
          <h2 id="${id}-title">${escape(title)}</h2>
          <p>${escape(summary)}</p>
          <figure class="panel-atlas-chapter-photo">${illustratedImage(panelRoute, photoName, alt, "(max-width: 750px) 94vw, 380px")}</figure>
        </div>
        <div class="timber-card-group">
          ${panels.articles.filter(({ chapter }) => chapter === id).map((article) =>
            articleCard(article, panelRoute)).join("\n          ")}
        </div>
      </section>`;
      }).join("\n      ")}
      <p class="panel-atlas-credit">The photographs are AI-generated illustrations. The guide diagrams show simplified example constructions.</p>
    </div>
    <aside class="timber-lookup-callout" aria-labelledby="panel-timber">
      <div><h2 id="panel-timber">Look up the wording on a quote</h2><p>Find definitions for grade stamps, trade abbreviations and other timber products in the dictionary.</p></div>
      <a class="timber-button" href="${dictionary}">Open the Timber Industry Dictionary</a>
    </aside>`;

await page({
  route: industry, title: industryName, description: industryDescription, content: industryContent, mode: "hub",
  schema: {
    "@type": "CollectionPage", name: industryName, description: industryDescription,
    hasPart: articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + articleRoute(slug) })),
  },
});
await page({
  route: dictionary, title: dictionaryName, description: dictionaryDescription,
  content: dictionaryContent, mode: "dictionary", script: "/assets/timber-dictionary.js",
  schema: {
    "@type": "DefinedTermSet", name: dictionaryName, description: dictionaryDescription,
    hasDefinedTerm: termEntries.map(([slug, name, aliases, description]) => ({
      "@type": "DefinedTerm", name, description, url: SITE + termRoute(slug),
      ...(aliases ? { alternateName: aliases.split(" · ") } : {}),
    })),
  },
});
await page({
  route: mechanicsRoute, title: mechanicsName, description: mechanicsDescription, content: mechanicsContent, mode: "hub",
  script: "/assets/wood-mechanics.js", styles: "/assets/wood-mechanics.css",
  schema: {
    "@type": "CollectionPage", name: mechanicsName, description: mechanicsDescription,
    hasPart: mechanics.articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + mechanicsRoute + slug + "/" })),
  },
});
await page({
  route: durabilityRoute, title: durabilityName, description: durabilityDescription, content: durabilityContent, mode: "hub",
  styles: "/assets/wood-durability.css",
  schema: {
    "@type": "CollectionPage", name: durabilityName, description: durabilityDescription,
    hasPart: durability.articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + durabilityRoute + slug + "/" })),
  },
});
await page({
  route: anatomyRoute, title: anatomyName, description: anatomyDescription, content: anatomyContent, mode: "anatomy",
  styles: illustratedStyles, image: illustratedSocialImage(anatomyRoute, "cover"), parent: ["Learn", "/learn/"],
  schema: {
    "@type": "CollectionPage", name: anatomyName, description: anatomyDescription, image: illustratedSocialImage(anatomyRoute, "cover").image,
    hasPart: anatomy.articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + anatomyRoute + slug + "/" })),
  },
});
await page({
  route: dryingRoute, title: dryingName, description: dryingDescription, content: dryingContent, mode: "hub",
  styles: illustratedStyles, image: illustratedSocialImage(dryingRoute, "cover"), parent: ["Learn", "/learn/"],
  schema: {
    "@type": "CollectionPage", name: dryingName, description: dryingDescription, image: illustratedSocialImage(dryingRoute, "cover").image,
    hasPart: drying.articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + dryingRoute + slug + "/" })),
  },
});
await page({
  route: panelRoute, title: panelName, description: panelDescription, content: panelContent, mode: "hub",
  styles: panelStyles, image: illustratedSocialImage(panelRoute, "cover"), parent: ["Learn", "/learn/"],
  script: "/assets/wood-panel-atlas.js",
  schema: {
    "@type": "CollectionPage", name: panelName, description: panelDescription, image: illustratedSocialImage(panelRoute, "cover").image,
    hasPart: panels.articles.map(({ slug, title }) => ({ "@type": "WebPage", name: title, url: SITE + panelRoute + slug + "/" })),
  },
});
for (const { base, title, collection, topics, references, published = date } of [
  { base: industry, title: industryName, collection: articles, topics: chapters, references: sources },
  { base: mechanicsRoute, title: mechanicsName, collection: mechanics.articles, topics: mechanics.chapters, references: mechanics.sources },
  { base: durabilityRoute, title: durabilityName, collection: durability.articles, topics: durability.chapters, references: durability.sources },
  { base: anatomyRoute, title: anatomyName, collection: anatomy.articles, references: anatomy.sources },
  { base: dryingRoute, title: dryingName, collection: drying.articles, references: drying.sources, published: drying.published },
  { base: panelRoute, title: panelName, collection: panels.articles, topics: panels.chapters, references: panels.sources, published: panels.published },
]) {
  for (const article of collection) {
    const image = article.image ? illustratedSocialImage(base, article.image)
      : base === panelRoute ? illustratedSocialImage(base, panelPhotos[article.chapter][0]) : undefined;
    await page({
      route: base + article.slug + "/", title: article.title, description: article.summary,
      content: articleContent(article, { base, title, collection, topics, references }), mode: "guide", parent: [title, base],
      styles: base === panelRoute ? panelStyles : image ? illustratedStyles : "", image,
      schema: {
        "@type": "Article", headline: article.title, description: article.summary, datePublished: published, dateModified: published,
        author: { "@type": "Organization", name: "WoodCutTool editorial team", url: SITE + "/about/" },
        citation: article.refs.map((key) => references[key][1]),
        ...(image ? { image: image.image } : {}),
      },
    });
  }
}
console.log(`Built ${articles.length} timber industry guides, ${mechanics.articles.length} wood mechanics guides, ${durability.articles.length} wood durability guides, ${anatomy.articles.length} wood anatomy guides, ${drying.articles.length} wood drying guides, ${panels.articles.length} wood panel guides, and a dictionary of ${terms.size} terms.`);
