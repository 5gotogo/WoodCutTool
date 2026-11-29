import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { calculateLayout, layoutCsv, sampleProject } from "../assets/veneer-layout-core.js";
import { guides } from "../data/veneer-layout-guides.mjs";

const root = resolve(import.meta.dirname, "..");
const origin = "https://woodcuttool.com";
const base = "/veneer-layout/";
const column = "Veneer Layout Studio";
const date = "2026-11-29";
const author = { "@type": "Organization", name: "WoodCutTool editorial team", url: origin + "/about/" };
const image = "/assets/images/veneer-bookmatch.webp";
const small = "/assets/images/veneer-bookmatch-480.webp";
const srcset = `${small} 480w, ${image} 960w`;
const sizes = "(max-width: 700px) calc(100vw - 32px), (max-width: 1200px) 48vw, 550px";
const routeFor = ({ slug }) => `${base}${slug}/`;
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const linkList = (items) => `<ul>${items.map(([name, href]) => `<li><a href="${escape(href)}">${escape(name)}</a></li>`).join("")}</ul>`;
const guideCards = (items) => `<div class="vl-guide-grid">${items.map((item) => `<a href="${routeFor(item)}">
      <h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>
    </a>`).join("")}</div>`;

async function writePage({ title, description, body, guide }) {
  const route = guide ? routeFor(guide) : base;
  const url = origin + route;
  const trail = [["Home", "/"], ["Woodworking tools", "/tools/woodworking/"], [column, base]];
  if (guide) trail.push([title, route]);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [guide ? {
      "@type": "Article", headline: title, description, url, author, image: origin + image,
      datePublished: date, dateModified: date, citation: guide.sources.map(([, href]) => href),
    } : {
      "@type": "CollectionPage", name: column, description, url,
      hasPart: guides.map((item) => ({ "@type": "WebPage", name: item.title, url: origin + routeFor(item) })),
      mainEntity: {
        "@type": "WebApplication", name: "Veneer Face Planner", url: url + "#planner",
        applicationCategory: "UtilitiesApplication", operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    }, {
      "@type": "BreadcrumbList",
      itemListElement: trail.map(([name, path], index) => ({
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
  <meta name="theme-color" content="#332019">
  <link rel="icon" href="/favicon.ico">
  ${guide ? "" : `<link rel="preload" as="image" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`}
  <link rel="stylesheet" href="/assets/workflow-shell.css">
  <link rel="stylesheet" href="/assets/veneer-layout.css">
  ${guide ? "" : '<script type="module" src="/assets/veneer-layout.js"></script>'}
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-site-header></div>
  <main id="main" class="vl-page${guide ? " vl-guide" : ""}">
    <nav class="vl-crumb" aria-label="Breadcrumb">
      ${trail.map(([name, path], index) => index === trail.length - 1
        ? `<span aria-current="page">${escape(name)}</span>`
        : `<a href="${path}">${escape(name)}</a><span aria-hidden="true">/</span>`).join("")}
    </nav>
    ${body}
  </main>
  <div data-site-footer></div>
</body>
</html>`;
  const directory = resolve(root, "." + route);
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, "index.html"), html.replace(/[ \t]+$/gm, "") + "\n");
}

const numeric = (name, label) => `<label>${label}<input type="number" min="0" step="any" inputmode="decimal" name="${name}"></label>`;
const sampleLink = `<a href="${base}sample-layout.csv" download>Download the walnut example CSV</a>`;
const hub = `<header class="vl-hero">
      <div>
        <h1>Veneer Layout Studio</h1>
        <p>Arrange measured veneer leaves, choose which face shows, and see where the seams and trim lines land before pressing a flat panel.</p>
        <div class="vl-actions"><a class="vl-button" href="#planner">Plan a veneer face</a><a class="vl-button vl-secondary" href="#guides">Read the field guides</a></div>
      </div>
      <img src="${small}" srcset="${srcset}" sizes="${sizes}" width="960" height="720" fetchpriority="high"
        alt="Four walnut veneer leaves laid side by side with a mirrored grain pattern at the center seam">
    </header>
    <section class="vl-section" id="planner" aria-labelledby="vl-planner-title">
      <div class="vl-section-head">
        <h2 id="vl-planner-title">Veneer Face Planner</h2>
        <p>Use continuous, joint-ready rectangles and align their usable lengths at one reference end. Enter the trim you want to keep at each edge. Confirm the actual dry layout before preparing the press stack.</p>
      </div>
      <noscript><p>The live planner requires JavaScript. Follow the field guides and use the sample CSV to check the layout by hand.</p></noscript>
      <div data-veneer-app hidden>
        <div class="vl-planner-grid">
          <form class="vl-panel" data-veneer-settings>
            <h3>Finished panel and trim</h3>
            <div class="vl-fields">
              <label>Units<select name="unit"><option value="mm">Millimeters</option><option value="in">Inches</option></select></label>
              <label>Leaf match<select name="match"><option value="book">Book match</option><option value="slip">Slip match</option></select></label>
              ${numeric("width", "Finished width")}
              ${numeric("length", "Finished length")}
              ${numeric("sideTrim", "Trim per side")}
              ${numeric("endTrim", "Trim per end")}
              <label class="vl-full">Finished width placement<select name="seam"></select></label>
            </div>
            <p class="vl-note">The reference end is offset by the entered end trim. A centered seam stays centered even when the leaf widths differ.</p>
          </form>
          <section id="vl-review" class="vl-panel vl-review" aria-labelledby="vl-review-title">
            <h3 id="vl-review-title">Coverage and seam positions</h3>
            <p class="vl-verdict" data-veneer-verdict role="status"></p>
            <div data-veneer-review></div>
            <div class="vl-actions vl-export">
              <button type="button" class="vl-button" data-action="export">Download schedule CSV</button>
              <button type="button" class="vl-button vl-secondary" data-action="print">Print layout</button>
            </div>
            <p class="vl-note vl-export" data-veneer-storage>Edits are stored in this browser.</p>
          </section>
          <section class="vl-panel vl-leaf-panel" aria-labelledby="vl-leaves-title">
            <h3 id="vl-leaves-title">Leaf order</h3>
            <p class="vl-note">Enter the face left to right, up to 24 leaves. Each leaf keeps its reference end at the top when flipped.</p>
            <div data-veneer-leaves></div>
            <div class="vl-actions">
              <button type="button" class="vl-button" data-action="add">Add leaf</button>
              <button type="button" class="vl-button vl-secondary" data-action="sample">Reload walnut example</button>
              <a href="#vl-review">Review coverage</a>
            </div>
          </section>
        </div>
      </div>
      <p class="vl-sample">${sampleLink}</p>
    </section>
    <section class="vl-section" id="guides" aria-labelledby="vl-guides-title">
      <div class="vl-section-head">
        <h2 id="vl-guides-title">From flitch to pressed panel</h2>
        <p>Follow a four-leaf walnut panel from first measurements to the inspection before final trimming.</p>
      </div>
      ${guideCards(guides)}
    </section>
    <section class="vl-section vl-panel" aria-labelledby="vl-related-title">
      <h2 id="vl-related-title">Continue the panel workflow</h2>
      ${linkList([
        ["Rehearse adhesive timing with Glue-Up Planner", "/glue-up/"],
        ["Check materials and sample boards with Finishing Planner", "/finishing-planner/"],
        ["Plan replacement fronts with Cabinet Refacing", "/cabinet-refacing/"],
      ])}
    </section>`;

await writePage({
  title: "Veneer Layout Studio and Face Planner",
  description: "Arrange measured wood veneer leaves, compare book and slip matching, center a seam, check edge trim, and export a printable face schedule.",
  body: hub,
});

for (const guide of guides) {
  const body = `<article>
      <header class="vl-article-head">
        <h1>${escape(guide.title)}</h1>
        <p>${escape(guide.intro)}</p>
        <p class="vl-byline">By <a href="/about/">${author.name}</a> · <time datetime="${date}">November 29, 2026</time></p>
      </header>
      <div class="vl-article-layout">
        <div class="vl-article-body">
          ${guide.sections.map(([heading, copy]) => `<section><h2>${escape(heading)}</h2><p>${escape(copy)}</p></section>`).join("\n          ")}
          <aside class="vl-stop"><h2>When to pause</h2><p>${escape(guide.stop)}</p></aside>
          <section><h2>Sources</h2>${linkList(guide.sources)}</section>
          <section><h2>Related tools and guides</h2>${linkList(guide.related)}</section>
        </div>
        <aside class="vl-panel vl-article-action">
          <h2>Work through the walnut example</h2>
          <a class="vl-button" href="${base}#planner">Open the veneer planner</a>
          <p>${sampleLink}</p>
        </aside>
      </div>
    </article>
    <section class="vl-section" aria-labelledby="vl-more-title">
      <h2 id="vl-more-title">More veneer field guides</h2>
      ${guideCards(guides.filter((item) => item !== guide))}
    </section>`;
  await writePage({ title: guide.title, description: guide.description, body, guide });
}

const sample = sampleProject();
await writeFile(resolve(root, "." + base, "sample-layout.csv"), layoutCsv(sample, calculateLayout(sample)).replaceAll("\r\n", "\n"));
console.log(`Built ${column}, ${guides.length} field guides, and the sample CSV.`);
