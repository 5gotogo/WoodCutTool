import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";

import { profile, samplePanel, evidenceText, exampleText } from "./wood-profile.mjs";
import { woodNames } from "./wood-names.mjs";
import { woodSpeciesEditorial } from "./wood-species-editorial.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://woodcuttool.com";
const version = "20260708-wood-species";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const species = woodNames.map(profile);

if (species.length !== 200) {
  throw new Error(`Expected 200 wood species, got ${species.length}.`);
}

const relatedSpeciesBySlug = new Map();
// Compare neighboring names in the original editorial order. Numeric sorting
// would force unknown readings into the same bucket as the lightest woods.
for (const [index, wood] of species.entries()) {
  const start = Math.max(0, Math.min(index - 2, species.length - 5));
  relatedSpeciesBySlug.set(wood.slug, species.slice(start, start + 5).filter(other => other !== wood));
}

function head({ title, description, canonical, ogType = "website" }) {
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  ${ogTags({ title, description, canonical, type: ogType })}
  <link rel="icon" href="/favicon.ico?v=rounded-mask-20260619" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png?v=rounded-mask-20260619">
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png?v=rounded-mask-20260619">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png?v=rounded-mask-20260619">
  <link rel="manifest" href="/site.webmanifest?v=rounded-mask-20260619">
  <meta name="theme-color" content="#e8d9b4">
  <link rel="stylesheet" href="/assets/styles.css">
  ${ogType === "article" ? `<style data-stock-style>
    .stock-measure[hidden]{display:none}
    .section.stock-measure{width:min(calc(100% - 32px),1104px);margin-inline:auto}
    #weight-check{scroll-margin-top:calc(var(--site-header-height,95px) + 12px)}
    .stock-measure fieldset{min-width:0;padding:14px 0;border:0;margin:14px 0 0}
    .stock-measure legend{font-size:1.08rem;font-weight:700;padding:0}
    .stock-measure fieldset>div{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr))}
    .stock-measure label{display:block;color:var(--ink);font-size:.93rem;font-weight:600;min-width:0}
    .stock-measure select,.stock-measure input{display:block;max-width:100%;background:white;color:#1e2a23;border:1px solid #a6afa1;font-size:16px;padding:8px 10px;min-height:44px;border-radius:6px;margin-top:6px}
    .stock-measure input{width:100%}
    .stock-measure output{display:block;padding:16px;background:#edf4ea;color:#21462e;border-radius:8px;line-height:1.6;overflow-wrap:anywhere}
    .wood-facts-grid div{min-width:0;overflow-wrap:anywhere}
  </style>` : ""}
  <script defer src="/assets/content-page.js"></script>
</head>`;
}

function header() {
  return `<div data-site-header></div>`;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-inner"><div class="footer-main"><a class="footer-brand" href="/"><span class="brand-mark">W</span><span>WoodCutTool</span></a><nav class="footer-links footer-primary" aria-label="Footer navigation"><a href="/wood/">Wood species</a><a href="/wood-weight-calculator/">Wood weight</a><a href="/board-foot-calculator/">Board foot</a><a href="/material-cost-calculator/">Material cost</a><a href="/tools/">Tools</a><a href="/blog/">Blogs</a></nav></div><div class="footer-bottom"><p class="muted"><span>© 2026 WoodCutTool.</span> <span>All rights reserved.</span></p><nav class="footer-links footer-legal" aria-label="Legal navigation"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a><a href="/disclaimer/">Disclaimer</a><a href="/sitemap.xml">Sitemap</a></nav></div></div></footer>`;
}

function itemListJsonLd() {
  return `<script type="application/ld+json">
${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/wood/#collection`,
  name: "Wood Species Library",
  url: `${siteUrl}/wood/`,
  description: "Compare wood names, published density and side hardness readings, and check the weight of your own sample.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: species.length,
    itemListElement: species.map((wood) => ({
      "@type": "ListItem",
      position: wood.position,
      name: wood.name,
      url: `${siteUrl}/wood/${wood.slug}/`
    }))
  }
}, null, 2)}
</script>`;
}

function indexPage() {
  const title = "Wood Species Library: 200 Names & Weight Estimates";
  const description = "Look up 200 wood names, check available USDA references for density and Janka hardness, or estimate the weight of a part from a measured offcut.";
  const canonical = `${siteUrl}/wood/`;
  const groups = [...new Set(species.map((wood) => wood.group))].sort();
  const prices = [...new Set(species.map((wood) => wood.price))].sort();
  const rows = species.map((wood) => `<tr class="wood-row" data-name="${escapeHtml(wood.name.toLowerCase())}" data-reference="${escapeHtml(wood.evidence?.label.toLowerCase() || "")}" data-group="${escapeHtml(wood.group)}" data-price="${escapeHtml(wood.price)}">
              <td><a href="/wood/${wood.slug}/">${escapeHtml(wood.name)}</a></td>
              <td>${escapeHtml(wood.group)}</td>
              <td>${wood.density}</td>
              <td>${wood.evidence?.pounds ? wood.metric : "—"}</td>
              <td>${wood.janka}</td>
              <td>${escapeHtml(wood.price)}</td>
              <td>${wood.evidence ? escapeHtml(wood.evidence.label) + " · " + wood.evidence.condition : "Confirm stock"}</td>
            </tr>`).join("\n");
  const featured = species.slice(0, 10).map((wood) => `<a href="/wood/${wood.slug}/">${escapeHtml(wood.name)}</a>`).join("");

  return `<!doctype html>
<html lang="en">
${head({ title, description, canonical })}
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Tools")}
  <main id="main" class="wood-library-page">
    <section class="page-hero wood-library-hero">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / Wood Species Library</p>
      <p class="eyebrow">Wood Species Library</p>
      <h1>Wood Species Library</h1>
      <p class="lead">Look up a wood name, compare the available USDA references or weigh a sample to estimate your finished parts. Each profile identifies the material behind the numbers.</p>
      <div class="hero-actions"><a class="button" href="/wood/oak/">Start with oak</a><a class="button secondary" href="/wood-weight-calculator/">Use weight calculator</a></div>
      <div class="wood-stats" aria-label="Wood library stats">
        <div><strong>200</strong><span>wood names</span></div>
        <div><strong>Density</strong><span>lb/ft³ and kg/m³</span></div>
        <div><strong>Janka</strong><span>dry side hardness</span></div>
      </div>
    </section>

    <section class="section">
      <div class="section-heading compact"><p class="eyebrow">Common woods</p><h2>Start with familiar species.</h2><p>Choose a species to check its properties and find tools for your project.</p></div>
      <div class="wood-featured-links">${featured}</div>
    </section>

    <section class="section">
      <div class="section-heading compact"><p class="eyebrow">Search the library</p><h2>Compare 200 wood names.</h2><p>Check the named reference and moisture condition before comparing densities. A missing value means no matching test is listed here. Budget labels are rough estimates. Ask for a current quote.</p></div>
      <div class="wood-filter-bar" role="search">
        <label>Search wood
          <input id="wood-search" type="search" placeholder="Oak, walnut, teak, maple..." autocomplete="off">
        </label>
        <label>Wood group
          <select id="wood-group">
            <option value="">All groups</option>
            ${groups.map((group) => `<option value="${escapeHtml(group)}">${escapeHtml(group)}</option>`).join("")}
          </select>
        </label>
        <label>Budget label
          <select id="wood-price">
            <option value="">All prices</option>
            ${prices.map((price) => `<option value="${escapeHtml(price)}">${escapeHtml(price)}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="wood-count" id="wood-count">${species.length} species shown</p>
      <div class="table-scroll">
        <table class="wood-species-table">
          <thead><tr><th>Wood</th><th>Group</th><th>Density</th><th>Metric density</th><th>Janka</th><th>Budget</th><th>Reference and condition</th></tr></thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section related-tools-guides wood-page-section">
      <p class="eyebrow">Related tools</p>
      <h2>Turn species choice into a build plan.</h2>
      <div class="related-grid">
        <a href="/wood-movement/"><span>Solid wood</span><strong>Wood Movement Planner</strong><em>Estimate seasonal widths and fixed-opening clearance from documented moisture inputs.</em></a>
        <a href="/wood-movement/read-grain-and-coefficients/"><span>Field guide</span><strong>Read the width direction</strong><em>Match the measured dimension to radial or tangential movement.</em></a>
        <a href="/wood-movement/moisture-readings-and-service-range/"><span>Field guide</span><strong>Record the moisture scenario</strong><em>Retain current wood readings and service endpoint evidence.</em></a>
        <a href="/wood-movement/clearance-and-attachment-review/"><span>Field guide</span><strong>Review installation space</strong><em>Separate total clearance, reserve and edge displacement.</em></a>
        <a href="/wood-weight-calculator/"><span>Calculator</span><strong>Wood weight calculator</strong><em>Use density to estimate board or panel weight.</em></a>
        <a href="/board-foot-calculator/"><span>Calculator</span><strong>Board foot calculator</strong><em>Estimate hardwood volume and buying cost.</em></a>
        <a href="/material-cost-calculator/"><span>Calculator</span><strong>Material cost calculator</strong><em>Turn species choice into a project budget.</em></a>
        <a href="/apps/cutlist/"><span>App</span><strong>CutList Optimizer</strong><em>Save cut lists, kerf settings, and PDF exports.</em></a>
        <a href="/blog/common-wood-species-and-uses/"><span>Blog</span><strong>Common wood species and uses</strong><em>Read the broader species selection guide.</em></a>
      </div>
    </section>
  </main>
  ${footer()}
  ${itemListJsonLd()}
  ${breadcrumbJsonLd([["Home", "/"], ["Tools", "/tools/"], ["Wood Species Library", "/wood/"]])}
  <script>
    (() => {
      const search = document.getElementById("wood-search");
      const group = document.getElementById("wood-group");
      const price = document.getElementById("wood-price");
      const rows = [...document.querySelectorAll(".wood-row")];
      const count = document.getElementById("wood-count");
      const apply = () => {
        const q = search.value.trim().toLowerCase();
        let visible = 0;
        for (const row of rows) {
          const ok = (!q || row.dataset.name.includes(q) || row.dataset.reference.includes(q)) &&
            (!group.value || row.dataset.group === group.value) &&
            (!price.value || row.dataset.price === price.value);
          row.hidden = !ok;
          if (ok) visible += 1;
        }
        count.textContent = visible + " species shown";
      };
      search.addEventListener("input", apply);
      group.addEventListener("change", apply);
      price.addEventListener("change", apply);
    })();
  </script>
</body>
</html>`;
}

function speciesJsonLd(wood, title, description, questions) {
  const page = `${siteUrl}/wood/${wood.slug}/`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${page}#article`, headline: title,
        name: `${wood.name} ${wood.name === "Baltic Birch" ? "Plywood" : "Wood"}`, url: page, description, inLanguage: "en",
        about: { "@type": "Thing", name: wood.name },
        author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: `${siteUrl}/about/` },
        publisher: { "@type": "Organization", name: "WoodCutTool", url: siteUrl },
      },
      {
        "@type": "FAQPage", "@id": `${page}#faq`,
        mainEntity: questions.map(([name, text]) => ({
          "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
        })),
      }
    ]
  };
  return `<script type="application/ld+json">${JSON.stringify(graph)}</script>`;
}

function speciesPage(wood) {
  const editorial = woodSpeciesEditorial[wood.slug];
  const ref = wood.evidence;
  const title = editorial?.title || `${wood.name} ${wood.name === "Baltic Birch" ? "Plywood" : "Wood"}: ${ref?.pounds ? "Density" : "Weight Estimate"}${ref?.janka ? " & Janka Hardness" : " & Stock Check"}`;
  const description = editorial?.description || (ref
    ? `Check ${wood.name} wood ${ref.pounds ? "density" : "hardness"} for ${ref.label} with USDA sources. Estimate the weight of your own parts from a rectangular sample.`
    : `Estimate ${wood.name} weight with your own measurements. Check the material on a supplier’s quote and calculate sample density in lb/ft³ and kg/m³.`);
  const questions = editorial?.faqs || [
    [`How heavy is a ${wood.name} board?`, wood.quarter
      ? `A 48 × 12 × ¾ inch piece weighs about ${wood.quarter} using the ${ref.label} reference (${ref.condition.toLowerCase()}). Compare a sample from your order before using that estimate.`
      : `Divide the weight of a rectangular ${wood.name} offcut by its volume. Multiply by the volume of your finished pieces in the same units. This gives an estimate for matching stock at the same moisture level.`],
    [`Is there a Janka value for ${wood.name}?`, ref?.janka
      ? `The selected dry side hardness reading for ${ref.label} is ${wood.janka}. This measures indentation resistance under a test, and cannot establish a safe working load or shelf span.`
      : `There is no matched dry side hardness value in this entry. Ask for a test tied to the exact material on the quote. A missing reading tells you nothing about how soft or hard the surface is.`],
  ];
  const canonical = `${siteUrl}/wood/${wood.slug}/`;
  const related = relatedSpeciesBySlug.get(wood.slug);
  return `<!doctype html>
<html lang="en">
${head({ title, description, canonical, ogType: "article" })}
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Tools")}
  <main id="main" class="wood-species-page">
    <section class="page-hero wood-species-hero">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/wood/">Wood Species Library</a> / ${escapeHtml(wood.name)}</p>
      <p class="eyebrow">${escapeHtml(wood.group)} reference</p>
      <h1>${escapeHtml(wood.name)} ${wood.name === "Baltic Birch" ? "Plywood" : "Wood"}</h1>
      <p class="lead">${escapeHtml(editorial?.lead || wood.note || `Check the ${ref.label} entry for ${wood.name} (${ref.condition.toLowerCase()}). ${wood.quarter ? `A 48 × 12 × ¾ inch blank works out to about ${wood.quarter}.` : ""} Use a sample from your order for a closer estimate.`)}</p>
      <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a> · Confirm the species, moisture and finished dimensions with the supplier.</p>
      <div class="hero-actions"><a class="button" href="#weight-check">Check part weight</a><a class="button secondary" href="/wood/">Back to wood library</a></div>
    </section>

    <section class="section wood-facts-section">
      <div class="wood-facts-grid" aria-label="${escapeHtml(wood.name)} wood facts">
        <div><span>Reference</span><strong>${ref ? escapeHtml(ref.label) : "Your stock"}</strong><em>${ref ? ref.condition : "Check product identification"}</em></div>
        <div><span>Density</span><strong>${wood.density}</strong><em>${wood.metric}</em></div>
        <div><span>Side hardness</span><strong>${wood.janka}</strong><em>${ref?.janka ? "Dry Janka test" : "Check the product data"}</em></div>
        <div><span>Budget label</span><strong>${escapeHtml(wood.price)}</strong><em>Confirm grade and local price</em></div>
      </div>
    </section>

    <section class="section wood-detail-layout" id="weight-check">
      <article class="wood-detail-main">
        <h2>${escapeHtml(wood.name)} weight for a finished part</h2>
        ${exampleText(wood)}
        <h3>What this estimate covers</h3>
        <p>The example uses the full rectangular volume. Subtract large openings separately. Add the weight of hardware, glue and packaging if you need a shipping estimate. A rough board with extra thickness or length will usually weigh more than the finished part.</p>
        ${editorial ? `<h3>${escapeHtml(editorial.heading)}</h3>${editorial.paragraphs.map(text => `<p>${escapeHtml(text)}</p>`).join("")}<p>${editorial.links.map(([href, text]) => `<a href="${href}">${escapeHtml(text)}</a>`).join(" · ")}</p><p>${editorial.sources.map(([text, href]) => `<a href="${href}">${escapeHtml(text)}</a>`).join(" · ")}</p>` : ""}
      </article>
      <aside class="wood-detail-side">
        <h2>${ref ? "Source and test conditions" : "What to ask the supplier"}</h2>
        ${evidenceText(wood)}
        <p>Keep moisture and dimensions with your measurement. A heavier offcut may contain more water. Comparing samples at different moisture levels can change the apparent difference between two boards.</p>
      </aside>
    </section>
    ${samplePanel(wood)}
    <section class="section">
      <div class="section-heading compact"><p class="eyebrow">FAQ</p><h2>${escapeHtml(wood.name)} questions</h2></div>
      <div class="faq-list">
        ${questions.map(([question, answer], i) => `<details${i === 0 ? " open" : ""}><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("")}
      </div>
    </section>

    <section class="section related-tools-guides wood-page-section">
      <p class="eyebrow">Related planning links</p>
      <h2>Use ${escapeHtml(wood.name)} in a calculator or cut list.</h2>
      <div class="related-grid">
        <a href="/wood-weight-calculator/"><span>Calculator</span><strong>Wood weight calculator</strong><em>Use a verified density and your finished dimensions.</em></a>
        <a href="/board-foot-calculator/"><span>Calculator</span><strong>Board foot calculator</strong><em>Estimate rough hardwood volume and cost.</em></a>
        <a href="/material-cost-calculator/"><span>Calculator</span><strong>Material cost calculator</strong><em>Build a project budget around your selected species.</em></a>
        <a href="/apps/cutlist/"><span>App</span><strong>CutList Optimizer</strong><em>Save parts, kerf, layouts, and PDF exports.</em></a>
        <a href="/blog/common-wood-species-and-uses/"><span>Blog</span><strong>Common wood species and uses</strong><em>Compare familiar woods before choosing stock.</em></a>
      </div>
    </section>

    <section class="section">
      <div class="section-heading compact"><p class="eyebrow">Related names</p><h2>Compare other entries in the library.</h2></div>
      <div class="wood-related-species">${related.map((item) => `<a href="/wood/${item.slug}/"><span>${escapeHtml(item.group)}</span><strong>${escapeHtml(item.name)}</strong><em>${item.density} · ${item.evidence?.condition || "Check stock"}</em></a>`).join("")}</div>
    </section>

    <section class="section cost-disclaimer wood-planning-note" aria-labelledby="wood-disclaimer-title">
      <p class="eyebrow">Planning note</p>
      <h2 id="wood-disclaimer-title">Verify actual stock before building.</h2>
      <p>Wood values vary by species, board, moisture, grade, drying method, supplier, and local market. These pages are for estimating and comparison only, not structural, safety, engineering, or purchasing guarantees.</p>
    </section>
  </main>
  ${footer()}
  ${speciesJsonLd(wood, title, description, questions)}
  ${breadcrumbJsonLd([["Home", "/"], ["Tools", "/tools/"], ["Wood Species Library", "/wood/"], [wood.name, `/wood/${wood.slug}/`]])}
</body>
</html>`;
}

const woodRoot = join(root, "wood");
rmSync(woodRoot, { recursive: true, force: true });
mkdirSync(woodRoot, { recursive: true });
writeFileSync(join(woodRoot, "index.html"), indexPage());

for (const wood of species) {
  const dir = join(woodRoot, wood.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), speciesPage(wood));
}

console.log(`Generated ${species.length} wood species pages plus /wood/.`);
