import { access, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chairs, families, published } from "../data/furniture-anatomy.mjs";
import { tables, tableFamilies } from "../data/furniture-anatomy-tables.mjs";
import { cabinets, cabinetFamilies } from "../data/furniture-anatomy-cabinets.mjs";
import { beds, bedFamilies } from "../data/furniture-anatomy-beds.mjs";
import { desks, deskFamilies } from "../data/furniture-anatomy-desks.mjs";
import { screens, screenFamilies } from "../data/furniture-anatomy-screens.mjs";
import { defaultFoldAngle, maxFoldAngle } from "../assets/furniture-anatomy-screen-core.js";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";
import { tableDiagram } from "./furniture-anatomy-table-diagrams.mjs";
import { cabinetDiagram, bedDiagram, deskDiagram } from "./furniture-anatomy-room-diagrams.mjs";
import { screenDiagram } from "./furniture-anatomy-screen-diagrams.mjs";
import { supportVolumes } from "./furniture-anatomy-support-volumes.mjs";
import { objectVolumes } from "./furniture-anatomy-object-volumes.mjs";
import { SITE, breadcrumbJsonLd, ogTags } from "./seo-meta.mjs";

const root = resolve(import.meta.dirname, "..");
const atlas = "/furniture-anatomy/";
const name = "Furniture Anatomy Atlas";
const met = "https://www.metmuseum.org/art/collection/search/";
const photoBase = "/assets/images/furniture-anatomy/";
const photoFor = (specimen, size = 768) => photoBase + specimen.slug + "-" + size + ".webp";
const objectFor = (specimen) => objects[specimen.object];
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const editor = { "@type": "Organization", name: "WoodCutTool", url: SITE + "/about/" };
const note = "The diagrams show structural principles using simplified geometry. The arrows show the direction of applied forces. Read the notes for how each frame transfers them.";

const volumes = [
  {
    route: atlas, label: "Chairs and stools", title: "Inside the Wooden Chair", heading: ["Inside the", "Wooden Chair"],
    summary: "Take apart twelve chairs and stools. Follow the weight from the seat to the floor and see how different makers keep a frame steady.",
    description: "Explore twelve museum chairs and stools with photographs, interactive exploded drawings and side-by-side comparisons of wooden furniture construction.",
    specimens: chairs, families, draw: diagram, theme: "chairs", color: "#153b34", hint: "Try oak or folding",
    collection: "The chair collection", compare: "Compare two chairs",
    compareIntro: "Switch views to see which parts meet and where a seated load enters each frame.",
    pair: ["windsor-armchair", "shaker-ladderback"], reading: "Read a chair from the floor up",
    lessons: [
      ["Find the bearing points", "Look for what meets the floor. A rocker rolls along a curved runner. A stool can use broad end panels or four separate feet."],
      ["Follow the joints", "Look for the route from seat and back to base. A thick Windsor seat gathers members directly. A woven seat pulls on rails that connect separate posts.", "/joinery-lab/", "Explore Joinery Lab"],
      ["Compare what can move", "Crossed frames can turn around a pivot. Fixed frames rely on connected parts to resist a change in shape. The first inspection point depends on the movement you see.", "/wood-mechanics/", "Explore Wood Mechanics"],
    ],
  },
  {
    route: atlas + "tables/", label: "Tables and stands", title: "Inside the Wooden Table", heading: ["Inside the", "Wooden Table"],
    summary: "Look beneath ten museum tables. See how trestles carry a long top, where a leaf finds support, and what changes when a table folds, tilts or extends.",
    description: "Study ten historic tables and stands with museum photographs, exploded drawings, force paths, and interactive folding and extension views.",
    specimens: tables, families: tableFamilies, draw: tableDiagram, theme: "tables", color: "#254655", hint: "Try walnut or folding",
    collection: "The table collection", compare: "Compare two tables",
    compareIntro: "Compare bearing points and joints, then switch to Movement to see an alternate position or the movement the attachment needs to allow.",
    pair: ["walnut-gateleg-table", "pembroke-drop-leaf-table"], reading: "Read a table from the top down",
    movement: "Movement shows selected open, folded or tipped positions. On fixed wood tops, the arrows show representative cross-grain travel. The marble-top console marks bearing points.",
    lessons: [
      ["Find the bearing line", "Trace a load from the middle of the top and again from an overhang. Note which supports are close to the point of loading and which span the panel must bridge.", "/wood-mechanics/", "Read about bending and load paths"],
      ["Follow the attachment", "Where the top meets the base, look for the support surface and the connection that holds it down. On a lengthwise solid-wood top, width changes are a separate concern from keeping the top seated.", "/tabletop-build/", "Explore Tabletop Build"],
      ["Open the top and follow its support", "Watch whether a gate reaches the floor, a short bracket swings out, or a bar projects from the frame. The mechanism determines where a load at the newly opened edge can go."],
    ],
  },
  {
    route: atlas + "cabinets/", label: "Cabinets and chests", title: "Inside the Wooden Cabinet", heading: ["Inside the", "Wooden Cabinet"],
    summary: "Open eight chests and cupboards from museum collections. Follow hinges, shelves and panels to see how a case holds its shape and carries its contents.",
    description: "Explore eight historic wooden cabinets, chests and cupboards with museum photographs and interactive drawings of doors, lids, cases and supports.",
    specimens: cabinets, families: cabinetFamilies, draw: cabinetDiagram, theme: "cabinets", color: "#55352b", hint: "Try oak or display",
    collection: "The cabinet collection", compare: "Compare two cases",
    compareIntro: "Open lids and doors, then compare their sweep, fixed storage and bearing points.",
    pair: ["dutch-marquetry-cabinet", "oak-and-chestnut-chest"], reading: "Read a cabinet from the outside in",
    movementLabel: "Access", movement: "Access illustrates opening axes and representative compartments. Check each object's notes for details visible in the collection record.",
    lessons: [
      ["Separate the case from the face", "Follow the side, back and bottom around a door opening. A loose door can sag while a distorted case can move several openings together.", "/cabinet-studio/", "Explore Cabinet Studio"],
      ["Find the moving envelope", "A tall door sweeps sideways. A lid needs room above and behind the case. Follow the farthest moving edge, then compare it with the nearby walls and other furniture.", "/door-installation/", "Explore door fitting"],
      ["Follow the shelves to the floor", "Stored objects load shelves and bottom panels first. The case transfers that load to the floor through continuous uprights, short feet or a separate open stand."],
    ],
  },
  {
    route: atlas + "beds/", label: "Beds and daybeds", title: "Inside the Wooden Bed", heading: ["Inside the", "Wooden Bed"],
    summary: "Trace the support beneath eight beds, couches and cradles. Compare a woven surface, a rigid platform, a long rail and a canopy that never touches the frame.",
    description: "Inspect eight historic beds and daybeds with museum photos and interactive views of mattress bays, woven surfaces, frames and supports.",
    specimens: beds, families: bedFamilies, draw: bedDiagram, theme: "beds", color: "#3a445b", hint: "Try woven or canopy",
    collection: "The bed collection", compare: "Compare two resting surfaces",
    compareIntro: "Reveal the layer below the resting surface and follow it to the floor or its perimeter.",
    pair: ["chinese-rattan-couch", "egyptian-embalmers-bed"], reading: "Read a bed from its supports",
    movementLabel: "Foundation", movement: "Foundation traces the supporting layer or outlines its location when the museum view leaves the original construction unknown.",
    lessons: [
      ["Identify the deck", "A rigid board spans between supports. A flexible woven surface pulls on the perimeter. Follow the edge to see which members receive that force.", "/wood-mechanics/", "Explore bending and load paths"],
      ["Count the supports", "An extra leg changes the span of a long rail. A rocker changes its contact line as it tilts. Begin at the floor and trace each point upward."],
      ["Check the full footprint", "A headboard, storage dais or canopy may occupy different space from the mattress. Record each outline separately when planning where the piece fits.", "/furniture-fit/", "Explore furniture fitting"],
    ],
  },
  {
    route: atlas + "desks/", label: "Desks and drawers", title: "Inside the Wooden Desk", heading: ["Inside the", "Wooden Desk"],
    summary: "Make eight historic desks and drawer cases move. Compare the travel of drawer boxes, hinged writing fronts and a cylinder cover that rolls into its own case.",
    description: "See how eight museum desks and drawer cases work with photographs and interactive views of drawers, writing slides, rolltops, and drop fronts.",
    specimens: desks, families: deskFamilies, draw: deskDiagram, theme: "desks", color: "#314b45", hint: "Try walnut or writing",
    collection: "The desk and drawer collection", compare: "Compare two mechanisms",
    compareIntro: "Switch to Travel and compare what projects forward, what stays fixed and where each moving part bears.",
    pair: ["roentgen-cylinder-desk", "boston-slant-front-desk"], reading: "Follow the moving part",
    movementLabel: "Travel", movement: "Travel shows one representative position for each moving member. Drawer boxes and slides move linearly, while writing fronts pivot around a hinge.",
    lessons: [
      ["Find the moving edge", "Trace the shadow line around a drawer or front until it meets a fixed rail. Decorative divisions may continue across parts that move independently."],
      ["Follow the contact through travel", "A partly open drawer has less length bearing inside its case. A writing flap develops leverage outside its hinge. Check which surfaces carry the load in that position.", "/drawer-fit/", "Explore Drawer Fit Studio"],
      ["Read coupled motion separately", "A cylinder cover and its writing slide can clear different areas. Track each motion independently and look for how the parts share space within one case."],
    ],
  },
  {
    route: atlas + "screens/", label: "Screens and partitions", title: "Inside the Wooden Screen", heading: ["Inside the", "Wooden Screen"],
    summary: "Explore eight museum screens, from a twelve-leaf palace screen to a turned lattice. See where they bear and how a fold changes the space they occupy.",
    description: "Study eight folding screens, desk screens, hearth screens and architectural lattices with museum photographs, structure diagrams and an adjustable footprint comparison.",
    specimens: screens, families: screenFamilies, draw: screenDiagram, theme: "screens", color: "#493641", hint: "Try lacquer or Cairo",
    collection: "The screen collection", compare: "Compare two screen footprints",
    compareIntro: "Switch to Footprint, then move the angle slider to compare spans and front-to-back depth.",
    pair: ["japanese-hollyhocks-screen", "kangxi-palace-scene-screen"], reading: "Read a screen from its footprint",
    movementLabel: "Footprint", footprint: true,
    movement: "In plan, the gold line follows the panel and pale bars mark stand legs or feet. Folding diagrams use equal leaves, their centerlines and a common flat span for comparison. The ratios use each screen’s own flat width.",
    lessons: [
      ["Follow the folding line", "A fold changes the direction of a leaf without shortening that leaf. With more equal leaves dividing the same total flat width, the individual zigzags are shallower at the same angle."],
      ["Trace the fixed supports", "A stand carries its panel through an upright or a pair of rails. Look for the contact pattern below the decoration, then compare it with the footprint of a folding chain.", "/wood-mechanics/", "Explore load paths"],
      ["Separate sightline from span", "A turned lattice can preserve a visual boundary while leaving openings for light and air. A solid screen can close that view while still leaving an approach around its ends.", "/furniture-fit/", "Explore furniture fitting"],
    ],
  },
  ...supportVolumes,
  ...objectVolumes,
];

const routeFor = (volume, specimen) => volume.route + specimen.slug + "/";

const heroSizes = "(max-width: 740px) 92vw, (max-width: 1440px) 46vw, 610px";
const photoCandidates = (specimen) => `${photoFor(specimen, 384)} 384w, ${photoFor(specimen)} 768w`;

function photo(specimen, { hero = false, decorative = false, cover } = {}) {
  const sizes = hero ? heroSizes : "auto, (max-width: 740px) 45vw, (max-width: 1440px) 30vw, 420px";
  const priority = hero ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"';
  const img = `<img src="${photoFor(specimen)}" srcset="${photoCandidates(specimen)}" sizes="${sizes}" width="768" height="768" alt="${decorative ? "" : esc(specimen.title + " in The Metropolitan Museum of Art collection")}" ${priority} decoding="async">`;
  // Two-column phone cards are under 200 CSS pixels wide. Reuse the full
  // hero candidate for its own card to avoid downloading the image twice.
  if (hero || specimen === cover) return img;
  return `<picture><source media="(max-width: 440px)" srcset="${photoFor(specimen, 384)}">${img}</picture>`;
}

async function page({ volume, path, title, description, specimen, body, schema }) {
  const cover = specimen || volume.specimens[0];
  const url = SITE + path;
  const pageTitle = title + " | WoodCutTool";
  const series = volume.series || "furniture";
  const seriesLinks = [["furniture", atlas, "Furniture"], ["objects", objectVolumes[0].route, "Wooden objects and structures"]];
  const visibleVolumes = volumes.filter((entry) => (entry.series || "furniture") === series);
  const crumbs = [["Home", "/"], ["Learn", "/learn/"], [name, atlas]];
  if (volume.route !== atlas) crumbs.push([volume.label, volume.route]);
  if (specimen) crumbs.push([specimen.title, path]);
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="preload" as="image" type="image/webp" imagesrcset="${photoCandidates(cover)}" imagesizes="${heroSizes}" fetchpriority="high">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  ${ogTags({ title: pageTitle, description, canonical: url, type: specimen ? "article" : "website", image: SITE + photoFor(cover), imageWidth: 768, imageHeight: 768 })}
  <link rel="icon" href="/favicon.ico">
  <meta name="theme-color" content="${volume.color}">
  <link rel="stylesheet" href="/assets/workflow-shell.css">
  <link rel="stylesheet" href="/assets/furniture-anatomy.css">
  <script defer fetchpriority="low" src="/assets/furniture-anatomy.js"></script>${volume.footprint ? '\n  <script type="module" fetchpriority="low" src="/assets/furniture-anatomy-screens.js"></script>' : ""}
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", url, ...schema }).replaceAll("<", "\\u003c")}</script>
  ${breadcrumbJsonLd(crumbs)}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="fa fa-${volume.theme}${volume.tint ? ` fa-object-collection fa-tint-${volume.tint}` : ""}" tabindex="-1">
    <nav class="fa-wrap fa-crumb" aria-label="Breadcrumb">
      ${crumbs.slice(0, -1).map(([name, href]) => link(href, name)).join('<span aria-hidden="true">/</span>')}
      <span aria-hidden="true">/</span><span aria-current="page">${esc(crumbs.at(-1)[0])}</span>
    </nav>
    <nav class="fa-wrap fa-series" aria-label="Atlas series">
      ${seriesLinks.map(([key, href, label]) => `<a href="${href}"${key === series ? ' aria-current="location"' : ""}>${label}</a>`).join("\n      ")}
    </nav>
    <nav class="fa-wrap fa-volumes" aria-label="Atlas collections">
      ${visibleVolumes.map((entry) => `<a href="${entry.route}"${entry === volume ? ` aria-current="${specimen ? "location" : "page"}"` : ""}>${esc(entry.label)}</a>`).join("\n      ")}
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

function modes(volume) {
  return `<div class="fa-modes" data-fa-modes role="group" aria-label="Drawing view" hidden>
    <button type="button" data-fa-mode="assembled" aria-pressed="true">Assembled</button>
    <button type="button" data-fa-mode="exploded" aria-pressed="false">Exploded</button>
    <button type="button" data-fa-mode="load" aria-pressed="false">Forces</button>${volume.movement ? `\n    <button type="button" data-fa-mode="movement" aria-pressed="false">${esc(volume.movementLabel || "Movement")}</button>` : ""}
  </div>`;
}

function footprintControl(volume, specimen) {
  if (!volume.footprint || specimen?.model.panels === 1) return "";
  return `<div class="fa-footprint-controls">
      <label class="fa-field" for="fa-angle">Panel angle from straight <output for="fa-angle" data-fa-angle-value>${defaultFoldAngle}°</output></label>
      <input id="fa-angle" type="range" min="0" max="${maxFoldAngle}" value="${defaultFoldAngle}" step="1" data-fa-angle>
      <p data-fa-fixed-hint hidden>Choose a folding screen to change the angle.</p>
    </div>`;
}

function diagramPanel(volume, specimen, withLink = true) {
  return `<article class="fa-model" data-fa-model data-mode="assembled">
    <h3>${withLink ? link(routeFor(volume, specimen), specimen.title) : esc(specimen.title)}</h3>
    ${volume.draw(specimen.model)}
    <div class="fa-parts" data-fa-parts role="group" aria-label="Highlight parts of ${esc(specimen.title)}" hidden>
      ${Object.entries(specimen.parts).map(([key, [label]]) => `<button type="button" data-fa-part="${key}" aria-pressed="false">${esc(label)}</button>`).join("")}
    </div>
    <p class="fa-model-note" data-fa-note aria-live="polite">${esc(specimen.summary)}</p>
    <dl class="fa-model-source">
      ${Object.entries(specimen.parts).map(([key, [label, detail]]) => `<dt>${esc(label)}</dt><dd data-note="${key}">${esc(detail)}</dd>`).join("")}
      <dt>Force path</dt><dd data-note="load">${esc(specimen.load)}</dd>${specimen.movement ? `\n      <dt>${esc(volume.movementLabel || "Movement")}</dt><dd data-note="movement">${esc(specimen.movement)}</dd>` : ""}
    </dl>
  </article>`;
}

function card(volume, specimen, cover) {
  const item = objectFor(specimen);
  const family = volume.families[specimen.family];
  return `<article class="fa-card" data-fa-card="${specimen.family}" data-fa-keywords="${esc([specimen.title, item.culture, item.medium, specimen.summary, family].join(" "))}">
    <a href="${routeFor(volume, specimen)}">
      ${photo(specimen, { decorative: true, cover })}
      <div class="fa-card-copy"><span>${esc(item.date)} · ${esc(family)}</span><h3>${esc(specimen.title)}</h3><p>${esc(specimen.summary)}</p></div>
    </a>
  </article>`;
}

function picker(volume, id, label, selected) {
  return `<label class="fa-field">${label}<select data-fa-picker="${id}">${volume.specimens.map((specimen) => `<option value="${specimen.slug}"${specimen === selected ? " selected" : ""}>${esc(specimen.title)}</option>`).join("")}</select></label>`;
}

function hub(volume, pair) {
  const hero = volume.specimens[0];
  const heroObject = objectFor(hero);
  return `
    <section class="fa-hero">
      <div class="fa-wrap fa-hero-grid">
        <div class="fa-hero-copy">
          <p class="fa-kicker">Furniture Anatomy Atlas</p>
          <h1>${volume.heading.map(esc).join("<br>")}</h1>
          <p>${esc(volume.summary)}</p>
          <div class="fa-actions"><a class="fa-button" href="#collection">Explore the collection <span aria-hidden="true">↓</span></a><a href="#compare">Compare structures <span aria-hidden="true">↗</span></a></div>
        </div>
        <figure>
          <div class="fa-hero-photo">${photo(hero, { hero: true })}</div>
          <figcaption>${link(routeFor(volume, hero), hero.title)} <span>${esc(heroObject.date)} · The Met</span></figcaption>
        </figure>
      </div>
    </section>
    <section class="fa-wrap fa-section" id="collection" aria-labelledby="collection-title">
      <div class="fa-section-head">
        <div><h2 id="collection-title">${esc(volume.collection)}</h2><p>Browse by construction or search by name, material or place.</p></div>
        <div class="fa-filters" data-fa-filters hidden>
          <label class="fa-field">Search the collection<input data-fa-search type="search" placeholder="${esc(volume.hint)}"></label>
          <label class="fa-field">Construction<select data-fa-family><option value="">All constructions</option>${Object.entries(volume.families).map(([key, label]) => `<option value="${key}">${esc(label)}</option>`).join("")}</select></label>
        </div>
      </div>
      <p class="fa-results" data-fa-results role="status" hidden></p>
      <div class="fa-cards">${volume.specimens.map((specimen) => card(volume, specimen, hero)).join("")}</div>
    </section>
    <section class="fa-workbench" id="compare" data-fa-workbench aria-labelledby="compare-title">
      <div class="fa-wrap fa-section">
        <div class="fa-section-head">
          <div><h2 id="compare-title">${esc(volume.compare)}</h2><p>${esc(volume.compareIntro)}</p></div>
          ${modes(volume)}
        </div>
        ${footprintControl(volume)}
        <div class="fa-compare">
          <div class="fa-side"><div data-fa-controls hidden>${picker(volume, "left", "Left specimen", pair[0])}</div><div data-fa-slot="left">${diagramPanel(volume, pair[0])}</div></div>
          <div class="fa-side"><div data-fa-controls hidden>${picker(volume, "right", "Right specimen", pair[1])}</div><div data-fa-slot="right">${diagramPanel(volume, pair[1])}</div></div>
        </div>
        <p class="fa-method">${note}${volume.movement ? " " + esc(volume.movement) : ""}</p>
        ${volume.specimens.map((specimen) => `<template id="fa-model-${specimen.slug}">${diagramPanel(volume, specimen)}</template>`).join("\n        ")}
      </div>
    </section>
    <section class="fa-wrap fa-section fa-reading" aria-labelledby="reading-title">
      <h2 id="reading-title">${esc(volume.reading)}</h2>
      ${volume.lessons.map(([title, description, href, label]) => `<div><h3>${esc(title)}</h3><p>${esc(description)}</p>${href ? `<p>${link(href, label)}</p>` : ""}</div>`).join("\n      ")}
    </section>`;
}

function detail(volume, specimen) {
  const item = objectFor(specimen);
  const peers = volume.specimens.filter((candidate) => candidate !== specimen && candidate.family === specimen.family);
  if (peers.length < 2) {
    peers.push(...volume.specimens.filter((candidate) => candidate !== specimen && candidate.family !== specimen.family).slice(0, 2 - peers.length));
  }
  return `
    <header class="fa-wrap fa-specimen-head">
      <p class="fa-kicker">${esc(volume.families[specimen.family])}</p>
      <h1>${esc(specimen.title)}</h1>
      <p class="fa-deck">${esc(specimen.summary)}</p>
      <p class="fa-byline">By ${link("/about/", "WoodCutTool editorial team")}</p>
    </header>
    <section class="fa-wrap fa-specimen">
      <figure class="fa-object">
        ${photo(specimen, { hero: true })}
        <figcaption>${esc(item.title)} · The Metropolitan Museum of Art · ${esc(item.accession)} · Public Domain. ${link(met + specimen.object, "View collection record")}</figcaption>
      </figure>
      <div>
        <dl class="fa-facts">
          <dt>Date</dt><dd>${esc(item.date)}</dd>
          <dt>Culture</dt><dd>${esc(item.culture)}</dd>
          <dt>Materials</dt><dd>${esc(item.medium)}</dd>
        </dl>
        <h2>What to look for</h2>
        <p>${esc(specimen.clue)}</p>
        <a class="fa-button" href="${volume.route}?left=${specimen.slug}#compare">Compare this specimen <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section class="fa-workbench" data-fa-workbench aria-labelledby="study-title">
      <div class="fa-wrap fa-section">
        <div class="fa-section-head"><h2 id="study-title">Study the structure</h2>${modes(volume)}</div>
        ${footprintControl(volume, specimen)}
        <div class="fa-study">
          ${diagramPanel(volume, specimen, false)}
          <div class="fa-annotations">
            ${Object.values(specimen.parts).map(([label, description]) => `<h3>${esc(label)}</h3><p>${esc(description)}</p>`).join("")}
            <h3>Follow the force</h3><p>${esc(specimen.load)}</p>${specimen.movement ? `\n            <h3>${esc(volume.movementLabel || "Read the movement")}</h3><p>${esc(specimen.movement)}</p>` : ""}
          </div>
        </div>
        <p class="fa-method">${note} The photograph and object details come from the museum. The diagram is an editorial interpretation of the construction type.</p>
      </div>
    </section>
    <section class="fa-wrap fa-section" aria-labelledby="related-title">
      <div class="fa-section-head"><div><h2 id="related-title">Keep looking</h2><p>${link(specimen.related, "Explore the related woodworking reference")} or ${link(volume.route + "#collection", "return to " + volume.collection.toLowerCase())}.</p></div></div>
      <div class="fa-cards">${peers.slice(0, 3).map((peer) => card(volume, peer)).join("")}</div>
    </section>`;
}

const seen = new Set();
for (const volume of volumes) {
  const pair = volume.pair.map((slug) => volume.specimens.find((specimen) => specimen.slug === slug));
  if (pair.some((specimen) => !specimen)) throw new Error("Missing default comparison in " + volume.route);
  for (const specimen of volume.specimens) {
    const item = objectFor(specimen);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(specimen.slug) || seen.has(specimen.slug) || !specimen.model
        || !volume.families[specimen.family] || !item || item.license !== "Public Domain"
        || Boolean(specimen.movement) !== Boolean(volume.movement)) {
      throw new Error("Invalid furniture specimen " + specimen.slug);
    }
    seen.add(specimen.slug);
    await access(resolve(root, "." + specimen.related, "index.html"));
    await Promise.all([384, 768].map((size) => access(resolve(root, "." + photoFor(specimen, size)))));
  }
  await page({ volume, path: volume.route, title: name + " – " + volume.title, description: volume.description,
    body: hub(volume, pair),
    schema: { "@type": "CollectionPage", name: volume.route === atlas ? name : volume.title, description: volume.description, inLanguage: "en", isPartOf: { "@type": "WebSite", name: "WoodCutTool", url: SITE }, mainEntity: { "@type": "ItemList", itemListElement: volume.specimens.map((specimen, index) => ({ "@type": "ListItem", position: index + 1, name: specimen.title, url: SITE + routeFor(volume, specimen) })) } },
  });
  for (const specimen of volume.specimens) {
    const path = routeFor(volume, specimen);
    await page({ volume, path, title: specimen.title + " structure", description: specimen.summary, specimen,
      body: detail(volume, specimen),
      schema: { "@type": "Article", headline: specimen.title + " structure", description: specimen.summary, image: SITE + photoFor(specimen), datePublished: volume.published || published, dateModified: volume.published || published, author: editor, publisher: editor, inLanguage: "en", isPartOf: { "@id": SITE + volume.route }, citation: met + specimen.object, mainEntityOfPage: SITE + path },
    });
  }
}
console.log(`Generated the furniture anatomy atlas with ${seen.size} specimens in ${volumes.length} collections.`);
