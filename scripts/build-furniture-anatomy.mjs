import { access, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chairs, families, published } from "../data/furniture-anatomy.mjs";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";
import { SITE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";

const root = resolve(import.meta.dirname, "..");
const atlas = "/furniture-anatomy/";
const name = "Furniture Anatomy Atlas";
const season = "Inside the Wooden Chair";
const met = "https://www.metmuseum.org/art/collection/search/";
const photoBase = "/assets/images/furniture-anatomy/";
const routeFor = (chair) => atlas + chair.slug + "/";
const photoFor = (chair, size = 768) => photoBase + chair.slug + "-" + size + ".webp";
const objectFor = (chair) => objects[chair.object];
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const editor = { "@type": "Organization", name: "WoodCutTool", url: SITE + "/about/" };
const note = "The diagrams show structural principles using simplified geometry. The arrows show the direction of applied forces. Read the notes for how each frame transfers them.";

function photo(chair, { hero = false, decorative = false } = {}) {
  const src = photoFor(chair);
  return `<img src="${src}" srcset="${photoFor(chair, 384)} 384w, ${src} 768w" sizes="${hero ? "(max-width: 740px) 92vw, 46vw" : "(max-width: 540px) 92vw, 360px"}" width="768" height="768" alt="${decorative ? "" : esc(chair.title + " in The Metropolitan Museum of Art collection")}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

async function page({ path, title, description, chair, body, schema }) {
  const url = SITE + path;
  const pageTitle = title + " | WoodCutTool";
  const crumbs = [["Home", "/"], ["Learn", "/learn/"], [name, atlas]];
  if (chair) crumbs.push([chair.title, path]);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  ${ogTags({ title: pageTitle, description, canonical: url, type: chair ? "article" : "website", image: SITE + photoFor(chair || chairs[0]), imageWidth: 768, imageHeight: 768 })}
  <link rel="icon" href="/favicon.ico">
  <meta name="theme-color" content="#153b34">
  <link rel="stylesheet" href="/assets/content.css">
  <link rel="stylesheet" href="/assets/furniture-anatomy.css">
  <script defer src="/assets/furniture-anatomy.js"></script>
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", url, ...schema }).replaceAll("<", "\\u003c")}</script>
  ${breadcrumbJsonLd(crumbs)}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="fa" tabindex="-1">
    <nav class="fa-wrap fa-crumb" aria-label="Breadcrumb">
      ${crumbs.slice(0, -1).map(([name, href]) => link(href, name)).join('<span aria-hidden="true">/</span>')}
      <span aria-hidden="true">/</span><span aria-current="page">${esc(crumbs.at(-1)[0])}</span>
    </nav>
    ${body}
  </main>
  <div data-site-footer></div>
</body>
</html>
`;
  const directory = resolve(root, "." + path);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "index.html"), html.replace(/[ \t]+$/gm, ""));
}

function modes() {
  return `<div class="fa-modes" data-fa-modes role="group" aria-label="Drawing view" hidden>
    <button type="button" data-fa-mode="assembled" aria-pressed="true">Assembled</button>
    <button type="button" data-fa-mode="exploded" aria-pressed="false">Exploded</button>
    <button type="button" data-fa-mode="load" aria-pressed="false">Forces</button>
  </div>`;
}

function diagramPanel(chair, withLink = true) {
  return `<article class="fa-model" data-fa-model data-mode="assembled">
    <h3>${withLink ? link(routeFor(chair), chair.title) : esc(chair.title)}</h3>
    ${diagram(chair.model)}
    <div class="fa-parts" data-fa-parts role="group" aria-label="Highlight parts of ${esc(chair.title)}" hidden>
      ${Object.entries(chair.parts).map(([key, [label]]) => `<button type="button" data-fa-part="${key}" aria-pressed="false">${esc(label)}</button>`).join("")}
    </div>
    <p class="fa-model-note" data-fa-note aria-live="polite">${esc(chair.summary)}</p>
    <dl class="fa-model-source">
      ${Object.entries(chair.parts).map(([key, [label, detail]]) => `<dt>${esc(label)}</dt><dd data-note="${key}">${esc(detail)}</dd>`).join("")}
      <dt>Force path</dt><dd data-note="load">${esc(chair.load)}</dd>
    </dl>
  </article>`;
}

function card(chair) {
  const item = objectFor(chair);
  return `<article class="fa-card" data-fa-card="${chair.family}" data-fa-keywords="${esc(chair.title + " " + item.culture + " " + item.medium + " " + chair.summary + " " + families[chair.family])}">
    <a href="${routeFor(chair)}">
      ${photo(chair, { decorative: true })}
      <div class="fa-card-copy"><span>${esc(item.date)} · ${esc(families[chair.family])}</span><h3>${esc(chair.title)}</h3><p>${esc(chair.summary)}</p></div>
    </a>
  </article>`;
}

function picker(id, label, selected) {
  return `<label class="fa-field">${label}<select data-fa-picker="${id}">${chairs.map((chair, index) => `<option value="${chair.slug}"${index === selected ? " selected" : ""}>${esc(chair.title)}</option>`).join("")}</select></label>`;
}

const hero = chairs[0];
const heroObject = objectFor(hero);
const hub = `
    <section class="fa-hero">
      <div class="fa-wrap fa-hero-grid">
        <div class="fa-hero-copy">
          <p class="fa-kicker">Furniture Anatomy Atlas</p>
          <h1>Inside the<br>Wooden Chair</h1>
          <p>Take apart twelve chairs and stools. Follow the weight from the seat to the floor and see how different makers keep a frame steady.</p>
          <div class="fa-actions"><a class="fa-button" href="#collection">Explore the collection <span aria-hidden="true">↓</span></a><a href="#compare">Compare structures <span aria-hidden="true">↗</span></a></div>
        </div>
        <figure>
          <div class="fa-hero-photo">${photo(hero, { hero: true })}</div>
          <figcaption>${link(routeFor(hero), hero.title)} <span>${esc(heroObject.date)} · The Met</span></figcaption>
        </figure>
      </div>
    </section>
    <section class="fa-wrap fa-section" id="collection" aria-labelledby="collection-title">
      <div class="fa-section-head">
        <div><h2 id="collection-title">The chair collection</h2><p>Browse by construction or search by name, material or place.</p></div>
        <div class="fa-filters" data-fa-filters hidden>
          <label class="fa-field">Search the collection<input data-fa-search type="search" placeholder="Try oak or folding"></label>
          <label class="fa-field">Construction<select data-fa-family><option value="">All constructions</option>${Object.entries(families).map(([key, label]) => `<option value="${key}">${esc(label)}</option>`).join("")}</select></label>
        </div>
      </div>
      <p class="fa-results" data-fa-results role="status" hidden></p>
      <div class="fa-cards">${chairs.map(card).join("")}</div>
    </section>
    <section class="fa-workbench" id="compare" data-fa-workbench aria-labelledby="compare-title">
      <div class="fa-wrap fa-section">
        <div class="fa-section-head">
          <div><h2 id="compare-title">Compare two chairs</h2><p>Switch views to see which parts meet and where a seated load enters each frame.</p></div>
          ${modes()}
        </div>
        <div class="fa-compare">
          <div class="fa-side"><div data-fa-controls hidden>${picker("left", "Left specimen", 0)}</div><div data-fa-slot="left">${diagramPanel(chairs[0])}</div></div>
          <div class="fa-side"><div data-fa-controls hidden>${picker("right", "Right specimen", 1)}</div><div data-fa-slot="right">${diagramPanel(chairs[1])}</div></div>
        </div>
        <p class="fa-method">${note}</p>
        ${chairs.map((chair) => `<template id="fa-model-${chair.slug}">${diagramPanel(chair)}</template>`).join("\n        ")}
      </div>
    </section>
    <section class="fa-wrap fa-section fa-reading" aria-labelledby="reading-title">
      <h2 id="reading-title">Read a chair from the floor up</h2>
      <div><h3>Find the bearing points</h3><p>Look for what meets the floor. A rocker rolls along a curved runner. A stool can use broad end panels or four separate feet.</p></div>
      <div><h3>Follow the joints</h3><p>Look for the route from seat and back to base. A thick Windsor seat gathers members directly. A woven seat pulls on rails that connect separate posts.</p><p>${link("/joinery-lab/", "Explore Joinery Lab")}</p></div>
      <div><h3>Compare what can move</h3><p>Crossed frames can turn around a pivot. Fixed frames rely on connected parts to resist a change in shape. The first inspection point depends on the movement you see.</p><p>${link("/wood-mechanics/", "Explore Wood Mechanics")}</p></div>
    </section>`;

const seen = new Set();
for (const chair of chairs) {
  const item = objectFor(chair);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(chair.slug) || seen.has(chair.slug) || !chair.model
      || !families[chair.family] || !item || item.license !== "Public Domain"
      || !chair.parts.seat || !chair.parts.base || Boolean(chair.model.back) !== Boolean(chair.parts.back)) {
    throw new Error("Invalid furniture specimen " + chair.slug);
  }
  seen.add(chair.slug);
  await access(resolve(root, "." + chair.related, "index.html"));
  await Promise.all([384, 768].map((size) => access(resolve(root, "." + photoFor(chair, size)))));
}

await page({ path: atlas, title: name + " – " + season,
  description: "Explore twelve museum chairs and stools with photographs, interactive exploded drawings and side-by-side comparisons of wooden furniture construction.",
  body: hub,
  schema: { "@type": "CollectionPage", name, description: "Explore wooden seating through twelve museum objects.", inLanguage: "en", isPartOf: { "@type": "WebSite", name: "WoodCutTool", url: SITE }, mainEntity: { "@type": "ItemList", itemListElement: chairs.map((chair, index) => ({ "@type": "ListItem", position: index + 1, name: chair.title, url: SITE + routeFor(chair) })) } },
});

for (const chair of chairs) {
  const item = objectFor(chair);
  const peers = chairs.filter((candidate) => candidate !== chair && candidate.family === chair.family);
  if (peers.length === 1) peers.push(chairs.find((candidate) => candidate !== chair && candidate.family !== chair.family));
  const body = `
    <header class="fa-wrap fa-specimen-head">
      <p class="fa-kicker">${esc(families[chair.family])}</p>
      <h1>${esc(chair.title)}</h1>
      <p class="fa-deck">${esc(chair.summary)}</p>
      <p class="fa-byline">By ${link("/about/", "WoodCutTool editorial team")}</p>
    </header>
    <section class="fa-wrap fa-specimen">
      <figure class="fa-object">
        ${photo(chair, { hero: true })}
        <figcaption>${esc(item.title)} · The Metropolitan Museum of Art · ${esc(item.accession)} · Public Domain. ${link(met + chair.object, "View collection record")}</figcaption>
      </figure>
      <div>
        <dl class="fa-facts">
          <dt>Date</dt><dd>${esc(item.date)}</dd>
          <dt>Culture</dt><dd>${esc(item.culture)}</dd>
          <dt>Materials</dt><dd>${esc(item.medium)}</dd>
        </dl>
        <h2>What to look for</h2>
        <p>${esc(chair.clue)}</p>
        <a class="fa-button" href="${atlas}?left=${chair.slug}#compare">Compare this specimen <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section class="fa-workbench" data-fa-workbench aria-labelledby="study-title">
      <div class="fa-wrap fa-section">
        <div class="fa-section-head"><h2 id="study-title">Study the structure</h2>${modes()}</div>
        <div class="fa-study">
          ${diagramPanel(chair, false)}
          <div class="fa-annotations">
            ${Object.values(chair.parts).map(([label, detail]) => `<h3>${esc(label)}</h3><p>${esc(detail)}</p>`).join("")}
            <h3>Follow the force</h3><p>${esc(chair.load)}</p>
          </div>
        </div>
        <p class="fa-method">${note} The photograph and object details come from the museum. The diagram is an editorial interpretation of the construction type.</p>
      </div>
    </section>
    <section class="fa-wrap fa-section" aria-labelledby="related-title">
      <div class="fa-section-head"><div><h2 id="related-title">Keep looking</h2><p>${link(chair.related, "Explore the related woodworking reference")} or ${link(atlas + "#collection", "return to the chair collection")}.</p></div></div>
      <div class="fa-cards">${peers.slice(0, 3).map(card).join("")}</div>
    </section>`;
  await page({ path: routeFor(chair), title: chair.title + " structure", description: chair.summary, chair, body,
    schema: { "@type": "Article", headline: chair.title + " structure", description: chair.summary, image: SITE + photoFor(chair), datePublished: published, dateModified: published, author: editor, publisher: editor, inLanguage: "en", isPartOf: { "@id": SITE + atlas }, citation: met + chair.object, mainEntityOfPage: SITE + routeFor(chair) },
  });
}
console.log(`Generated the furniture anatomy atlas with ${chairs.length} specimens.`);
