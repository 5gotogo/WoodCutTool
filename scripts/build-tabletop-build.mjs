import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { guides } from "../data/tabletop-build-guides.mjs";

const root = resolve(import.meta.dirname, "..");
const origin = "https://woodcuttool.com";
const base = "/tabletop-build/";
const column = "Tabletop Build";
const date = "2026-11-29";
const author = { "@type": "Organization", name: "WoodCutTool editorial team", url: origin + "/about/" };
const image = "/assets/images/tabletop-board-layout.webp";
const imageSmall = "/assets/images/tabletop-board-layout-480.webp";
const srcset = `${imageSmall} 480w, ${image} 960w`;
const sizes = "(max-width: 760px) calc(100vw - 32px), (max-width: 1200px) 46vw, 550px";
const guideRoute = ({ slug }) => `${base}${slug}/`;

function escape(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function links(items) {
  return `<ul>${items.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join("")}</ul>`;
}

function cards(items) {
  return `<div class="tb-guide-grid">${items.map((guide) => `<a class="tb-guide-card" href="${guideRoute(guide)}">
    <h3>${escape(guide.title)}</h3>
    <p>${escape(guide.description)}</p>
  </a>`).join("")}</div>`;
}

async function writePage({ title, description, body, guide }) {
  const route = guide ? guideRoute(guide) : base;
  const url = origin + route;
  const breadcrumbs = [["Home", "/"], ["Woodworking tools", "/tools/woodworking/"], [column, base]];
  if (guide) breadcrumbs.push([title, route]);

  const page = guide ? {
    "@type": "Article", headline: title, description, url, image: origin + image, author,
    datePublished: date, dateModified: date, citation: guide.sources.map(([, href]) => href),
  } : {
    "@type": "CollectionPage", name: column, description, url,
    mainEntity: { "@type": "WebApplication", name: "Tabletop Blank Planner", url: url + "#planner", applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    hasPart: guides.map((item) => ({ "@type": "WebPage", name: item.title, url: origin + guideRoute(item) })),
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [page, {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(([name, path], index) => ({
        "@type": "ListItem", position: index + 1, name, item: origin + path,
      })),
    }],
  };

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)} | WoodCutTool</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${guide ? "article" : "website"}">
  <meta property="og:site_name" content="WoodCutTool">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin + image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${origin + image}">
  <meta name="theme-color" content="#152d29">
  <link rel="icon" href="/favicon.ico">
  ${guide ? "" : `<link rel="preload" as="image" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`}
  <link rel="stylesheet" href="/assets/workflow-shell.css">
  <link rel="stylesheet" href="/assets/tabletop-build.css">
  ${guide ? "" : '<script type="module" src="/assets/tabletop-build.js"></script>'}
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="tb-page${guide ? " tb-guide" : ""}">
    <nav class="tb-crumb" aria-label="Breadcrumb">
      ${breadcrumbs.map(([name, path], index) => index === breadcrumbs.length - 1
        ? `<span aria-current="page">${escape(guide ? name : column)}</span>`
        : `<a href="${path}">${escape(name)}</a><span aria-hidden="true">/</span>`).join("")}
    </nav>
    ${body}
  </main>
  <div data-site-footer></div>
</body>
</html>
`;
  const directory = resolve(root, "." + route);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "index.html"), html.replace(/[ \t]+$/gm, ""));
}

const number = (name, label, value) => `<label>${label}
  <input type="number" name="${name}" inputmode="decimal" min="0" step="any" required${value === undefined ? "" : ` value="${value}"`}>
</label>`;

const hub = `<header class="tb-hero">
    <div class="tb-hero-copy">
      <h1>Tabletop Build</h1>
      <p>Lay out a solid-wood tabletop from the boards on your bench. Confirm the blank has enough width and a common clear length before you reach for the glue.</p>
      <div class="tb-actions">
        <a class="tb-button tb-button-light" href="#planner">Plan a tabletop blank</a>
        <a class="tb-button tb-button-outline" href="#guides">Read the field guides</a>
      </div>
    </div>
    <img src="${imageSmall}" srcset="${srcset}" sizes="${sizes}" width="960" height="720" fetchpriority="high"
      alt="Edge-jointed oak boards laid side by side on a workbench with a square and pencil">
  </header>
  <section class="tb-section" id="planner" aria-labelledby="tb-planner-heading">
    <div class="tb-section-head">
      <h2 id="tb-planner-heading">Tabletop Blank Planner</h2>
      <p>Enter the widths after jointing and the continuous usable lengths from one aligned reference end. Include the combined trim for both edges and for both ends.</p>
      <button class="tb-button tb-button-outline" type="button" data-tabletop-sample>Load example</button>
    </div>
    <noscript><p class="tb-panel">Enable JavaScript to use the planner. The field guides include a worked example you can follow by hand.</p></noscript>
    <div class="tb-planner">
      <div class="tb-editor">
        <form method="dialog" data-tabletop-target class="tb-panel">
          <h3>Finished top and trim</h3>
          <label>Units
            <select name="unit"><option value="in">Inches</option><option value="cm">Centimeters</option></select>
          </label>
          <div class="tb-field-grid">
            ${number("width", "Finished width", 30)}
            ${number("length", "Finished length", 60)}
            ${number("widthAllowance", "Total side trim", 1)}
            ${number("lengthAllowance", "Total end trim", 2)}
          </div>
        </form>
        <form method="dialog" data-tabletop-board class="tb-panel">
          <h3>Board measurements</h3>
          <label>Board label <input name="label" autocomplete="off" maxlength="80" required></label>
          <div class="tb-field-grid">
            ${number("width", "Jointed width")}
            ${number("length", "Usable length")}
          </div>
          <div class="tb-actions">
            <button class="tb-button" type="submit" data-tabletop-submit>Add board</button>
            <button class="tb-button tb-button-outline" type="button" data-tabletop-cancel hidden>Cancel edit</button>
          </div>
        </form>
      </div>
      <div class="tb-review tb-panel">
        <h3>Blank review</h3>
        <div data-tabletop-status aria-live="polite" aria-atomic="true"></div>
        <div data-tabletop-diagram></div>
        <p class="tb-note">Use the diagram to review board order. For scale, mark the actual trim lines on the dry-laid boards.</p>
      </div>
      <div class="tb-schedule tb-panel">
        <h3>Board schedule</h3>
        <p class="tb-note">Arrange the rows from left to right as viewed from the shared reference end.</p>
        <div data-tabletop-boards></div>
      </div>
      <div class="tb-controls">
        <div class="tb-actions">
          <button class="tb-button tb-button-outline" type="button" data-tabletop-reset>Reset planner</button>
          <button class="tb-button tb-button-outline" type="button" data-tabletop-print>Print schedule</button>
        </div>
        <p class="tb-note">Changes last until this page reloads. Print the schedule or save it as a PDF to keep a copy.</p>
        <p data-tabletop-message role="status"></p>
      </div>
    </div>
  </section>
  <section class="tb-section" id="guides" aria-labelledby="tb-guides-heading">
    <div class="tb-section-head">
      <h2 id="tb-guides-heading">From stock to tabletop</h2>
      <p>Follow the same five-board example through selection, blank sizing, final trimming and attachment.</p>
    </div>
    ${cards(guides)}
  </section>
  <section class="tb-section tb-next" aria-labelledby="tb-next-heading">
    <h2 id="tb-next-heading">Tools for the next bench decision</h2>
    ${links([
      ["Estimate rough-stock yield with Solid Wood Milling", "/solid-wood-milling/"],
      ["Rehearse clamp and adhesive timing with Glue-Up Planner", "/glue-up/"],
      ["Estimate cross-grain travel with Wood Movement Planner", "/wood-movement/"],
      ["Compare how historic tables support their tops", "/furniture-anatomy/tables/"],
    ])}
  </section>`;

await writePage({
  title: "Tabletop Build and Glue-Up Blank Planner",
  description: "Plan an edge-glued solid-wood tabletop. Add and arrange measured boards, check blank sizes and trim allowances, and use four bench guides.",
  body: hub,
});

for (const guide of guides) {
  const body = `<article>
    <header class="tb-article-head">
      <h1>${escape(guide.title)}</h1>
      <p>${escape(guide.intro)}</p>
      <p class="tb-byline">By <a href="/about/">${author.name}</a> · <time datetime="${date}">November 29, 2026</time></p>
    </header>
    <div class="tb-article-layout">
      <nav class="tb-panel tb-contents" aria-labelledby="tb-contents-title">
        <h2 id="tb-contents-title">On this page</h2>
        ${links([...guide.sections.map(({ id, title }) => [title, `#${id}`]), ["Sources", "#sources"]])}
      </nav>
      <div class="tb-article-body">
        ${guide.sections.map(({ id, title, paragraphs, list }) => `<section id="${escape(id)}">
          <h2>${escape(title)}</h2>
          ${paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join("\n          ")}
          ${list?.length ? `<ul>${list.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>` : ""}
        </section>`).join("\n        ")}
        <section id="sources"><h2>Sources</h2>${links(guide.sources)}</section>
        <section><h2>Related tools and references</h2>${links(guide.related)}</section>
        <a class="tb-button" href="${base}#planner">Open the blank planner</a>
      </div>
    </div>
  </article>
  <section class="tb-section" aria-labelledby="tb-more-guides">
    <h2 id="tb-more-guides">More Tabletop Build guides</h2>
    ${cards(guides.filter((item) => item !== guide))}
  </section>`;
  await writePage({ title: guide.title, description: guide.description, body, guide });
}

console.log(`Built Tabletop Build and ${guides.length} field guides.`);
