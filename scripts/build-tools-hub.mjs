import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { constructionHubs, constructionTools } from "./construction-tool-data.mjs";

import { makers } from "./maker-workflows.mjs";
import { tradeGroups, tradeTools } from "./trade-tools.mjs";
import { escape as e } from "../assets/trade/shared.js";

const searchIndex = new Map();
function indexTool(name, href, description) {
  if (!href.startsWith("/learn/") && !searchIndex.has(href)) searchIndex.set(href, [name, href, description]);
}
for (const tool of tradeTools) indexTool(tool.name, tool.route, [tool.category, tool.app[0], tool.description, ...tool.fields.map(f => f.label)].join(" "));

function tradeDirectory(section) {
  const groups = tradeGroups.filter(group => !section || group.section === section);
  return `<section class="section trade-directory" id="trade-tools"><h2>${section === "textiles" ? "Fabric and yarn calculators" : "Shop and jobsite calculators"}</h2>
  ${groups.map(group => `<div><h3>${e(group.category)}</h3><div>${group.tools.map(t =>
    `<a href="${t.route}"><strong>${e(t.name)} →</strong><span>${e(t.description)}</span></a>`).join("")}</div></div>`).join("")}</section>`;
}

const directoryStyle = `<style data-tool-finder>
.trade-directory>div{display:grid;grid-template-columns:1fr 3fr;gap:16px;border-top:1px solid var(--line);padding:20px 0}
.trade-directory h3{margin:0;color:var(--muted);font-size:1.05rem}
.trade-directory a,#tool-matches a{display:block;padding:10px 0}
.trade-directory a:first-child{padding-top:0}
.trade-directory span{display:block;color:var(--ink);font-size:.95rem;margin-top:4px}
.tool-finder input{max-width:640px;font-size:16px;margin:8px 0}
#tool-matches{max-height:340px;overflow:auto;background:var(--surface);padding:12px 20px;border:1px solid var(--line);border-radius:var(--radius)}
#tool-matches p{margin:0;color:var(--muted)}
@media(max-width:640px){.trade-directory>div{grid-template-columns:minmax(0,1fr);gap:10px}}
</style>`;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tool = new Map(constructionTools.map((item) => [item.slug, item]));
const card = (name, description, href, action = "Open calculator") => {
  indexTool(name, href, description);
  return `<article class="card"><h2>${name}</h2><p>${description}</p><a class="card-link" href="${href}">${action}</a></article>`;
};
const responsiveSrc = (src) => src.endsWith(".webp") ? src.replace(/\.webp$/, "-800.webp") : src;
const visualFigure = (src, alt, { wide = false, eager = false } = {}) => `<figure class="visual-frame${wide ? " wide" : ""}"><img src="${src}" srcset="${responsiveSrc(src)} 800w, ${src} ${wide ? 1600 : 1200}w" sizes="(max-width: 820px) calc(100vw - 32px), ${wide ? "760px" : "520px"}" alt="${alt}" width="${wide ? 1600 : 1200}" height="900" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`;
const visualHeading = (eyebrow, title, description, src, alt) => `<div class="visual-section-heading"><div class="section-heading compact"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div>${visualFigure(src, alt)}</div>`;
const groupVisual = (eyebrow) => {
  if (eyebrow.includes("Cabinet")) return ["/assets/images/tools/tools-cabinet.webp", "Cabinet panels, drawer parts, and hardware arranged for assembly"];
  if (eyebrow.includes("Wood &")) return ["/assets/images/tools/tools-measurement.webp", "Wood samples, measuring tools, and material notes arranged on a workbench"];
  if (eyebrow.includes("Stairs")) return ["/assets/images/learn/stair-planning.webp", "Stair framing measurements and layout marks prepared for planning"];
  if (eyebrow.includes("Deck")) return ["/assets/images/compare/compare-construction.webp", "Deck framing and stair layout prepared for construction estimates"];
  return ["/assets/images/tools/tools-cut-layout.webp", "Sheet goods and cut parts arranged around a measured cutting layout"];
};
const constructionCard = (slug) => {
  const item = tool.get(slug);
  return card(item.name, item.description, item.route);
};

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Woodworking, Construction &amp; Fabric Calculators | WoodCutTool</title>
  <meta name="description" content="Free calculators for woodworking, cabinet hardware, sheet costs, flooring, HVAC duct sizes, tiles, stairs, sewing and knitting.">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="https://woodcuttool.com/tools/">
  <meta property="og:type" content="website"><meta property="og:site_name" content="WoodCutTool"><meta property="og:title" content="Woodworking, Construction &amp; Fabric Calculators | WoodCutTool"><meta property="og:description" content="Free calculators for woodworking, cabinet hardware, sheet costs, flooring, HVAC duct sizes, tiles, stairs, sewing and knitting."><meta property="og:url" content="https://woodcuttool.com/tools/"><meta property="og:image" content="https://woodcuttool.com/assets/og/woodcuttool-og.png">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Woodworking, Construction &amp; Fabric Calculators | WoodCutTool"><meta name="twitter:description" content="Free calculators for woodworking, cabinet hardware, sheet costs, flooring, HVAC duct sizes, tiles, stairs, sewing and knitting."><meta name="twitter:image" content="https://woodcuttool.com/assets/og/woodcuttool-og.png">
  <link rel="icon" href="/favicon.ico?v=rounded-mask-20260619" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png?v=rounded-mask-20260619"><link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png?v=rounded-mask-20260619"><link rel="manifest" href="/site.webmanifest?v=rounded-mask-20260619"><meta name="theme-color" content="#e8d9b4">
  ${directoryStyle}<script defer src="/assets/trade/search.js"></script>
  <link rel="preload" as="image" href="/assets/images/tools/tools-hero-800.webp" imagesrcset="/assets/images/tools/tools-hero-800.webp 800w, /assets/images/tools/tools-hero.webp 1600w" imagesizes="(max-width: 820px) calc(100vw - 32px), 760px" fetchpriority="high"><style>.mega-menu{display:none}</style><link rel="stylesheet" href="/assets/styles.css"><script defer src="/assets/site-chrome.js"></script><script defer src="/assets/app.js"></script>
  <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","name":"WoodCutTool Calculators","url":"https://woodcuttool.com/tools/"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://woodcuttool.com/"},{"@type":"ListItem","position":2,"name":"Tools","item":"https://woodcuttool.com/tools/"}]}]}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a><div data-site-header></div>
  <main id="main">
    <section class="page-hero visual-hub-hero"><div class="visual-hub-copy"><p class="breadcrumb"><a href="/">Home</a> / Tools</p><p class="eyebrow">Calculator hub</p><h1>Woodworking, Construction and Fabric Calculators</h1><p class="lead">Search by material, task or app. Run a free calculation, then follow a worked example to check your quantities before buying supplies.</p></div>${visualFigure("/assets/images/tools/tools-hero.webp", "Woodworking calculators represented by measured boards, plywood parts, hand tools, and a digital cut plan", { wide: true, eager: true })}</section>
    <section class="section" aria-labelledby="tools-task-title">
      <div class="section-heading compact"><h2 id="tools-task-title">Find a tool for your task</h2></div>
      <div class="tool-finder"><label for="tool-search">Search calculators by task or material</label>
        <input type="search" id="tool-search" placeholder="Try plywood, tile, HVAC or fabric" disabled aria-controls="tool-matches">
        <div id="tool-matches" aria-live="polite" hidden></div>
        <p>Need help taking a measurement? <a href="#field-guides">Look up a workshop guide</a>.</p>
      </div>
      <div class="related-grid">
        <a href="/duct-size-calculator/"><strong>Size an HVAC duct</strong><em>Check round and rectangular sizes from CFM.</em></a>
        <a href="/tile-calculator/"><strong>Estimate tile quantities</strong><em>Calculate boxes, waste and cost.</em></a>
        <a href="/stair-stringer-calculator/"><strong>Lay out a stair flight</strong><em>Compare risers and tread depths.</em></a>
        <a href="#trade-tools"><strong>Shop and jobsite calculators</strong><em>Compare sheet costs, lay out floors and develop duct patterns.</em></a>
        <a href="/plywood-cut-calculator/"><strong>Lay out plywood parts</strong><em>See how panels fit on sheets.</em></a>
        <a href="/cut-list-calculator/"><strong>Plan cuts along boards</strong><em>Fit part lengths into your stock.</em></a>
        <a href="/cabinet-studio/"><strong>Design a cabinet</strong><em>Check a 3D model and export a cut list.</em></a>
        <a href="/built-in-scribe/"><strong>Fit a cabinet against an uneven wall</strong><em>Survey the wall and size a filler blank.</em></a>
        <a href="/furniture-fit/"><strong>Check a furniture delivery route</strong><em>Compare the piece with doors, lifts, and recesses.</em></a>
        <a href="/estimating/"><strong>Estimate material and cost</strong><em>Budget for panels and purchase allowances.</em></a>
        <a href="/tools/woodworking/"><strong>Browse woodworking tools</strong><em>Joinery, drawers, shelves, and shop measurements.</em></a>
        <a href="/tools/textiles/"><strong>Plan a sewing or knitting project</strong><em>Fabric yardage, cushions, quilting and stitch counts.</em></a>
        <a href="/tools/construction/"><strong>Browse construction tools</strong><em>Decks, fences, stairs, roofing, and more.</em></a>
      </div>
    </section>
    ${tradeDirectory()}
    <section class="section" id="project-guides">
      <div class="section-heading compact"><p class="eyebrow">Worked examples</p><h2>Check a calculation step by step</h2>
        <p>Try the example with your measurements in a free browser tool. For saved project work, each guide also links to a subscription app.</p></div>
      <div class="related-grid">${Object.values(makers).map(m => `<a href="${m.guide}"><span>${e(m.task)}</span><strong>${e(m.lesson)} →</strong></a>`).join("")}</div>
      <p><a href="/quiltfit/">Estimate quilt yardage →</a></p>
    </section>
    <section class="section">${visualHeading("Woodworking", "Cut lists, plywood, cabinets, lumber, and shop math.", "Start here when the material will be cut in the shop. Use the quick calculators for a first estimate, then move confirmed part dimensions into a sheet layout.", "/assets/images/tools/tools-cut-layout.webp", "Plywood sheets and cabinet parts organized around an efficient cutting layout")}<div class="grid tools">
      ${card("Closet Layout", "Size shared uprights and shelf blanks, arrange hanging and shelf bays, and check four worked layouts.", "/closet-layout/", "Plan a closet run")}
      ${card("Picture Framing", "Calculate long-point, rabbet and sight dimensions for four mitered parts and export a moulding cut list.", "/picture-framing/", "Plan a mitered frame")}
      ${card("Sheet Defect Mapper", "Mark damage, compare clean placements for one blank and print the sheet coordinates.", "/sheet-defect-mapper/", "Map a sheet")}
      ${card("Shop Drawing Lab", "Read the drawing, trace a joint and check the cut length of a shelf, drawer bottom or frame rail.", "/shop-drawing-lab/", "Practice reading a drawing")}
      ${card("Joinery Lab", "Six interactive joint planners, eighteen bench guides, live diagrams and browser-local CSV/SVG/JSON records.", "/joinery-lab/", "Choose a joint")}
      ${card("Shelf Pin Studio", "Map paired cabinet sides, preserve a measured grid, skip hardware bands and export CSV/SVG hole references.", "/shelf-pin-layout/", "Lay out the holes")}
      ${card("Veneer Layout Studio", "Arrange sequenced leaves, compare book and slip matches, and check trim at all four edges.", "/veneer-layout/", "Plan a veneer face")}
      ${card("Tabletop Build", "Arrange jointed boards and verify that the tabletop blank covers the finished dimensions and planned trim.", "/tabletop-build/", "Plan a tabletop blank")}
      ${card("Glue-Up Planner", "Rehearse independent batches, compare open and total assembly deadlines, and export a timing review.", "/glue-up/", "Plan the dry run")}
      ${card("Solid Wood Milling", "Survey rough lumber, budget milling losses and estimate same-size blanks from one board.", "/solid-wood-milling/", "Plan board yield")}
      ${card("Workshop Atlas", "Plan your woodworking space with 12 field chapters and an editable, browser-local room sketch.", "/workshop-atlas/", "Explore the atlas")}
      ${card("Assembly Check", "Compare diagonals with tolerance and reading uncertainty, confirm dry-fit checks, and export local measurement records.", "/assembly-check/", "Check the assembly")}
      ${card("Wood Movement Planner", "Estimate solid-wood seasonal widths, compare fixed-opening clearance, and export the moisture scenario.", "/wood-movement/", "Review seasonal movement")}
      ${card("Finishing Planner", "Select coated faces and edges, calculate product coverage and coats, and export a whole-package purchase list.", "/finishing-planner/", "Plan the finish")}
      ${card("Edge Banding Planner", "Convert finished sizes to saw blanks, mark every edge, estimate tape, and send checked blanks to sheet layout.", "/edge-banding/", "Plan the edging")}
      ${card("Door Installation Studio", "Build a labeled door schedule, check hinge cup maps and keep-outs, record measured reveals, and follow twelve installation guides.", "/door-installation/", "Map the door installation")}
      ${card("Drawer Fit Studio", "Check slide side-space ranges at three mounting stations, derive box parts and equal fronts, and export your bench record.", "/drawer-fit/", "Plan drawer fit")}
      ${card("Cabinet Refacing", "Survey existing cabinets, size inset or overlay doors, and export a replacement schedule.", "/cabinet-refacing/", "Plan replacement doors")}
      ${card("Cabinet Studio", "Design in live 3D, explode the assembly, check clearances, compare options, and export grain-aware sheet layouts and cut lists.", "/cabinet-studio/", "Open the design studio")}
      ${card("Plywood Cut Calculator", "Plan sheet layouts, parts, kerf, sheet count, layout preview, and estimated waste.", "/plywood-cut-calculator/")}
      ${card("Cut List Calculator", "Turn board inventory and part dimensions into a practical linear cutting plan.", "/cut-list-calculator/")}
      ${card("Linear Cut List Optimizer", "Compare two board lengths, offcuts and purchase costs for one cut list.", "/cutlist/")}
      ${card("Wood Weight Calculator", "Estimate plywood sheet and lumber weight from density or weight per area, in lb and kg.", "/wood-weight-calculator/")}
      ${card("Cut List Component Library", "Calculate reusable cabinet components, add them to one browser-local project, and export a merged CSV or JSON cut list.", "/tools/components/", "Build component cut lists")}
      ${constructionCard("cabinet-cut-list-calculator")}
      ${constructionCard("drawer-box-calculator")}
      ${constructionCard("cabinet-door-calculator")}
      ${constructionCard("shelf-spacing-calculator")}
      ${card("Wood Database", "Compare six common woods by hardness, weight and cost before choosing a board.", "/wood-database/", "Compare wood properties")}
      ${card("Lumber Calculator", "Estimate board feet, linear feet, waste and cost for a lumber order.", "/lumber-calculator/")}
      ${card("Project Cost Estimator", "Combine material and labor with tax and a contingency allowance.", "/cost-estimator/")}
      ${card("Board Foot Calculator", "Estimate lumber volume and cost from thickness, width, length, quantity, and price per board foot.", "/board-foot-calculator/")}
      ${constructionCard("shelf-sag-calculator")}
      ${card("Kerf Calculator", "Check blade loss, remaining stock, and waste before making repeated cuts.", "/kerf-calculator/")}
      ${card("Wood Waste Calculator", "Estimate scrap area, waste percentage, and waste cost from project parts and stock.", "/wood-waste-calculator/")}
    </div></section>
    <section class="section">${visualHeading("Fence and deck", "Turn outdoor dimensions into a material starting list.", "Estimate posts, pickets, rails, deck boards, footings, finish coverage, stair geometry, and the key inputs you need for a detailed framing check.", "/assets/images/compare/compare-construction.webp", "Deck framing, posts, and stair layout prepared for outdoor material planning")}<div class="grid tools">${["fence-calculator", "deck-calculator", "deck-board-calculator", "post-hole-concrete-calculator", "picket-spacing-calculator", "baluster-spacing-calculator", "deck-stair-calculator", "deck-stain-calculator", "fence-stain-calculator", "joist-span-calculator"].map(constructionCard).join("")}</div></section>
    <section class="section">${visualHeading("Stairs and roofing", "Geometry first, then confirm the build details.", "Calculate rise and run, slope, pitch, rafter geometry, and roof material estimates. Structural and code requirements always need project-specific verification.", "/assets/images/learn/stair-planning.webp", "Stair framing dimensions and angle measurements prepared for layout")}<div class="grid tools">${["stair-calculator", "rise-run-calculator", "stair-angle-calculator", "roof-pitch-calculator", "roofing-calculator", "rafter-length-calculator", "roof-shingle-calculator"].map(constructionCard).join("")}${card("Stair Stringer Calculator", "Explore risers, treads, angle, and a visual stair elevation before marking a stringer.", "/stair-stringer-calculator/")}</div></section>
    <section class="section">${visualHeading("Finish and measurement", "Small tools that prevent expensive layout mistakes.", "Use conversion, crown-molding, material, and fastener references to prepare accurate marks and purchase lists.", "/assets/images/tools/tools-measurement.webp", "Tape measure, square, angle gauge, and wood samples arranged for precise layout")}<div class="grid tools">${card("Conversion Calculator", "Convert fractions, inches, millimeters, feet, angles, slope, and rise and run in one workspace.", "/conversion/")}${card("Drill Bit Finder", "Match screw diameter and material to pilot, clearance, fractional, and metric drill sizes.", "/drill-bit-finder/")}${constructionCard("crown-molding-angle-calculator")}${card("Fraction Calculator", "Convert fractional inches into decimal inches and millimeters.", "/fraction-calculator/")}${card("Inch ↔ mm Converter", "Switch between imperial and metric dimensions for plans, sheet sizes, and hardware.", "/inch-mm-converter/")}${card("Material Library", "Compare sheet goods by thickness, size, weight, cost tier, and common uses.", "/material-library/")}${card("Wood Species Library", "Search wood density, hardness, weight, cost tier, and finishing notes.", "/wood/")}</div></section>
    <section class="section"><div class="section-heading compact"><p class="eyebrow">Project workflow</p><h2>Plan, verify, record, then troubleshoot.</h2><p>A calculator answers one number. These connected libraries carry that number through a practical project workflow and make the next useful page easy to find.</p></div><div class="related-grid">
      <a href="/templates/"><span>Start</span><strong>Project templates</strong></a>
      <a href="/tools/components/"><span>Build</span><strong>Component cut list calculators</strong></a>
      <a href="/examples/"><span>Inspect</span><strong>Worked examples</strong></a>
      <a href="/worksheets/"><span>Record</span><strong>Printable worksheets</strong></a>
      <a href="/checklists/"><span>Verify</span><strong>Release checklists</strong></a>
      <a href="/research/"><span>Audit</span><strong>Research and open data</strong></a>
      <a href="/troubleshooting/"><span>Recover</span><strong>Troubleshooting guides</strong></a>
    </div></section>
    <section class="section" id="field-guides" aria-labelledby="field-guides-title">
      <div class="section-heading compact"><p class="eyebrow">At the bench</p><h2 id="field-guides-title">What should I measure?</h2>
        <p>Choose a task to see how to measure an opening, check a joint or read a drawing before entering dimensions.</p>
      </div>
      <!-- chapters:start --><!-- chapters:end -->
    </section>
    <section class="section">${visualHeading("Learn by project", "Choose a project.", "Find the measurements and material lists for woodworking, decks, fences, stairs and roofing.", "/assets/images/learn/workshop-layout.webp", "Organized workshop layout with tools, benches, and project planning areas")}<div class="grid tools">${constructionHubs.map(([slug, name, description]) => card(name, description, `/learn/${slug}/`, "Open topic hub")).join("")}</div></section>
  </main><div data-site-footer></div>
</body></html>`;

const target = join(root, "tools", "index.html");
mkdirSync(dirname(target), { recursive: true });


function subHubPage({ slug, title, description, eyebrow, groups }) {
  const canonical = `https://woodcuttool.com/tools/${slug}/`;
  const cards = [...tradeTools.filter(t => t.section === slug).map(t => ({ name:t.name, href:t.route })), ...groups.flatMap((group) => group.cards)];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": canonical, name: title, url: canonical, description, mainEntity: { "@type": "ItemList", itemListElement: cards.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: `https://woodcuttool.com${item.href}` })) } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://woodcuttool.com/" }, { "@type": "ListItem", position: 2, name: "Tools", item: "https://woodcuttool.com/tools/" }, { "@type": "ListItem", position: 3, name: title, item: canonical }] }
  ] };
  const [heroSrc, heroAlt] = slug === "textiles"
    ? ["/assets/images/learn/quilt-planning.webp", "Planning fabric pieces for a quilt"]
    : slug === "woodworking"
    ? ["/assets/images/tools/tools-cut-layout.webp", "Sheet goods and cabinet parts arranged around a measured cutting plan"]
    : ["/assets/images/compare/compare-construction.webp", "Deck framing and stair layout prepared for construction calculations"];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | WoodCutTool</title>${directoryStyle}<meta name="description" content="${description}"><meta name="robots" content="index,follow"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:site_name" content="WoodCutTool"><meta property="og:title" content="${title} | WoodCutTool"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="https://woodcuttool.com/assets/og/woodcuttool-og.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title} | WoodCutTool"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="https://woodcuttool.com/assets/og/woodcuttool-og.png"><link rel="icon" href="/favicon.ico?v=rounded-mask-20260619" sizes="any"><link rel="preload" as="image" href="${responsiveSrc(heroSrc)}" imagesrcset="${responsiveSrc(heroSrc)} 800w, ${heroSrc} 1200w" imagesizes="(max-width: 820px) calc(100vw - 32px), 520px" fetchpriority="high"><style>.mega-menu{display:none}</style><link rel="stylesheet" href="/assets/styles.css"><script defer src="/assets/site-chrome.js"></script><script defer src="/assets/app.js"></script><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><a class="skip-link" href="#main">Skip to content</a><div data-site-header></div><main id="main"><section class="page-hero visual-hub-hero"><div class="visual-hub-copy"><p class="breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / ${title}</p><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${description}</p></div>${visualFigure(heroSrc, heroAlt, { eager: true })}</section>${tradeDirectory(slug)}${groups.map((group) => { const [src, alt] = slug === "textiles" ? [heroSrc, heroAlt] : groupVisual(group.eyebrow); return `<section class="section">${slug === "textiles" ? `<h2>${group.title}</h2>` : visualHeading(group.eyebrow, group.title, group.description, src, alt)}<div class="grid tools">${group.cards.map((item) => card(item.name, item.description, item.href)).join("")}</div></section>`; }).join("")}</main><div data-site-footer></div></body></html>`;
}

const asCard = (item) => ({ name: item.name, description: item.description, href: item.route });
const woodworkingGenerated = constructionTools.filter((item) => item.section === "woodworking");
const constructionGenerated = constructionTools.filter((item) => item.section === "construction");
const woodworkingGroups = [
  { eyebrow: "Cut & Layout", title: "Cut and layout tools", description: "Turn stock and project dimensions into cut plans, sheet layouts, kerf checks, and waste estimates.", cards: [
    { name: "Plywood Cut Calculator", description: "Plan parts, kerf, sheet count, layout, and waste.", href: "/plywood-cut-calculator/" },
    { name: "Cut List Calculator", description: "Optimize linear board cuts and review waste.", href: "/cut-list-calculator/" },
    { name: "Linear Cut List Optimizer", description: "Compare board lengths and prices with one cut list.", href: "/cutlist/" },
    { name: "Sheet Defect Mapper", description: "Mark damage and find clean rectangles for a required blank.", href: "/sheet-defect-mapper/" },
    { name: "Kerf Calculator", description: "Estimate saw-cut material loss and remaining stock.", href: "/kerf-calculator/" }
  ] },
  { eyebrow: "Cabinet & Furniture", title: "Cabinet and furniture tools", description: "Generate cabinet, drawer, door, shelf, molding, and furniture planning dimensions.", cards: [
    { name: "Closet Layout", description: "Plan a measured closet run with up to eight bays, a live front view and an exportable panel schedule.", href: "/closet-layout/" },
    { name: "Picture Framing", description: "Size 45° miters, check the artwork stack and plan moulding cuts with eight bench guides.", href: "/picture-framing/" },
    { name: "Joinery Lab", description: "Dado, rabbet, half-lap, mortise-and-tenon, dowel and box-joint planners with eighteen field guides.", href: "/joinery-lab/" },
    { name: "Built-in Cabinet Scribing", description: "Survey wall gaps, size filler blanks with explicit allowances, and follow ten field guides.", href: "/built-in-scribe/" },
    { name: "Furniture Fit & Delivery", description: "Check a measured route through doors, lifts and recesses. Includes ten survey and handoff guides.", href: "/furniture-fit/" },
    { name: "Door Installation Studio", description: "Multi-door schedule, cup-circle checks, keep-outs, measured reveals and twelve installation field guides.", href: "/door-installation/" },
    { name: "Drawer Fit Studio", description: "Three-station slide-space checks, butt-joint box parts, equal fronts and ten field guides.", href: "/drawer-fit/" },
    { name: "Shelf Pin Studio", description: "Paired side-panel hole maps, row offsets, keep-outs, depth review and CSV/SVG exports.", href: "/shelf-pin-layout/" },
    { name: "Shop Drawing Lab", description: "Three interactive drawing lessons on shelves, drawer bottoms and mitered frames.", href: "/shop-drawing-lab/" },
    { name: "Veneer Layout Studio", description: "Measured leaf sequences, seam centering, four-edge coverage, and six field guides.", href: "/veneer-layout/" },
    { name: "Tabletop Build", description: "Ordered board schedules, blank-size and trim checks, and four guides from stock selection to attachment.", href: "/tabletop-build/" },
    { name: "Glue-Up Planner", description: "Serial glue-up rehearsals, two assembly deadlines, reserve margins and local CSV/JSON records.", href: "/glue-up/" },
    { name: "Solid Wood Milling", description: "Board yield planner and eight field guides for preparing rough stock.", href: "/solid-wood-milling/" },
    { name: "Workshop Atlas", description: "12 workshop planning chapters with an editable room sketch and layout exports.", href: "/workshop-atlas/" },
    { name: "Assembly Check", description: "Diagonal comparison, measurement uncertainty, physical dry-fit checks and saved CSV/JSON records.", href: "/assembly-check/" },
    { name: "Wood Movement Planner", description: "Source-linked solid-wood coefficients, seasonal widths, opening reserve and edge displacement.", href: "/wood-movement/" },
    { name: "Finishing Planner", description: "Coated surfaces, separate products, coverage per coat, usable stock and package purchase quantities.", href: "/finishing-planner/" },
    { name: "Edge Banding Planner", description: "Finished-to-saw dimensions, per-edge profiles, tape allowances, CSV and sheet-layout handoff.", href: "/edge-banding/" },
    { name: "Cabinet Refacing", description: "Eight field guides, a live door elevation and a CSV schedule for single or paired fronts.", href: "/cabinet-refacing/" },
    { name: "Cabinet Studio", description: "Live 3D cabinet design, smart geometry checks, exploded assembly, sheet layouts, and cut list exports.", href: "/cabinet-studio/" },
    { name: "Cut List Component Library", description: "Build reusable cabinet components and merge their parts into one exportable project list.", href: "/tools/components/" },
    ...woodworkingGenerated.map(asCard)
  ] },
  { eyebrow: "Wood & Materials", title: "Wood and material tools", description: "Estimate lumber volume, weight, sheet goods, costs, and material properties.", cards: [
    { name: "Board Foot Calculator", description: "Estimate lumber volume, waste, cost, and weight.", href: "/board-foot-calculator/" },
    { name: "Wood Weight Calculator", description: "Estimate sheet and board weight in pounds and kilograms.", href: "/wood-weight-calculator/" },
    { name: "Lumber Calculator", description: "Estimate board feet, linear feet, waste, and cost.", href: "/lumber-calculator/" },
    { name: "Material & Cost Planning", description: "Estimate project panel allowances and costs, then continue with a checked CutList plan.", href: "/estimating/" },
    { name: "Material Cost Calculator", description: "Build a project material and labor budget.", href: "/material-cost-calculator/" },
    { name: "Conversion Calculator", description: "Convert fractions, inches, millimeters, feet, angles, slope, and rise and run.", href: "/conversion/" },
    { name: "Drill Bit Finder", description: "Match screw and material inputs to pilot and clearance drill sizes.", href: "/drill-bit-finder/" },
    { name: "Wood Species Library", description: "Compare density, hardness, weight, cost, and common uses.", href: "/wood/" },
    { name: "Material Library", description: "Compare plywood, MDF, OSB, melamine, and other sheet goods.", href: "/material-library/" }
  ] }
];
const stairSlugs = new Set(["stair-calculator", "deck-stair-calculator", "rise-run-calculator", "stair-angle-calculator"]);
const constructionGroups = [
  { eyebrow: "Stairs & Tile", title: "Stair and tile tools", description: "Plan stair geometry, stringers, rise and run, angles, tile coverage, boxes, and waste.", cards: [
    { name: "Stair Stringer Calculator", description: "Calculate stair rise, run, risers, treads, angle, and stringer length.", href: "/stair-stringer-calculator/" },
    { name: "Tile Calculator", description: "Estimate tiles, boxes, waste, coverage, and material cost.", href: "/tile-calculator/" },
    ...constructionGenerated.filter((item) => stairSlugs.has(item.slug)).map(asCard)
  ] },
  { eyebrow: "Deck, Fence & Wall", title: "Deck, fence, wall, and exterior tools", description: "Estimate outdoor materials, spacing, concrete, finishes, roof geometry, and non-structural planning quantities.", cards: [
    ...constructionGenerated.filter((item) => !stairSlugs.has(item.slug)).map(asCard),
    { name: "Project Cost Estimator", description: "Build an early material, labor, tax, contingency, and project budget.", href: "/cost-estimator/" }
  ] }
];

for (const hub of [
  { slug: "textiles", title: "Fabric and Yarn Calculators", description: "Free fabric yardage, box cushion, knitting gauge and quilt calculators. Check how seam allowances, layout direction and pattern repeats change a project.", eyebrow: "Sewing, quilting and knitting", groups: [
    { title: "Quilt planning", cards: [{ name: "Quilt Yardage Calculator", description: "Plan block rows, backing, batting and binding for a finished quilt top.", href: "/quiltfit/" }] }
  ] },
  { slug: "woodworking", title: "Woodworking Tools", description: "Woodworking calculators for cut and layout planning, cabinets and furniture, lumber, plywood, materials, and accurate shop measurements.", eyebrow: "Cut, cabinet, and material planning", groups: woodworkingGroups },
  { slug: "construction", title: "Construction Tools", description: "Construction calculators for ceiling tiles, floors, wallpaper, HVAC duct sizing and transitions, sheet metal bends, stairs, decks, fences, roofs and concrete.", eyebrow: "Stairs, tile, deck, fence, and wall", groups: constructionGroups }
]) {
  const hubTarget = join(root, "tools", hub.slug, "index.html");
  mkdirSync(dirname(hubTarget), { recursive: true });
  writeFileSync(hubTarget, subHubPage(hub));
}

// Preserve existing material and task keywords when adding app-name searches.
for (const m of Object.values(makers)) {
  const entry = searchIndex.get(m.tool);
  if (!entry) throw Error("Missing calculator in Tools directory: " + m.tool);
  entry[2] += " " + [m.name, m.task, m.lesson].join(" ");
}

const index = JSON.stringify([...searchIndex.values()]).replaceAll("<", "\\u003c");
writeFileSync(target, html.replace("</main>", `<script type="application/json" id="tool-index">${index}</script></main>`));
console.log("Generated focused tools hub plus woodworking, construction and textiles sub-hubs.");
