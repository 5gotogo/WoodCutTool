import { calculatorArticles } from "./learn-calculator-examples.mjs";
import { guideActions, makerByRoute } from "./maker-workflows.mjs";
import { articles, landingPages } from "./content/learn-pages.mjs";
import { libraryCover, libraryStyles } from "./learn-library.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";
import { woodworkingImageFor, woodworkingPicture, woodworkingPreload } from "./woodworking-images.mjs";
import { learnResearchExpansion20260718 } from "./learn-batch-2026-07-18.mjs";
import { learnPillarExpansion20260721 } from "./learn-pillar-batch-2026-07-21.mjs";
import { learnHandoffExpansion20260724 } from "./learn-handoff-batch-2026-07-24.mjs";
import { plywoodStripReservationGuide } from "./learn-batch-2026-11-25.mjs";
import { learnClusterProfiles } from "./learn-cluster-profiles.mjs";
import { cutlistConversionCta, learnContextSupportsCutList } from "./conversion-components.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const version = "20260701-nav";
const siteUrl = "https://woodcuttool.com";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function usesWoodworkingImages(page) {
  const topic = `${page.slug || ""} ${page.h1 || ""} ${page.description || ""}`.toLowerCase();
  return !/(^|\W)(tile|quilt|fabric|yardage|backing|batting|binding)(\W|$)/.test(topic);
}

function learnWoodImage(page, offset = 0, placement = "inline") {
  if (!usesWoodworkingImages(page)) return "";
  const topic = `${page.slug} ${page.h1} ${page.description}`;
  const image = woodworkingImageFor(topic, offset);
  // Keep the true hero on the critical path. The supporting image must not
  // compete with it for bandwidth on slower mobile connections.
  const loading = placement === "hero"
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy" fetchpriority="low"';
  return `<figure class="article-wood-photo article-wood-photo-${placement}">
        ${woodworkingPicture(`<img src="${escapeHtml(image.src)}" srcset="${escapeHtml(image.src.replace(/\.webp$/, "-480.webp"))} 480w, ${escapeHtml(image.src)} 960w" sizes="(max-width: 760px) calc(100vw - 32px), 760px" width="960" height="720" alt="${escapeHtml(`${image.alt} for ${page.h1}`)}" ${loading} decoding="async">`, image.src)}
        <figcaption>${escapeHtml(image.caption)}</figcaption>
      </figure>`;
}

function learnWoodImageAfter(page, offset = 0, placement = "inline") {
  const image = learnWoodImage(page, offset, placement);
  return image ? `\n      ${image}` : "";
}

function learnArticleSections(article) {
  return article.sections.map(([heading, body, supplementalMarkup = ""], index) => {
    const section = `<section><h2>${escapeHtml(heading)}</h2><p>${body}</p>${supplementalMarkup}</section>`;
    const image = index === 1 ? learnWoodImage(article, 1) : "";
    return image ? `${section}\n      ${image}` : section;
  }).join("\n      ");
}

function head({ title, description, canonical, jsonLd = "", ogType = "website", preloadImage = "", extraStyles = "" }) {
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
${preloadImage ? `  ${woodworkingPreload(preloadImage)}\n` : ""}  <style>.mega-menu{display:none}</style>
  <link rel="stylesheet" href="/assets/styles.css">
${extraStyles ? `  <style>${extraStyles}</style>\n` : ""}  <script defer src="/assets/site-chrome.js"></script>
  <script defer src="/assets/app.js"></script>
  ${jsonLd}
</head>`;
}

function header() {
  return `<div data-site-header></div>`;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-inner"><div class="footer-main"><a class="footer-brand" href="/"><span class="brand-mark">W</span><span>WoodCutTool</span></a><nav class="footer-links footer-primary" aria-label="Footer navigation"><a href="/cutlist/">CutList</a><a href="/plywood-cut-calculator/">Plywood calculator</a><a href="/wood-waste-calculator/">Waste calculator</a><a href="/tools/">Tools</a><a href="/learn/">Learn</a><a href="/glossary/">Glossary</a></nav></div><div class="footer-bottom"><p class="muted"><span>© 2026 WoodCutTool.</span> <span>All rights reserved.</span></p><nav class="footer-links footer-legal" aria-label="Legal navigation"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a><a href="/disclaimer/">Disclaimer</a><a href="/sitemap.xml">Sitemap</a></nav></div></div></footer>`;
}

const learnExpansion20260702 = [
  ["board-foot-calculator-for-hardwood-buying", "Board Foot Calculator For Hardwood Buying", "Learn how to use a board foot calculator when buying hardwood boards, comparing thicknesses, estimating cost, and adding a realistic waste allowance.", ["board foot calculator", "hardwood buying", "lumber estimate", "woodworking material calculator"], "hardwood buying", "rough lumber, surfaced boards, board thickness, random widths, defects, and price per board foot", "/board-foot-calculator/", "Board foot calculator", "/learn/material-estimation-for-carpentry/", "Material estimation for carpentry"],
  ["actual-lumber-size-vs-nominal-size", "Actual Lumber Size vs Nominal Size", "Understand why a 2x4 is not actually 2 by 4 inches, how actual lumber dimensions affect cut lists, and when to measure stock before planning.", ["actual lumber size", "nominal lumber size", "wood cut planner", "cut list dimensions"], "actual lumber dimensions", "nominal names, surfaced dimensions, moisture, supplier variation, and finished project size", "/cut-list-calculator/", "Cut list calculator", "/learn/wood-cut-planner/", "Wood cut planner"],
  ["plywood-grade-selection-for-cabinets", "Plywood Grade Selection For Cabinets", "Choose plywood grades for cabinet boxes, finished ends, shelves, backs, and doors without overpaying for hidden parts.", ["plywood grades", "cabinet plywood", "plywood cut list", "cabinet material planning"], "cabinet plywood grade selection", "face grade, core quality, visible ends, prefinished panels, backs, and edge treatment", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/plywood-cut-list-calculator/", "Plywood cut list calculator"],
  ["mdf-cut-list-planning-guide", "MDF Cut List Planning Guide", "Plan MDF projects with realistic sheet layouts, dust control, edge finishing, screw holding limits, and waste expectations.", ["MDF cut list", "MDF sheet cutting", "sheet cutting calculator", "MDF project planning"], "MDF sheet planning", "heavy sheets, fragile edges, dust, paint-grade surfaces, screw holding, and offcut value", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/sheet-cutting-calculator/", "Sheet cutting calculator"],
  ["melamine-cutting-plan-for-clean-edges", "Melamine Cutting Plan For Clean Edges", "Build a melamine cutting plan that accounts for chipping, finished faces, edgebanding, blade choice, and part labeling.", ["melamine cutting plan", "melamine cut list", "sheet cutting calculator", "cabinet cut list"], "melamine panel cutting", "chipout, finished faces, blade direction, edgebanding, material groups, and handling", "/apps/cutlist/", "CutList app", "/learn/sheet-layout-optimization/", "Sheet layout optimization"],
  ["cabinet-box-cut-list-basics", "Cabinet Box Cut List Basics", "A practical guide to cabinet box cut lists: sides, decks, shelves, backs, stretchers, toe kicks, and material groups.", ["cabinet box cut list", "cabinet cut list", "plywood cut list calculator", "cabinet parts"], "cabinet box part planning", "left and right sides, top and bottom decks, fixed shelves, backs, nailers, stretchers, and fillers", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/plywood-cut-list-calculator/", "Plywood cut list calculator"],
  ["drawer-box-cut-list-basics", "Drawer Box Cut List Basics", "Plan drawer box parts with slide clearance, bottom grooves, material thickness, repeated quantities, and labeling.", ["drawer box cut list", "drawer slide clearance", "cut list planner", "plywood drawer parts"], "drawer box cut lists", "inside opening size, slide clearance, bottom thickness, groove depth, front-back naming, and repeated boxes", "/templates/drawer-box-cut-list/", "Drawer box cut list template", "/learn/cut-list-planner/", "Cut list planner"],
  ["shelf-span-and-plywood-thickness-guide", "Shelf Span And Plywood Thickness Guide", "Learn how shelf span, load, plywood thickness, edging, and support spacing affect material choices before cutting shelves.", ["shelf span", "plywood shelf thickness", "woodworking calculator", "shelf cut list"], "shelf span planning", "load, unsupported length, plywood thickness, edging strips, sag risk, and support placement", "/templates/closet-shelving-cut-list/", "Closet shelving cut list template", "/learn/material-estimation-for-carpentry/", "Material estimation for carpentry"],
  ["edge-banding-allowance-in-cut-lists", "Edgebanding Allowance In Cut Lists", "Decide when edgebanding affects final dimensions, visible faces, cut sequence, and cabinet part labels.", ["edgebanding allowance", "cabinet cut list", "plywood edges", "cut list planner"], "edgebanding planning", "finished edges, banding thickness, trim sequence, visible faces, and part orientation", "/apps/cutlist/", "CutList app", "/learn/how-to-read-a-cut-list/", "How to read a cut list"],
  ["grain-direction-in-plywood-layouts", "Grain Direction In Plywood Layouts", "Plan plywood layouts with grain direction, show faces, rotation rules, and material yield in mind.", ["grain direction plywood", "plywood layout", "cut list optimizer", "sheet layout optimization"], "plywood grain direction", "visible panels, doors, finished ends, rotation rules, veneer direction, and offcut shape", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/sheet-layout-optimization/", "Sheet layout optimization"],
  ["kerf-allowance-for-table-saw-and-track-saw", "Kerf Allowance For Table Saw And Track Saw Cuts", "Compare table saw and track saw kerf planning so sheet layouts, repeated rips, and final part sizes stay honest.", ["kerf allowance", "track saw kerf", "table saw kerf", "saw kerf explained"], "kerf allowance", "blade width, guide offsets, cleanup cuts, repeated rips, and sheet layout spacing", "/learn/saw-kerf-explained/", "Saw kerf explained", "/plywood-cut-calculator/", "Plywood cut calculator"],
  ["offcut-storage-system-for-sheet-goods", "Offcut Storage System For Sheet Goods", "Turn plywood and MDF offcuts into a usable material inventory with size thresholds, labels, storage rules, and reuse habits.", ["offcut storage", "plywood scraps", "wood waste calculator", "reduce plywood waste"], "sheet-good offcut storage", "minimum useful size, thickness labels, material type, finish side, storage space, and reuse frequency", "/wood-waste-calculator/", "Wood waste calculator", "/learn/how-to-reduce-plywood-waste/", "How to reduce plywood waste"],
  ["one-sheet-plywood-project-planning", "One-Sheet Plywood Project Planning", "Plan one-sheet plywood projects by choosing dimensions, grouping repeated parts, controlling kerf, and protecting useful offcuts.", ["one sheet plywood project", "plywood cut calculator", "sheet layout optimization", "cut list planner"], "one-sheet plywood projects", "sheet size, repeated parts, kerf, assembly order, visible faces, and leftover strips", "/templates/4x8-plywood-sheet/", "4x8 plywood sheet template", "/learn/how-many-sheets-of-plywood-do-i-need/", "How many sheets of plywood do I need"],
  ["garage-shelving-material-estimate", "Garage Shelving Material Estimate", "Estimate plywood, 2x lumber, screws, cleats, and waste for garage shelving before buying materials.", ["garage shelving estimate", "shelving cut list", "woodworking material calculator", "plywood calculator"], "garage shelving estimates", "bin sizes, shelf span, wall attachment, plywood thickness, support spacing, and fasteners", "/templates/garage-shelving-cut-list/", "Garage shelving cut list template", "/learn/diy-wood-project-estimation/", "DIY wood project estimation"],
  ["closet-shelving-cut-list-workflow", "Closet Shelving Cut List Workflow", "Create a closet shelving cut list that handles real wall measurements, scribe space, shelf pin holes, dividers, and repeated shelves.", ["closet shelving cut list", "shelf cut list", "cut list planner", "plywood shelves"], "closet shelving cut lists", "wall width, out-of-square corners, shelf depth, divider spacing, scribe strips, and repeated shelves", "/templates/closet-shelving-cut-list/", "Closet shelving cut list template", "/learn/cut-list-planner/", "Cut list planner"],
  ["workbench-material-planning-guide", "Workbench Material Planning Guide", "Plan workbench materials with a cut list for top layers, legs, stretchers, shelves, dog holes, and hardware.", ["workbench material planning", "workbench cut list", "woodworking calculator", "cut list software"], "workbench material planning", "top thickness, base stiffness, shelf panels, fasteners, vise hardware, and transport size", "/templates/workbench-cut-list/", "Workbench cut list template", "/learn/woodworking-material-calculator/", "Woodworking material calculator"],
  ["kitchen-cabinet-sheet-count-estimate", "Kitchen Cabinet Sheet Count Estimate", "Estimate how many plywood sheets a kitchen cabinet project needs by separating boxes, backs, drawer parts, and finished ends.", ["kitchen cabinet sheet count", "cabinet plywood estimate", "plywood cut list calculator", "kitchen cabinet cut list"], "kitchen cabinet sheet count", "base boxes, wall boxes, pantry cabinets, backs, drawer parts, finished ends, and filler strips", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/how-many-sheets-of-plywood-do-i-need/", "How many sheets of plywood do I need"],
  ["cut-list-quality-check-before-buying-material", "Cut List Quality Check Before Buying Material", "Review a cut list for missing parts, wrong quantities, material mismatches, kerf errors, and unrealistic offcuts before buying stock.", ["cut list quality check", "cut list planner", "material estimate", "wood cut planner"], "cut list quality review", "part names, quantities, material groups, kerf, grain, duplicates, and offcut assumptions", "/apps/cutlist/", "CutList app", "/learn/how-to-read-a-cut-list/", "How to read a cut list"],
  ["stair-stringer-calculator-inputs-explained", "Stair Stringer Calculator Inputs Explained", "Understand the measurements a stair stringer calculator needs: total rise, run, tread depth, riser count, nosing, and finished surfaces.", ["stair stringer calculator", "stair calculator inputs", "rise and run", "stringer layout"], "stair stringer inputs", "finished floor height, total rise, available run, tread thickness, nosing, landing, and code limits", "/stair-stringer-calculator/", "Stair stringer calculator", "/stringer/", "Stringer tool"],
  ["stair-rise-run-comfort-guide", "Stair Rise And Run Comfort Guide", "Learn how riser height, tread depth, pitch, headroom, and landing placement affect stair comfort before layout.", ["stair rise run", "comfortable stairs", "stair calculator", "stair layout"], "stair comfort planning", "riser height, tread depth, total run, headroom, landing size, and walking rhythm", "/stair-stringer-calculator/", "Stair stringer calculator", "/learn/stair-stringer-calculator-inputs-explained/", "Stair stringer calculator inputs explained"],
  ["deck-stair-material-estimate", "Deck Stair Material Estimate", "Estimate stringers, treads, risers, landing material, fasteners, and waste for a deck stair project.", ["deck stair material estimate", "stair stringer calculator", "deck stairs", "stringer layout"], "deck stair material estimation", "total rise, stringer count, tread material, risers, landing pad, hardware, and treated lumber", "/apps/stringer/", "Stringer app", "/stair-stringer-calculator/", "Stair stringer calculator"],
  ["tile-calculator-inputs-explained", "Tile Calculator Inputs Explained", "Learn which measurements a tile calculator needs: room size, tile size, grout joints, pattern, waste, boxes, and cost.", ["tile calculator", "tile calculator inputs", "tile estimate", "tile waste"], "tile calculator inputs", "room dimensions, tile size, grout width, pattern, cuts, box quantity, waste allowance, and price", "/tile-calculator/", "Tile calculator", "/blog/tile-layout-planning-before-install/", "Tile layout planning"],
  ["tile-waste-allowance-guide", "Tile Waste Allowance Guide", "Choose a tile waste allowance based on pattern, room shape, breakage risk, attic stock, and future repairs.", ["tile waste allowance", "tile estimate", "tile calculator", "tile layout"], "tile waste allowance", "straight lay, diagonal, herringbone, large format, perimeter cuts, breakage, and attic stock", "/tile-calculator/", "Tile calculator", "/blog/tile-waste-allowance-by-pattern/", "Tile waste allowance by pattern"],
  ["backsplash-tile-measuring-guide", "Backsplash Tile Measuring Guide", "Measure a kitchen backsplash for tile by separating field area, outlets, range zones, trim, waste, and visual layout.", ["backsplash tile measuring", "tile calculator", "backsplash estimate", "tile layout"], "backsplash tile measurement", "counter length, cabinet height, range opening, outlets, edge trim, pattern, and waste", "/tile-calculator/", "Tile calculator", "/blog/backsplash-tile-layout-under-cabinets/", "Backsplash layout guide"],
  ["quilt-yardage-calculator-inputs", "Quilt Yardage Calculator Inputs Explained", "Understand the inputs behind quilt yardage planning: finished size, block count, fabric roles, borders, backing, binding, and batting.", ["quilt yardage calculator", "quilt planning", "fabric estimate", "QuiltFit"], "quilt yardage inputs", "finished size, block count, seam allowance, fabric roles, borders, backing, binding, and batting", "/quiltfit/", "QuiltFit calculator", "/apps/quiltfit/", "QuiltFit app"],
  ["quilt-backing-binding-batting-estimate", "Quilt Backing, Binding, And Batting Estimate", "Estimate quilt finishing materials without guessing: backing overhang, binding length, batting size, seams, and safety margin.", ["quilt backing estimate", "quilt binding estimate", "batting estimate", "quilt yardage"], "quilt finishing material estimates", "quilt perimeter, backing overhang, fabric width, batting package size, binding width, and joining allowance", "/apps/quiltfit/", "QuiltFit app", "/blog/backing-binding-batting-planning/", "Backing binding batting planning"],
  ["project-cost-estimate-from-cut-list", "Project Cost Estimate From A Cut List", "Turn a cut list into a project cost estimate by connecting material groups, sheet counts, board feet, hardware, waste, and contingency.", ["project cost estimate", "cut list cost", "woodworking material calculator", "wood waste calculator"], "project cost from cut lists", "sheet count, board feet, hardware, finishing supplies, waste, delivery, and contingency", "/wood-waste-calculator/", "Wood waste calculator", "/learn/material-estimation-for-carpentry/", "Material estimation for carpentry"],
  ["choosing-between-calculator-template-and-app", "Choosing Between A Calculator, Template, And App", "Decide when a quick calculator, project template, or saved app workflow is the right planning tool for a woodworking or layout project.", ["woodworking calculator workflow", "cut list app", "project template", "CutList"], "tool choice workflow", "project complexity, repeat use, saved records, export needs, offline use, and revision risk", "/tools/", "WoodCutTool tools hub", "/learn/best-woodworking-calculator-workflow/", "Best woodworking calculator workflow"],
  ["field-measurement-checklist-before-cut-list", "Field Measurement Checklist Before A Cut List", "Measure rooms, openings, walls, floors, and existing parts before creating a cut list so the plan starts from finished reality.", ["field measurement checklist", "cut list planning", "wood cut planner", "material estimate"], "field measurement before cut lists", "finished surfaces, out-of-square walls, opening width, floor slope, trim, and installation clearance", "/apps/cutlist/", "CutList app", "/learn/wood-cut-planner/", "Wood cut planner"],
  ["cut-list-revision-workflow", "Cut List Revision Workflow", "Handle design changes without corrupting your cut list: version notes, affected parts, already-cut pieces, new sheet count, and final export.", ["cut list revision", "cut list planner", "project revision", "CutList app"], "cut list revision control", "changed dimensions, affected parts, already-cut material, sheet count, client approvals, and export version", "/apps/cutlist/", "CutList app", "/learn/cut-list-planner/", "Cut list planner"]
];

function makeLearnExpansionArticle([
  slug,
  h1,
  description,
  keywords,
  topic,
  inputs,
  primaryToolHref,
  primaryToolLabel,
  supportingHref,
  supportingLabel
]) {
  const seoTitle = h1.length > 56 || /\bGuide$/i.test(h1) ? h1 : `${h1} Guide`;
  return {
    slug,
    seoTitle,
    h1,
    description,
    keywords,
    intro: `A strong ${topic} workflow turns a rough idea into measurements, quantities, review points, and a practical next step. The useful plan is not the one with the most detail; it is the one that catches the expensive mistakes before material is bought, tile is ordered, fabric is cut, or a layout is sent to the shop.`,
    sections: [
      ["Start with the decision, not the tool", `Before opening a calculator or app, state the decision the plan needs to support. For ${topic}, that usually means deciding what to buy, what to cut, what to save, or what to revise. A tool is most useful when the question is specific enough that the answer can be checked against real measurements.`],
      ["Collect the inputs that change the answer", `The inputs that matter here are ${inputs}. Capture them before calculating. If one of those assumptions is missing, the result may look precise while still being wrong for the project. Measurement quality is the first layer of quality control.`],
      ["Separate rough estimating from final planning", `A rough estimate is useful for deciding whether the project is feasible. A final plan needs stronger inputs: real material size, quantities, allowances, and a reviewable output. Treat early numbers as a range, then update the plan once dimensions, material, and constraints are stable.`],
      ["Review the output like a shop document", `Do not accept the first result just because it is neat. Check whether the quantities make sense, whether hidden and visible parts are separated, whether waste is usable, and whether the sequence can be followed by a real person. A good ${topic} plan should be easy to explain from the page, not only from memory.`],
      ["Use the right WoodCutTool page", `Use <a href="${primaryToolHref}">${primaryToolLabel}</a> when you are ready to test your own numbers. Keep <a href="${supportingHref}">${supportingLabel}</a> open as the method reference when you need to understand the workflow behind the result. The best path is learn, calculate, review, then save or export.`],
      ["Plan for the revision before it happens", `Most projects change after the first pass. A wall measures differently, material is out of stock, a client changes a dimension, or a layout reveals too much waste. Keep the assumptions visible so the revision changes only the affected parts instead of forcing the whole plan back into guesswork.`],
      ["Quality checklist", `Before acting on the plan, confirm the measurement source, stock size, quantity, allowance, and output format. Then ask one practical question: if someone else had to follow this plan tomorrow, would they know what to do? If not, add labels, notes, or a saved project record before moving forward.`]
    ],
    cta: `Use ${primaryToolLabel} with your real project numbers, then compare the result against this guide before buying or cutting.`
  };
}

articles.push(...learnExpansion20260702.map(makeLearnExpansionArticle));

const learnExpansion20260707 = [
  ["plywood-cut-plan-for-built-ins", "Plywood Cut Plan For Built-Ins", "Plan plywood cuts for built-ins with cabinet boxes, shelves, face panels, filler strips, grain direction, and site-fit adjustments.", ["plywood cut plan", "built in cabinet cut list", "plywood layout", "CutList"], "built-in plywood cut planning", "wall measurements, cabinet depth, shelf spacing, filler strips, finished faces, grain direction, and installation clearance", "/apps/cutlist/", "CutList app", "/learn/field-measurement-checklist-before-cut-list/", "Field measurement checklist before a cut list"],
  ["cabinet-door-cut-list-planning", "Cabinet Door Cut List Planning", "Create a cabinet door cut list that separates rails, stiles, panels, overlays, reveals, grain direction, and finishing allowances.", ["cabinet door cut list", "cabinet door sizing", "cut list planner", "woodworking calculator"], "cabinet door cut lists", "opening size, overlay or inset reveal, rail width, stile width, panel size, grain direction, and finish allowance", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/cabinet-box-cut-list-basics/", "Cabinet box cut list basics"],
  ["face-frame-material-estimate-guide", "Face Frame Material Estimate Guide", "Estimate face-frame rails, stiles, fillers, reveals, waste, and board footage before building cabinet fronts.", ["face frame material estimate", "cabinet face frame", "board foot calculator", "cabinet cut list"], "face-frame material estimation", "cabinet opening size, stile width, rail width, reveal, board length, defects, grain, and waste allowance", "/board-foot-calculator/", "Board foot calculator", "/learn/material-estimation-for-carpentry/", "Material estimation for carpentry"],
  ["toe-kick-cut-list-planning", "Toe Kick Cut List Planning", "Plan toe-kick parts for base cabinets with recess depth, finished height, returns, long runs, and plywood or lumber choices.", ["toe kick cut list", "base cabinet toe kick", "cabinet cut list", "plywood planning"], "toe-kick cut lists", "base cabinet run length, recess depth, finished floor height, return pieces, material thickness, and installation sequence", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/kitchen-cabinet-sheet-count-estimate/", "Kitchen cabinet sheet count estimate"],
  ["wall-cabinet-plywood-layout-guide", "Wall Cabinet Plywood Layout Guide", "Lay out plywood for wall cabinets by grouping sides, decks, shelves, backs, nailers, and finished end panels.", ["wall cabinet plywood layout", "wall cabinet cut list", "plywood cut calculator", "cabinet plywood"], "wall cabinet plywood layout", "box height, box depth, side panels, top and bottom decks, backs, nailers, shelves, and finished end rules", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/cabinet-box-cut-list-basics/", "Cabinet box cut list basics"],
  ["closet-drawer-tower-material-plan", "Closet Drawer Tower Material Plan", "Estimate plywood, drawer boxes, shelves, dividers, backs, slides, and edge banding for a closet drawer tower.", ["closet drawer tower", "closet cut list", "drawer box cut list", "plywood calculator"], "closet drawer tower planning", "tower width, opening height, drawer count, slide clearance, shelf spacing, back panel, edge banding, and filler strips", "/templates/closet-shelving-cut-list/", "Closet shelving cut list template", "/learn/drawer-box-cut-list-basics/", "Drawer box cut list basics"],
  ["plywood-edge-finishing-planning-guide", "Plywood Edge Finishing Planning Guide", "Plan plywood edge finishing with banding, solid edging, exposed plies, trimming allowance, and visible-face notes.", ["plywood edge finishing", "edge banding allowance", "plywood edges", "cut list planner"], "plywood edge finishing", "visible edges, banding thickness, solid edging width, trim allowance, finished face direction, and assembly order", "/learn/edge-banding-allowance-in-cut-lists/", "Edgebanding allowance in cut lists", "/apps/cutlist/", "CutList app"],
  ["sheet-goods-delivery-and-storage-checklist", "Sheet Goods Delivery And Storage Checklist", "Prepare for plywood, MDF, and melamine delivery with space planning, inspection, labels, flat storage, and cut-list staging.", ["sheet goods storage", "plywood delivery", "MDF storage", "workshop planning"], "sheet-goods delivery and storage", "delivery path, sheet count, thickness groups, flat storage, edge damage, moisture exposure, labels, and first-cut staging", "/learn/diy-workshop-planning-guide/", "DIY workshop planning guide", "/learn/offcut-storage-system-for-sheet-goods/", "Offcut storage system for sheet goods"],
  ["cut-list-labeling-system", "Cut List Labeling System", "Build a cut-list labeling system for part names, sheet numbers, face marks, edge banding, grain direction, and assembly order.", ["cut list labels", "part labeling", "cut list planner", "woodworking workflow"], "cut-list labeling", "part names, sheet numbers, finished faces, grain arrows, banded edges, quantities, and assembly groups", "/apps/cutlist/", "CutList app", "/learn/how-to-read-a-cut-list/", "How to read a cut list"],
  ["plywood-offcut-inventory-workflow", "Plywood Offcut Inventory Workflow", "Track plywood offcuts by size, thickness, material, finish face, storage location, and reuse value instead of keeping random scraps.", ["plywood offcut inventory", "wood scraps", "wood waste calculator", "offcut storage"], "plywood offcut inventory", "minimum useful size, thickness, material type, finish side, storage bin, label format, and reuse frequency", "/wood-waste-calculator/", "Wood waste calculator", "/learn/offcut-storage-system-for-sheet-goods/", "Offcut storage system for sheet goods"],
  ["table-saw-cut-sequence-planning", "Table Saw Cut Sequence Planning", "Plan table-saw cut order for sheet goods and boards with safe handling, repeated rips, crosscuts, stops, and final sizing.", ["table saw cut sequence", "cut order", "cut list planner", "woodworking workflow"], "table-saw cut sequencing", "sheet size, rip direction, crosscut order, fence settings, stop blocks, narrow strips, and part labeling", "/cut-list-calculator/", "Cut list calculator", "/learn/cut-list-quality-check-before-buying-material/", "Cut list quality check before buying material"],
  ["track-saw-sheet-breakdown-workflow", "Track Saw Sheet Breakdown Workflow", "Break down plywood with a track saw using first cuts, support, guide-rail offsets, kerf, labels, and final table-saw sizing.", ["track saw sheet breakdown", "plywood cutting", "track saw kerf", "sheet layout"], "track-saw sheet breakdown", "sheet support, first rip, guide offset, kerf, rough oversize cuts, labels, and final sizing method", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/kerf-allowance-for-table-saw-and-track-saw/", "Kerf allowance for table saw and track saw cuts"],
  ["stair-landing-material-estimate", "Stair Landing Material Estimate", "Estimate landing framing, decking, plywood, tread transitions, posts, fasteners, and waste for stair projects.", ["stair landing estimate", "stair calculator", "deck stair landing", "stringer layout"], "stair landing material estimation", "landing width, landing depth, stair direction, framing span, decking or plywood, posts, fasteners, and finished height", "/stair-stringer-calculator/", "Stair stringer calculator", "/learn/deck-stair-material-estimate/", "Deck stair material estimate"],
  ["stair-headroom-measurement-checklist", "Stair Headroom Measurement Checklist", "Measure stair headroom before layout by checking finished floors, nosing line, ceiling slope, landing position, and code risk.", ["stair headroom", "stair measurement", "stair calculator", "stair layout"], "stair headroom measurement", "finished floor levels, tread nosing line, ceiling slope, landing location, trim thickness, and local code constraints", "/stair-stringer-calculator/", "Stair stringer calculator", "/learn/stair-rise-run-comfort-guide/", "Stair rise and run comfort guide"],
  ["bathroom-tile-layout-measurement-guide", "Bathroom Tile Layout Measurement Guide", "Measure a bathroom tile layout with wall lines, fixtures, slopes, niches, transitions, waste, and visual centerlines.", ["bathroom tile layout", "tile calculator", "tile measurement", "tile waste"], "bathroom tile measurement", "room length, room width, fixture locations, drain slope, wall lines, niches, transitions, pattern, and waste allowance", "/tile-calculator/", "Tile calculator", "/learn/tile-calculator-inputs-explained/", "Tile calculator inputs explained"],
  ["large-format-tile-waste-planning", "Large Format Tile Waste Planning", "Plan waste for large-format tile by accounting for lippage risk, breakage, layout cuts, substrate flatness, and attic stock.", ["large format tile waste", "tile waste allowance", "tile calculator", "tile layout"], "large-format tile waste planning", "tile size, room shape, substrate flatness, cut locations, breakage risk, pattern, and attic stock", "/tile-calculator/", "Tile calculator", "/learn/tile-waste-allowance-guide/", "Tile waste allowance guide"],
  ["quilt-border-yardage-planning", "Quilt Border Yardage Planning", "Plan quilt border yardage with finished size, strip width, seam allowance, directional prints, mitered corners, and safety margin.", ["quilt border yardage", "quilt yardage calculator", "QuiltFit", "fabric estimate"], "quilt border yardage planning", "finished quilt size, border width, fabric width, seam allowance, directional print, corner style, and safety margin", "/apps/quiltfit/", "QuiltFit app", "/learn/quilt-yardage-calculator-inputs/", "Quilt yardage calculator inputs explained"],
  ["quilt-precut-bundle-planning-guide", "Quilt Precut Bundle Planning Guide", "Plan quilt projects from precuts by comparing jelly rolls, layer cakes, charm packs, block counts, leftovers, and yardage gaps.", ["quilt precut planning", "jelly roll quilt", "layer cake quilt", "QuiltFit"], "quilt precut bundle planning", "precut size, block count, pattern repeat, background fabric, borders, backing, binding, and leftover pieces", "/apps/quiltfit/", "QuiltFit app", "/learn/quilt-backing-binding-batting-estimate/", "Quilt backing binding and batting estimate"],
  ["woodworking-hardware-allowance-guide", "Woodworking Hardware Allowance Guide", "Add hardware to a woodworking estimate with screws, slides, hinges, brackets, pulls, fasteners, mistakes, and spare parts.", ["woodworking hardware estimate", "project cost estimate", "cabinet hardware", "material calculator"], "woodworking hardware allowance", "hinge count, drawer slides, pulls, screws, brackets, fasteners, spare parts, finish hardware, and installation mistakes", "/learn/project-cost-estimate-from-cut-list/", "Project cost estimate from a cut list", "/tools/", "WoodCutTool tools hub"],
  ["multi-room-material-estimate-workflow", "Multi-Room Material Estimate Workflow", "Estimate material across multiple rooms by separating room measurements, material groups, waste, delivery batches, and revision notes.", ["multi room material estimate", "material calculator", "tile calculator", "woodworking estimate"], "multi-room material estimation", "room dimensions, material groups, repeated parts, waste by area, delivery batches, naming rules, and revision notes", "/tools/", "WoodCutTool tools hub", "/learn/material-estimation-for-carpentry/", "Material estimation for carpentry"]
];

articles.push(...learnExpansion20260707.map(makeLearnExpansionArticle));

const learnExpansion20260715 = [
  ["kitchen-island-plywood-planning-guide", "Kitchen Island Plywood Planning Guide", "Plan kitchen-island plywood by separating cabinet boxes, drawer parts, finished ends, backs, toe kicks, and delivery-ready sheet groups.", ["kitchen island plywood", "kitchen island cut list", "cabinet sheet estimate", "plywood calculator"], "kitchen-island plywood planning", "island size, cabinet count, drawer boxes, finished ends, back panels, toe kick, grain direction, kerf, and plywood grade", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/kitchen-cabinet-sheet-count-estimate/", "Kitchen cabinet sheet count estimate"],
  ["built-in-bookcase-measurement-guide", "Built-In Bookcase Measurement Guide", "Measure a built-in bookcase for uneven walls, floor variation, shelves, scribes, fillers, trim, and a reliable cut list.", ["built in bookcase measurements", "bookcase cut list", "custom shelving", "plywood planning"], "built-in bookcase measurement", "opening width at multiple points, floor level, wall plumb, ceiling height, shelf span, trim, scribes, and panel thickness", "/cut-list-calculator/", "Cut list calculator", "/learn/field-measurement-checklist-before-cut-list/", "Field measurement checklist"],
  ["mudroom-locker-planning-guide", "Mudroom Locker Planning Guide", "Plan mudroom lockers with cubby dimensions, bench depth, hooks, tall sides, shoe storage, back panels, and plywood sheet groups.", ["mudroom locker planning", "mudroom cut list", "entryway storage", "plywood locker"], "mudroom locker planning", "wall size, ceiling height, bench depth, cubby count, hook height, shoe storage, back panels, fillers, and kerf", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/field-measurement-checklist-before-cut-list/", "Field measurement checklist"],
  ["under-stair-storage-measurement-guide", "Under-Stair Storage Measurement Guide", "Measure under-stair storage for sloped openings, drawers, doors, cabinet depth, site-fit faces, fillers, and a practical cut list.", ["under stair storage", "under stairs cut list", "sloped cabinet measurements", "plywood storage"], "under-stair storage measurement", "opening height at several points, stair angle, cabinet depth, drawer clearance, trim, fillers, wall variation, and floor level", "/cut-list-calculator/", "Cut list calculator", "/learn/cut-list-revision-workflow/", "Cut list revision workflow"],
  ["bathroom-vanity-cut-list-guide", "Bathroom Vanity Cut List Guide", "Create a bathroom vanity cut list that handles sink clearance, plumbing, drawers, doors, backs, moisture-aware materials, and sheet layout.", ["bathroom vanity cut list", "vanity plywood calculator", "cabinet planning", "drawer clearance"], "bathroom vanity cut-list planning", "vanity width, depth, sink size, drain location, drawer layout, door overlay, back clearance, material thickness, and finish", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/drawer-box-cut-list-basics/", "Drawer box cut list basics"],
  ["home-office-built-in-desk-planning", "Home Office Built-In Desk Planning", "Plan a built-in home-office desk with ergonomic height, worktop span, shelves, drawers, cable access, and low-waste plywood layout.", ["built in desk plan", "home office cut list", "plywood desk", "desk material estimate"], "home-office built-in desk planning", "desk height, worktop width, monitor clearance, shelf spacing, drawer count, cable openings, wall variation, and panel thickness", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/wood-cut-planner/", "Wood cut planner"],
  ["garage-cabinet-material-estimate-guide", "Garage Cabinet Material Estimate Guide", "Estimate plywood, doors, shelves, backs, drawers, wall mounting, and waste for garage cabinets before buying material.", ["garage cabinet material estimate", "garage cabinet cut list", "plywood calculator", "garage storage"], "garage cabinet material estimation", "cabinet size, shelf load, door style, drawer count, back panels, wall mounting, plywood grade, kerf, and delivery", "/wood-waste-calculator/", "Wood waste calculator", "/learn/garage-shelving-material-estimate/", "Garage shelving material estimate"],
  ["pantry-pull-out-shelf-planning", "Pantry Pull-Out Shelf Planning", "Plan pantry pull-out shelves with real drawer-slide clearance, shelf loads, face panels, repeated parts, and plywood cut lists.", ["pantry pull out shelves", "pull out shelf cut list", "drawer slide clearance", "cabinet plywood"], "pantry pull-out shelf planning", "opening size, slide requirements, shelf load, drawer-box thickness, face panel, depth, repeated quantities, and kerf", "/templates/drawer-box-cut-list/", "Drawer box cut list template", "/learn/drawer-box-cut-list-basics/", "Drawer box cut list basics"],
  ["cabinet-door-overlay-and-inset-guide", "Cabinet Door Overlay and Inset Guide", "Choose cabinet door overlay or inset dimensions with reveals, hinges, grain direction, edge banding, and cut-list checks.", ["cabinet door overlay", "inset cabinet doors", "cabinet door sizing", "cabinet cut list"], "cabinet-door sizing", "opening dimensions, overlay or inset, reveal, hinge type, door thickness, grain direction, edge treatment, and finish allowance", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/cabinet-door-cut-list-planning/", "Cabinet door cut list planning"],
  ["cabinet-filler-and-scribe-strip-guide", "Cabinet Filler and Scribe Strip Guide", "Plan cabinet fillers and scribe strips for uneven walls, trim, doors, installation clearance, material yield, and cleaner built-ins.", ["cabinet filler strips", "scribe strip guide", "built in cabinet planning", "cabinet installation"], "cabinet filler and scribe planning", "wall variation, cabinet width, door swing, trim depth, filler width, scribe allowance, panel thickness, and installation sequence", "/cut-list-calculator/", "Cut list calculator", "/learn/field-measurement-checklist-before-cut-list/", "Field measurement checklist"],
  ["plywood-grain-matching-guide", "Plywood Grain Matching Guide", "Match plywood grain across cabinet doors, drawer fronts, finished ends, shelves, and panels before rotation rules affect the sheet layout.", ["plywood grain matching", "cabinet grain direction", "veneer plywood layout", "cut list optimizer"], "plywood grain matching", "face veneer, grain direction, panel pairs, door layout, drawer fronts, finished ends, sheet defects, and rotation rules", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/grain-direction-in-plywood-layouts/", "Grain direction in plywood layouts"],
  ["edgebanding-material-estimate-guide", "Edgebanding Material Estimate Guide", "Estimate edge banding by exposed edges, panel sizes, roll length, trim allowance, grain direction, and spare material.", ["edgebanding estimate", "edge banding calculator", "cabinet edge banding", "plywood finish"], "edgebanding material estimation", "panel dimensions, exposed edges, banding width, roll length, grain direction, trim allowance, and spare percentage", "/cut-list-calculator/", "Cut list calculator", "/learn/edge-banding-allowance-in-cut-lists/", "Edgebanding allowance in cut lists"],
  ["plywood-sheet-breakdown-for-beginners", "Plywood Sheet Breakdown for Beginners", "Learn a practical order for breaking down full plywood sheets with reference edges, support, kerf, labels, and safe-sized parts.", ["how to cut plywood sheets", "plywood sheet breakdown", "cut order", "plywood cut plan"], "plywood sheet breakdown", "sheet size, saw method, support, reference edge, kerf, largest parts, rough-cut allowance, labels, and offcuts", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/track-saw-sheet-breakdown-workflow/", "Track saw sheet breakdown workflow"],
  ["circular-saw-plywood-cutting-guide", "Circular Saw Plywood Cutting Guide", "Plan circular-saw plywood cuts with straightedge offsets, support, kerf, rough sizing, layout order, labels, and offcut handling.", ["circular saw plywood cutting", "cut plywood with circular saw", "plywood layout", "saw kerf"], "circular-saw plywood cutting", "saw base offset, blade kerf, sheet support, straightedge, first cuts, finished dimensions, labels, and cleanup cuts", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/kerf-allowance-for-table-saw-and-track-saw/", "Kerf allowance for table saw and track saw"],
  ["table-saw-repeat-cut-workflow", "Table Saw Repeat Cut Workflow", "Make repeated table-saw cuts more consistent with stops, part labels, cut order, kerf, stock checks, and cut-list grouping.", ["table saw repeat cuts", "stop block workflow", "cut list labels", "woodworking accuracy"], "repeated table-saw cutting", "part quantities, stop-block location, reference edge, stock condition, kerf, label system, cut order, and final dimensions", "/cut-list-calculator/", "Cut list calculator", "/learn/cut-list-labeling-system/", "Cut list labeling system"],
  ["one-sheet-plywood-furniture-guide", "One-Sheet Plywood Furniture Guide", "Plan one-sheet plywood furniture by setting realistic dimensions, kerf, structure, edge treatment, repeated parts, and useful offcuts.", ["one sheet plywood furniture", "one sheet project", "plywood cut calculator", "plywood layout"], "one-sheet furniture planning", "sheet size, finished dimensions, top thickness, support structure, kerf, edge treatment, grain rules, and offcut value", "/templates/4x8-plywood-sheet/", "4x8 plywood sheet template", "/learn/one-sheet-plywood-project-planning/", "One-sheet plywood project planning"],
  ["plywood-offcut-size-guide", "Plywood Offcut Size Guide: What Is Worth Keeping?", "Decide which plywood offcuts to keep by size, thickness, material grade, finish face, storage space, and likely future use.", ["plywood offcuts", "keep plywood scraps", "wood scrap storage", "reduce plywood waste"], "plywood offcut decisions", "offcut length, width, thickness, material grade, finish face, defect level, storage space, and upcoming projects", "/wood-waste-calculator/", "Wood waste calculator", "/learn/offcut-storage-system-for-sheet-goods/", "Offcut storage system for sheet goods"],
  ["plywood-delivery-inspection-guide", "Plywood Delivery Inspection Guide", "Inspect plywood delivery for edge damage, moisture, bowing, correct thickness, count, labels, storage, and first-cut readiness.", ["plywood delivery inspection", "check plywood sheets", "plywood storage", "sheet goods delivery"], "plywood delivery inspection", "sheet count, size, thickness, edge damage, moisture, bowing, face grade, storage location, and material labels", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/sheet-goods-delivery-and-storage-checklist/", "Sheet goods delivery and storage checklist"],
  ["workbench-height-and-material-guide", "Workbench Height and Material Guide", "Choose workbench height, top thickness, base structure, storage, casters, material groups, and sheet layout before cutting.", ["workbench height", "workbench material plan", "workbench cut list", "plywood workbench"], "workbench planning", "user height, task type, top thickness, base stiffness, caster height, vise clearance, storage, panel thickness, and kerf", "/templates/workbench-cut-list/", "Workbench cut list template", "/learn/workbench-material-planning-guide/", "Workbench material planning guide"],
  ["french-cleat-tool-holder-planning", "French Cleat Tool Holder Planning", "Plan French-cleat tool holders around tool weight, cleat angle, mounting material, panel thickness, spacing, and repeatable cuts.", ["french cleat tool holders", "french cleat cut list", "tool wall planning", "workshop storage"], "French-cleat holder planning", "tool dimensions, load, cleat angle, wall material, stud positions, holder depth, panel thickness, fasteners, and kerf", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/french-cleat-wall-plywood-layout/", "French cleat wall plywood layout"],
  ["router-table-material-planning-guide", "Router Table Material Planning Guide", "Plan a router table with a stiff top, cabinet base, fence storage, dust collection, drawers, hardware, and plywood layout.", ["router table plan", "router table cut list", "router table cabinet", "workshop furniture"], "router-table material planning", "router lift size, tabletop, fence storage, dust port, drawers, base width, leveling method, panel thickness, and kerf", "/templates/workbench-cut-list/", "Workbench cut list template", "/learn/workbench-material-planning-guide/", "Workbench material planning guide"],
  ["mobile-workbench-caster-planning", "Mobile Workbench Caster Planning", "Plan a mobile workbench around caster height, lock type, load, working height, base stiffness, drawers, and material layout.", ["mobile workbench casters", "workbench height", "mobile workbench plan", "workbench cut list"], "mobile workbench caster planning", "caster height, lock type, tool load, work surface height, base width, stretchers, drawer layout, panel thickness, and fasteners", "/templates/workbench-cut-list/", "Workbench cut list template", "/learn/workbench-material-planning-guide/", "Workbench material planning guide"],
  ["record-cabinet-shelf-span-guide", "Record Cabinet Shelf Span Guide", "Plan record-cabinet shelves for vinyl weight, bay width, support, back panels, dividers, plywood thickness, and a durable cut list.", ["record cabinet shelves", "vinyl storage shelf span", "record cabinet cut list", "plywood shelves"], "record-cabinet shelf planning", "record dimensions, shelf span, load, cabinet depth, dividers, back panel, support method, panel thickness, and edge treatment", "/templates/bookcase-cut-list/", "Bookcase cut list template", "/learn/shelf-span-and-plywood-thickness-guide/", "Shelf span and plywood thickness guide"],
  ["folding-desk-wall-mount-guide", "Folding Desk Wall Mount Guide", "Plan a folding wall desk with stud locations, hinges, supports, desktop depth, folded clearance, fasteners, and cut-list details.", ["folding wall desk", "wall mounted desk", "fold down desk plan", "desk cut list"], "folding desk wall-mount planning", "desk width, folded depth, stud locations, hinge type, support arms, desktop thickness, fasteners, wall material, and clearance", "/templates/desk-cut-list/", "Desk cut list template", "/learn/wall-cabinet-hanging-cleat-guide/", "Wall cabinet hanging cleat planning guide"],
  ["storage-bench-hinge-clearance-guide", "Storage Bench Hinge Clearance Guide", "Plan storage-bench lids with hinge clearance, overhang, safety supports, dividers, seat load, ventilation, and plywood layout.", ["storage bench hinge", "bench lid clearance", "storage bench cut list", "plywood bench"], "storage-bench hinge planning", "bench width, depth, lid overhang, hinge type, safety support, divider spacing, seat load, ventilation, panel thickness, and kerf", "/templates/storage-bench-cut-list/", "Storage bench cut list", "/learn/one-sheet-plywood-project-planning/", "One-sheet plywood project planning"],
  ["pet-furniture-plywood-planning-guide", "Pet Furniture Plywood Planning Guide", "Plan plywood pet furniture with animal dimensions, ventilation, cleaning access, hardware, finishes, panel safety, and cut-list checks.", ["pet furniture plywood", "dog crate furniture plan", "cat cabinet cut list", "DIY pet furniture"], "pet-furniture plywood planning", "pet size, entry opening, ventilation, cleaning access, hardware, top load, finish, panel thickness, and kerf", "/cut-list-calculator/", "Cut list calculator", "/learn/plywood-edge-finishing-planning-guide/", "Plywood edge finishing planning guide"],
  ["kids-storage-cabinet-safety-guide", "Kids Storage Cabinet Safety Guide", "Plan kids storage cabinets with stable proportions, wall anchoring, bin sizing, shelf spacing, rounded-access details, and plywood layout.", ["kids storage cabinet", "toy storage cut list", "cabinet wall anchor", "playroom storage"], "kids-storage cabinet planning", "cabinet size, bin dimensions, shelf spacing, wall anchor points, back panel, edge treatment, door hardware, panel thickness, and kerf", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/cabinet-back-panel-cut-list/", "Cabinet back panel cut list"],
  ["diy-closet-island-planning-guide", "DIY Closet Island Planning Guide", "Plan a closet island with room clearance, drawers, shelves, countertop overhang, feet or casters, and plywood sheet layout.", ["closet island plan", "closet island cut list", "closet drawers", "plywood storage"], "closet-island planning", "walkway clearance, island width, depth, drawer boxes, shelf spacing, countertop overhang, feet, panel thickness, and kerf", "/templates/closet-shelving-cut-list/", "Closet shelving cut list template", "/learn/closet-drawer-tower-material-plan/", "Closet drawer tower material plan"],
  ["custom-wardrobe-planning-guide", "Custom Wardrobe Planning Guide", "Plan a custom wardrobe with hanging bays, drawers, shelves, doors, fillers, backs, tall panels, and a realistic sheet estimate.", ["custom wardrobe plan", "wardrobe cut list", "closet plywood calculator", "built in wardrobe"], "custom wardrobe planning", "wall width, ceiling height, hanging space, drawer count, shelf spacing, door style, fillers, backs, panel thickness, and kerf", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/closet-shelving-cut-list-workflow/", "Closet shelving cut list workflow"],
  ["laundry-room-cabinet-planning-guide", "Laundry Room Cabinet Planning Guide", "Plan laundry-room cabinets with appliance clearance, plumbing access, shelves, doors, fillers, wall cabinets, and sheet-good material groups.", ["laundry room cabinets", "laundry cabinet cut list", "utility room storage", "cabinet planner"], "laundry-room cabinet planning", "appliance size, door swing, plumbing access, vent route, cabinet depth, shelf spacing, fillers, panel thickness, and kerf", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/cabinet-box-cut-list-basics/", "Cabinet box cut list basics"],
  ["bathroom-linen-cabinet-planning-guide", "Bathroom Linen Cabinet Planning Guide", "Plan a bathroom linen cabinet with towel depth, shelf spacing, door swing, wall anchoring, humid-room finishes, and plywood layout.", ["bathroom linen cabinet", "linen cabinet cut list", "bathroom storage", "plywood cabinet"], "bathroom linen cabinet planning", "cabinet width, depth, towel size, shelf spacing, door overlay, wall anchor points, finish, panel thickness, and kerf", "/templates/bookcase-cut-list/", "Bookcase cut list template", "/learn/plywood-grade-selection-for-cabinets/", "Plywood grade selection for cabinets"],
  ["coffee-bar-cabinet-planning-guide", "Coffee Bar Cabinet Planning Guide", "Plan a coffee bar cabinet with appliance clearance, drawers, outlets, cable access, shelves, doors, and plywood material groups.", ["coffee bar cabinet", "coffee station cut list", "coffee bar plywood", "kitchen storage"], "coffee-bar cabinet planning", "appliance size, counter height, outlet location, drawer storage, shelf height, door style, cable access, panel thickness, and kerf", "/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template", "/learn/cabinet-door-cut-list-planning/", "Cabinet door cut list planning"],
  ["media-console-ventilation-guide", "Media Console Ventilation Guide", "Plan media-console storage around component heat, cable routing, remote access, shelf loads, doors, and plywood cut-list dimensions.", ["media console ventilation", "TV stand cut list", "media cabinet plan", "cable management furniture"], "media-console planning", "TV size, component dimensions, ventilation openings, cable paths, shelf load, door style, drawer layout, panel thickness, and kerf", "/templates/desk-cut-list/", "Desk cut list template", "/learn/plywood-edge-finishing-planning-guide/", "Plywood edge finishing planning guide"],
  ["sewing-cabinet-workflow-guide", "Sewing Cabinet Workflow Guide", "Plan a sewing cabinet with machine clearance, fold-out surfaces, thread storage, drawers, cable access, work height, and plywood layout.", ["sewing cabinet plan", "sewing table cut list", "craft room storage", "DIY sewing furniture"], "sewing-cabinet planning", "machine dimensions, work height, fold-out surface, drawer count, thread storage, cable access, support structure, panel thickness, and kerf", "/templates/desk-cut-list/", "Desk cut list template", "/learn/cut-list-labeling-system/", "Cut list labeling system"],
  ["craft-table-storage-planning-guide", "Craft Table Storage Planning Guide", "Plan a craft table with work-surface size, cubbies, drawers, casters, supply storage, edge treatment, and sheet-good material groups.", ["craft table plan", "craft table cut list", "craft room storage", "plywood furniture"], "craft-table storage planning", "table width, depth, height, top thickness, cubby size, drawer count, caster height, supply weight, panel thickness, and kerf", "/templates/workbench-cut-list/", "Workbench cut list template", "/learn/workbench-material-planning-guide/", "Workbench material planning guide"],
  ["playhouse-plywood-material-guide", "Playhouse Plywood Material Guide", "Estimate playhouse plywood for walls, roof decking, openings, trim, exterior panels, kerf, weather exposure, and project waste.", ["playhouse plywood estimate", "playhouse cut list", "DIY playhouse materials", "plywood calculator"], "playhouse material planning", "footprint, wall height, roof shape, window openings, door opening, sheathing thickness, trim, exterior finish, kerf, and spare material", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/how-many-sheets-of-plywood-do-i-need/", "How many sheets of plywood do I need"],
  ["loft-bed-space-planning-guide", "Loft Bed Space Planning Guide", "Plan a loft bed around mattress size, ceiling clearance, ladder placement, platform support, guardrails, storage, and a cut-list review.", ["loft bed plan", "loft bed cut list", "DIY loft bed", "bed platform planning"], "loft-bed space planning", "mattress size, room height, platform height, guardrail height, ladder position, support design, fasteners, panel thickness, and kerf", "/cut-list-calculator/", "Cut list calculator", "/learn/shelf-span-and-plywood-thickness-guide/", "Shelf span and plywood thickness guide"],
  ["storage-bed-drawer-planning-guide", "Storage Bed Drawer Planning Guide", "Plan storage-bed drawers with mattress support, slide clearance, platform structure, access zones, drawer boxes, and plywood sheet layout.", ["storage bed drawers", "platform bed cut list", "bed drawer boxes", "plywood bed"], "storage-bed drawer planning", "mattress size, platform height, drawer dimensions, slide clearance, support slats, room access, panel thickness, and kerf", "/templates/drawer-box-cut-list/", "Drawer box cut list template", "/learn/drawer-box-cut-list-basics/", "Drawer box cut list basics"],
  ["farmhouse-table-material-planning-guide", "Farmhouse Table Material Planning Guide", "Plan a plywood farmhouse table with top structure, base panels, stretchers, edge treatment, grain direction, and sheet layout.", ["farmhouse table plywood", "farmhouse table cut list", "DIY dining table", "plywood table plan"], "farmhouse-table material planning", "table length, width, height, top thickness, base design, stretchers, edge treatment, grain direction, panel thickness, and kerf", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/grain-direction-in-plywood-layouts/", "Grain direction in plywood layouts"],
  ["bar-cart-caster-and-shelf-guide", "Bar Cart Caster and Shelf Guide", "Plan a rolling bar cart with caster height, bottle storage, shelf spacing, tray edges, handles, bracing, and plywood cut-list dimensions.", ["bar cart plan", "bar cart cut list", "rolling cart plywood", "caster shelf spacing"], "bar-cart planning", "cart width, bottle height, shelf spacing, caster height, handle clearance, tray lip, bracing, panel thickness, and kerf", "/cut-list-calculator/", "Cut list calculator", "/learn/mobile-workbench-caster-planning/", "Mobile workbench caster planning"],
  ["diy-plywood-cost-planning-guide", "DIY Plywood Cost Planning Guide", "Turn a plywood cut list into a practical budget for sheets, hardware, edge banding, finish, delivery, waste, and contingency.", ["plywood project cost", "DIY cabinet budget", "plywood cost estimate", "material calculator"], "DIY plywood cost planning", "sheet count, plywood grade, hardware, edge treatment, finish, delivery, tax, waste allowance, and contingency", "/wood-waste-calculator/", "Wood waste calculator", "/learn/project-cost-estimate-from-cut-list/", "Project cost estimate from a cut list"],
  ["material-list-before-hardware-shopping", "Material List Before Hardware Shopping", "Build a complete project shopping list by connecting cut-list parts to slides, hinges, screws, fasteners, edge banding, finish, and spare parts.", ["woodworking shopping list", "cabinet hardware list", "project material list", "cut list planning"], "project shopping-list planning", "part list, hardware requirements, slide sizes, hinge count, fasteners, edge treatment, finish supplies, waste, and spare parts", "/tools/", "WoodCutTool tools hub", "/learn/woodworking-hardware-allowance-guide/", "Woodworking hardware allowance guide"],
  ["cut-list-review-before-cutting-guide", "Cut List Review Before Cutting Guide", "Review a cut list before cutting by checking quantities, stock sizes, kerf, grain, material groups, labels, offcuts, and cut order.", ["cut list review", "check cut list before cutting", "woodworking checklist", "plywood layout"], "pre-cut cut-list review", "part names, quantities, stock size, kerf, grain direction, visible faces, material groups, offcuts, and cut order", "/cut-list-calculator/", "Cut list calculator", "/learn/cut-list-quality-check-before-buying-material/", "Cut list quality check before buying material"],
  ["cut-list-version-control-guide", "Cut List Version Control Guide", "Keep cut-list revisions organized with version names, changed parts, already-cut material, sheet counts, approval notes, and final exports.", ["cut list version control", "cut list revision", "woodworking project changes", "cut list planner"], "cut-list revision control", "revision date, changed dimensions, affected parts, already-cut material, new sheet count, approval notes, and export version", "/apps/cutlist/", "CutList app", "/learn/cut-list-revision-workflow/", "Cut list revision workflow"],
  ["multi-room-plywood-planning-guide", "Multi-Room Plywood Planning Guide", "Plan plywood across several rooms by separating measurements, cabinet groups, waste, delivery batches, labels, and revision notes.", ["multi room plywood estimate", "whole home cabinet planning", "material calculator", "plywood project plan"], "multi-room plywood planning", "room measurements, cabinet types, material groups, repeated parts, waste allowance, delivery batches, labels, and revision notes", "/tools/", "WoodCutTool tools hub", "/learn/multi-room-material-estimate-workflow/", "Multi-room material estimate workflow"],
  ["rental-furniture-material-planning-guide", "Rental Furniture Material Planning Guide", "Plan repeatable rental furniture with standard dimensions, replacement parts, durable materials, hardware, waste, and cost-aware sheet layouts.", ["rental furniture plan", "Airbnb furniture materials", "repeatable furniture", "plywood project cost"], "rental-furniture material planning", "room count, furniture dimensions, repeat quantities, material grade, finish, hardware, replacement parts, waste, and delivery", "/wood-waste-calculator/", "Wood waste calculator", "/learn/multi-room-material-estimate-workflow/", "Multi-room material estimate workflow"],
  ["small-shop-lumber-rack-planning-guide", "Small Shop Lumber Rack Planning Guide", "Plan a small-shop lumber rack around stock lengths, wall structure, load, cantilever arms, plywood storage, fasteners, and aisle clearance.", ["small shop lumber rack", "lumber storage plan", "wood rack cut list", "shop organization"], "small-shop lumber-rack planning", "board lengths, sheet goods, wall studs, rack depth, arm spacing, load, fasteners, floor clearance, and kerf", "/cut-list-calculator/", "Cut list calculator", "/learn/sheet-goods-delivery-and-storage-checklist/", "Sheet goods delivery and storage checklist"],
  ["tool-chest-drawer-planning-guide", "Tool Chest Drawer Planning Guide", "Plan tool-chest drawers around tool size, weight, handle clearance, dividers, slides, case reinforcement, and plywood cut lists.", ["tool chest drawers", "tool chest cut list", "drawer planning", "workshop storage"], "tool-chest drawer planning", "tool inventory, drawer dimensions, load, slide requirements, dividers, handle clearance, case structure, panel thickness, and kerf", "/templates/drawer-box-cut-list/", "Drawer box cut list template", "/learn/drawer-box-cut-list-basics/", "Drawer box cut list basics"],
  ["entryway-shoe-cabinet-planning-guide", "Entryway Shoe Cabinet Planning Guide", "Plan a slim entryway shoe cabinet with real shoe depth, tilt-out or shelf storage, wall anchoring, ventilation, doors, and plywood layout.", ["entryway shoe cabinet", "shoe cabinet cut list", "slim shoe storage", "entryway plywood"], "entryway shoe-cabinet planning", "available depth, shoe size, door or tilt-out hardware, wall clearance, ventilation, shelf angle, panel thickness, and kerf", "/cut-list-calculator/", "Cut list calculator", "/learn/wall-cabinet-hanging-cleat-guide/", "Wall cabinet hanging cleat planning guide"],
  ["project-material-delivery-planning-guide", "Project Material Delivery Planning Guide", "Plan project-material delivery around sheet count, vehicle access, helpers, storage, material groups, damage checks, and first-cut staging.", ["material delivery planning", "plywood delivery", "sheet goods storage", "project material list"], "project-material delivery planning", "sheet count, sheet size, vehicle access, helpers, storage space, material groups, inspection checks, weather exposure, and first cuts", "/plywood-cut-calculator/", "Plywood cut calculator", "/learn/sheet-goods-delivery-and-storage-checklist/", "Sheet goods delivery and storage checklist"]
];

articles.push(...learnExpansion20260715.map(makeLearnExpansionArticle));
articles.push(...learnResearchExpansion20260718);
articles.push(...learnPillarExpansion20260721);
articles.push(...learnHandoffExpansion20260724);
articles.push(plywoodStripReservationGuide);

const learnOpeningOverrides = new Map([
  ["cut-list-revision-workflow", "A cut-list revision workflow traces one design or field change through every affected part, material group, layout, purchase, label, and already-cut piece before the new revision is released. Its purpose is impact control: identify what changed, stop work that may now be wrong, and prove which downstream records need replacement."],
  ["cut-list-version-control-guide", "Cut-list version control gives every released plan a stable identity and retained history. It defines revision names, dates, change notes, approvals, superseded exports, and the one current shop file so an earlier PDF or layout cannot silently return to production."],
  ["one-sheet-plywood-project-planning", "One-sheet plywood project planning begins with an admission test: can the complete project, including repeated parts, kerf, trim, grain limits, and required spares, produce a complete layout on one declared sheet? If any required part is rejected or omitted, the project is not a one-sheet result."],
  ["one-sheet-plywood-furniture-guide", "One-sheet plywood furniture planning starts after the one-sheet constraint is plausible and asks whether the resulting furniture is structurally and practically complete. Panel thickness, joinery, loads, edge treatment, repeated furniture parts, and useful offcuts must work together rather than merely fitting rectangles on a sheet."],
]);

for (const article of articles) {
  if (calculatorArticles[article.slug]) Object.assign(article, calculatorArticles[article.slug], { dateModified: "2026-12-27" });
  if (learnOpeningOverrides.has(article.slug)) article.intro = learnOpeningOverrides.get(article.slug);
}

const legacyLearnHubs = [
  { slug: "deck", h1: "Deck Planning Guides", description: "Deck material, footing, stair, railing, and layout guides.", keywords: ["deck planning"], cluster: "stairs-construction" },
  { slug: "fence", h1: "Fence Planning Guides", description: "Fence layout, material, post, gate, and installation planning guides.", keywords: ["fence planning"], cluster: "installation-field-fit" },
  { slug: "plywood", h1: "Plywood Planning Guides", description: "Plywood selection, layout, cutting, grain, kerf, and waste guides.", keywords: ["plywood planning"], cluster: "plywood-sheet-goods" },
  { slug: "roofing", h1: "Roofing Planning Guides", description: "Roofing material, sheathing, slope, and project-estimation guides.", keywords: ["roofing planning"], cluster: "estimating-purchasing" },
  { slug: "stairs", h1: "Stair Planning Guides", description: "Stair rise, run, stringer, landing, headroom, and material guides.", keywords: ["stair planning"], cluster: "stairs-construction" },
  { slug: "woodworking", h1: "Woodworking Planning Guides", description: "Woodworking cut lists, material estimation, project, and shop workflow guides.", keywords: ["woodworking planning"], cluster: "shop-workflow" },
];

const allLearnPages = [...articles, ...landingPages, ...legacyLearnHubs];

const duplicateLearnSlugs = [...allLearnPages.reduce((counts, page) => {
  counts.set(page.slug, (counts.get(page.slug) || 0) + 1);
  return counts;
}, new Map()).entries()].filter(([, count]) => count > 1).map(([slug]) => slug);

if (duplicateLearnSlugs.length) {
  throw new Error(`Duplicate Learn slugs: ${duplicateLearnSlugs.join(", ")}`);
}

// slug -> h1, for building cross-link anchors
const pageTitleBySlug = Object.fromEntries(allLearnPages.map((p) => [p.slug, p.h1]));

const learnClusterMatchers = {
  "layout-optimization": /optimization|sheet layout|sheet-layout|layout planning|waste|calculator workflow/,
  "cabinet-planning": /cabinet|drawer|wardrobe|closet|pantry|vanity|toe[ -]kick|kitchen/,
  "plywood-sheet-goods": /plywood|sheet goods|sheet-goods|veneer|grain direction|mdf|melamine|edge band/,
  "cutting-quality": /kerf|saw|cutting|reference edge|dado|rabbet|machining|first.article|repeated part/,
  "installation-field-fit": /field measurement|installation|install|renter|small.space|delivery|wall fit/,
  "estimating-purchasing": /estimate|estimation|cost|board foot|lumber buying|purchase|shopping|hardware allowance|material list/,
  "shop-workflow": /workshop|workbench|shop |tool chest|lumber rack|offcut|production/,
  "furniture-projects": /furniture|table|bed |bench|cart|shelf|storage|playhouse|media console|coffee bar|sewing|craft/,
  "stairs-construction": /stair|stringer|deck/,
  "tile-planning": /tile|backsplash|grout/,
  "quilt-planning": /quilt|fabric|yardage|binding|batting/,
  "cut-list-operations": /cut list|cut-list|cutlist|part id|label|revision|shop handoff/,
};

const learnClusters = learnClusterProfiles.map((cluster) => ({
  ...cluster,
  match: learnClusterMatchers[cluster.id],
}));

const learnClusterById = new Map(learnClusters.map((cluster) => [cluster.id, cluster]));
const learnClusterMatchPriority = [
  "stairs-construction",
  "tile-planning",
  "quilt-planning",
  "cabinet-planning",
  "plywood-sheet-goods",
  "cutting-quality",
  "installation-field-fit",
  "shop-workflow",
  "furniture-projects",
  "estimating-purchasing",
  "layout-optimization",
  "cut-list-operations",
];

const learnClusterIntentOverrides = [
  { id: "cabinet-planning", match: /^(cabinet-box-cut-list-basics|cabinet-door-cut-list-planning|wall-cabinet-plywood-layout-guide|face-frame-material-estimate-guide) / },
  {
    id: "layout-optimization",
    match: /what-is-cut-list-optimization|cut-list-optimizer|plywood-cutting-optimization|sheet-layout-optimization|how-to-reduce-plywood-waste|how-many-sheets-of-plywood|best-plywood-sheet-size|can-you-rotate-plywood|plywood-yield|should-you-buy-an-extra-sheet|sheet-cutting-calculator|best-woodworking-calculator-workflow|choosing-between-calculator-template-and-app|why-plywood-cut-layout/,
  },
  {
    id: "shop-workflow",
    match: /diy-workshop|french-cleat|mobile-workbench|offcut|router-table|small-shop-lumber-rack|table-saw-cut-sequence|table-saw-repeat|tool-chest|workbench-material|project-material-delivery|sheet-goods-delivery|reusable-offcut/,
  },
  {
    id: "furniture-projects",
    match: /bar-cart|bathroom-linen|built-in-bookcase|closet-drawer-tower|coffee-bar|craft-table|custom-wardrobe|diy-closet-island|entryway-shoe|farmhouse-table|folding-desk|garage-shelving|home-office|kids-storage|loft-bed|media-console|mudroom-locker|one-sheet-plywood-furniture|one-sheet-plywood-project|pantry-pull-out|pet-furniture|playhouse|rental-furniture|sewing-cabinet|storage-bed|storage-bench|under-stair|workbench-height/,
  },
];

function learnClusterId(page) {
  if (page.cluster) {
    if (!learnClusterById.has(page.cluster)) throw new Error(`Unknown Learn cluster ${page.cluster} for ${page.slug}`);
    return page.cluster;
  }
  const text = `${page.slug} ${page.h1} ${page.description} ${(page.keywords || []).join(" ")}`.toLowerCase();
  const intentOverride = learnClusterIntentOverrides.find((entry) => entry.match.test(text));
  if (intentOverride) return intentOverride.id;
  return learnClusterMatchPriority
    .map((id) => learnClusterById.get(id))
    .find((cluster) => cluster.match.test(text))?.id || "cut-list-operations";
}

function learnPageHierarchy(page) {
  const cluster = learnClusterById.get(learnClusterId(page));
  if (!cluster) throw new Error(`Missing Learn cluster hierarchy for ${page.slug}`);

  const topicRoute = `/learn/topics/${cluster.id}/`;
  const topicName = `${cluster.title} Guides`;
  return {
    cluster,
    topicRoute,
    breadcrumbTrail: [
      ["Home", "/"],
      ["Learn", "/learn/"],
      [topicName, topicRoute],
      [page.h1, `/learn/${page.slug}/`],
    ],
    visibleBreadcrumb: `<p class="breadcrumb"><a href="/">Home</a> / <a href="/learn/">Learn</a> / <a href="${topicRoute}">${escapeHtml(topicName)}</a> / ${escapeHtml(page.h1)}</p>`,
    isPartOf: {
      "@type": "CollectionPage",
      name: topicName,
      url: `${siteUrl}${topicRoute}`,
    },
  };
}

const learnPagesByCluster = new Map(learnClusters.map((cluster) => [
  cluster.id,
  allLearnPages.filter((page) => learnClusterId(page) === cluster.id),
]));

for (const cluster of learnClusters) {
  if (!pageTitleBySlug[cluster.pillarSlug]) throw new Error(`Missing Learn pillar page: ${cluster.pillarSlug}`);
  if (!learnPagesByCluster.get(cluster.id)?.length) throw new Error(`Empty Learn cluster: ${cluster.id}`);
  if (!cluster.match) throw new Error(`Missing Learn cluster matcher: ${cluster.id}`);
  if (cluster.sequence.length !== 4) throw new Error(`Learn cluster ${cluster.id} must define four workflow stages.`);
  if (cluster.actions.length !== 4) throw new Error(`Learn cluster ${cluster.id} must define four practical actions.`);
  if (cluster.faqs.length !== 3) throw new Error(`Learn cluster ${cluster.id} must define three FAQs.`);
}

// G2 + G3: for each article, the sibling guides it links to (lateral spokes)
// and the tools it links back to. Every non-pillar page links to the pillar.
// Tool back-links here are what give stair / tile / quiltfit inbound links from /learn (G3).
const relatedMap = {
  // pillar: links DOWN to key supporting articles
  "what-is-cut-list-optimization": {
    guides: ["how-to-read-a-cut-list", "cut-list-planner", "how-to-reduce-plywood-waste"],
    tools: [["/cut-list-calculator/", "Cut list calculator"], ["/apps/cutlist/", "CutList app"]]
  },
  "how-to-read-a-cut-list": {
    guides: ["what-is-cut-list-optimization", "cut-list-planner", "saw-kerf-explained"],
    tools: [["/cut-list-calculator/", "Cut list calculator"], ["/apps/cutlist/", "CutList app"]]
  },
  "how-to-reduce-plywood-waste": {
    guides: ["what-is-cut-list-optimization", "saw-kerf-explained", "how-many-sheets-of-plywood-do-i-need"],
    tools: [["/plywood-cut-calculator/", "Plywood cut calculator"], ["/wood-waste-calculator/", "Wood waste calculator"], ["/research/plywood-project-yield-benchmarks/", "Plywood yield benchmark", "Dataset"], ["/research/edge-trim-allowance-impact/", "Edge trim allowance dataset", "Dataset"]]
  },
  "saw-kerf-explained": {
    guides: ["what-is-cut-list-optimization", "how-to-read-a-cut-list", "how-to-reduce-plywood-waste"],
    tools: [["/plywood-cut-calculator/", "Plywood cut calculator"], ["/cut-list-calculator/", "Cut list calculator"], ["/research/saw-kerf-sheet-count-impact/", "Saw kerf benchmark", "Dataset"], ["/research/project-kerf-sensitivity-matrix/", "Project kerf sensitivity matrix", "Dataset"]]
  },
  "how-many-sheets-of-plywood-do-i-need": {
    guides: ["what-is-cut-list-optimization", "how-to-reduce-plywood-waste", "sheet-layout-optimization"],
    tools: [["/plywood-cut-calculator/", "Plywood cut calculator"], ["/templates/kitchen-cabinet-cut-list/", "Kitchen cabinet cut list template"], ["/research/plywood-project-yield-benchmarks/", "Plywood yield benchmark", "Dataset"], ["/research/plywood-sheet-size-comparison/", "Plywood sheet size comparison", "Dataset"]]
  },
  "best-woodworking-calculator-workflow": {
    guides: ["what-is-cut-list-optimization", "woodworking-material-calculator", "diy-wood-project-estimation"],
    tools: [["/tools/", "All WoodCutTool tools"], ["/quiltfit/", "QuiltFit calculator"]]
  },
  "diy-workshop-planning-guide": {
    guides: ["what-is-cut-list-optimization", "diy-wood-project-estimation", "best-woodworking-calculator-workflow"],
    tools: [["/stair-stringer-calculator/", "Stair stringer calculator"], ["/stringer/", "Stringer tool"]]
  },
  "material-estimation-for-carpentry": {
    guides: ["what-is-cut-list-optimization", "woodworking-material-calculator", "diy-wood-project-estimation"],
    tools: [["/board-foot-calculator/", "Board foot calculator"], ["/tile-calculator/", "Tile calculator"], ["/stair-stringer-calculator/", "Stair stringer calculator"]]
  },
  // landing pages
  "plywood-cutting-optimization": {
    guides: ["what-is-cut-list-optimization", "sheet-layout-optimization", "how-many-sheets-of-plywood-do-i-need"],
    tools: [["/plywood-cut-calculator/", "Plywood cut calculator"], ["/research/plywood-project-yield-benchmarks/", "Plywood yield benchmark", "Dataset"]]
  },
  "woodworking-material-calculator": {
    guides: ["what-is-cut-list-optimization", "material-estimation-for-carpentry", "best-woodworking-calculator-workflow"],
    tools: [["/board-foot-calculator/", "Board foot calculator"]]
  },
  "cut-list-planner": {
    guides: ["what-is-cut-list-optimization", "how-to-read-a-cut-list", "best-woodworking-calculator-workflow"],
    tools: [["/cut-list-calculator/", "Cut list calculator"]]
  },
  "diy-wood-project-estimation": {
    guides: ["what-is-cut-list-optimization", "diy-workshop-planning-guide", "material-estimation-for-carpentry"],
    tools: [["/tile-calculator/", "Tile calculator"], ["/quiltfit/", "QuiltFit calculator"]]
  },
  "sheet-layout-optimization": {
    guides: ["what-is-cut-list-optimization", "plywood-cutting-optimization", "how-many-sheets-of-plywood-do-i-need"],
    tools: [["/plywood-cut-calculator/", "Plywood cut calculator"], ["/research/grain-direction-rotation-sheet-count-impact/", "Grain direction benchmark", "Research"], ["/research/plywood-sheet-size-comparison/", "Plywood sheet size comparison", "Dataset"]]
  }
};

for (const article of [
  ...learnResearchExpansion20260718,
  ...learnPillarExpansion20260721,
  ...learnHandoffExpansion20260724,
  plywoodStripReservationGuide,
]) {
  relatedMap[article.slug] = {
    guides: article.relatedGuides,
    tools: article.relatedTools
  };
}

function relatedGuidesSection(slug) {
  const rel = relatedMap[slug];
  if (!rel) return "";
  const guideCards = (rel.guides || [])
    .filter((g) => pageTitleBySlug[g] && g !== slug)
    .map(
      (g) =>
        `<a href="/learn/${g}/"><span>Guide</span><strong>${escapeHtml(pageTitleBySlug[g])}</strong></a>`
    )
    .join("\n          ");
  const toolCards = (rel.tools || [])
    .map(([href, label, type = "Tool"]) => `<a href="${href}"><span>${escapeHtml(type)}</span><strong>${escapeHtml(label)}</strong></a>`)
    .join("\n          ");
  return `<section class="related-tools-guides">
        <p class="eyebrow">Related guides</p>
        <h2>Keep reading and pick the right tool</h2>
        <div class="related-grid">
          ${guideCards}
          ${toolCards}
        </div>
      </section>`;
}

function pillarClusterSection(page) {
  const cluster = learnClusterById.get(learnClusterId(page));
  const pages = learnPagesByCluster.get(cluster.id) || [];
  const currentIndex = pages.findIndex((candidate) => candidate.slug === page.slug);
  const related = [];
  const seen = new Set([page.slug, cluster.pillarSlug]);
  if (currentIndex !== -1 && pages.length > 1) {
    for (let distance = 1; related.length < 3 && distance < pages.length; distance += 1) {
      for (const direction of [1, -1]) {
        const candidate = pages[(currentIndex + direction * distance + pages.length) % pages.length];
        if (!candidate || seen.has(candidate.slug)) continue;
        seen.add(candidate.slug);
        related.push(candidate);
        if (related.length >= 3) break;
      }
    }
  }

  const cards = [
    ...(page.slug === cluster.pillarSlug ? [] : [{ slug: cluster.pillarSlug, h1: pageTitleBySlug[cluster.pillarSlug], label: "Main guide" }]),
    ...related.map((candidate) => ({ ...candidate, label: "Cluster guide" })),
  ];

  return `<section class="related-tools-guides learn-cluster-links">
        <p class="eyebrow">${escapeHtml(cluster.title)}</p>
        <h2>Related guides for your project</h2>
        <p>${escapeHtml(cluster.description)}</p>
        <div class="related-grid">
          ${cards.map((candidate) => `<a href="/learn/${candidate.slug}/"><span>${escapeHtml(candidate.label)}</span><strong>${escapeHtml(candidate.h1)}</strong></a>`).join("\n          ")}
          <a href="/learn/topics/${cluster.id}/"><span>Topic hub</span><strong>Browse all ${escapeHtml(cluster.title)} guides</strong></a>
        </div>
      </section>`;
}

function articleJsonLd(article) {
  const hierarchy = learnPageHierarchy(article);
  const graph = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.description,
    url: `${siteUrl}/learn/${article.slug}/`,
    mainEntityOfPage: `${siteUrl}/learn/${article.slug}/`,
    isPartOf: hierarchy.isPartOf,
    keywords: article.keywords.join(", "),
    ...(article.datePublished ? { datePublished: article.datePublished } : {}),
    dateModified: article.dateModified || "2026-07-16",
    author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: `${siteUrl}/about/` },
    publisher: {
      "@type": "Organization",
      name: "WoodCutTool",
      url: `${siteUrl}/`,
      logo: { "@type": "ImageObject", url: `${siteUrl}/assets/icons/icon-512.png` }
    },
    ...(usesWoodworkingImages(article) ? {
      image: `${siteUrl}${woodworkingImageFor(`${article.slug} ${article.h1} ${article.description}`).src}`
    } : {})
  };
  return `<script type="application/ld+json">
  ${JSON.stringify(graph, null, 2)}
  </script>`;
}

function practicalLinks(page) {
  const topic = learnClusterById.get(page.slug === "plywood-cut-list-calculator" ? "layout-optimization" : learnClusterId(page));
  const links = topic.actions.filter(([href]) => href !== `/learn/${page.slug}/`).slice(0, 2);
  return `<section class="article-application-panel">
        <p class="eyebrow">Try it on your project</p>
        <div class="related-grid">${links.map(([href, label, type]) => `<a href="${escapeHtml(href)}"><span>${escapeHtml(type)}</span><strong>${escapeHtml(label)}</strong></a>`).join("")}</div>
      </section>`;
}

function toolLinks(page) {
  const supportsCutList = !page || learnContextSupportsCutList(learnClusterId(page));
  if (!supportsCutList) {
    return `<section class="related-tools-guides">
        <p class="eyebrow">Related tools</p>
        <h2>Choose the tool that matches this project</h2>
        <div class="related-grid">
          <a href="/tools/"><span>Hub</span><strong>All WoodCutTool tools</strong></a>
          <a href="/troubleshooting/"><span>Diagnose</span><strong>Woodworking troubleshooting library</strong></a>
        </div>
      </section>`;
  }
  return `<section class="related-tools-guides">
        <p class="eyebrow">Related tools</p>
        <h2>Use the tools mentioned in this guide</h2>
        <div class="related-grid">
          <a href="/tools/"><span>Hub</span><strong>All WoodCutTool tools</strong></a>
          <a href="/apps/cutlist/"><span>App</span><strong>CutList cut list optimizer</strong></a>
          <a href="/plywood-cut-calculator/"><span>Calculator</span><strong>Plywood cut calculator</strong></a>
          <a href="/cut-list-calculator/"><span>Calculator</span><strong>Cut list calculator</strong></a>
          <a href="/wood-waste-calculator/"><span>Calculator</span><strong>Wood waste calculator</strong></a>
          <a href="/board-foot-calculator/"><span>Calculator</span><strong>Board foot calculator</strong></a>
        </div>
      </section>`;
}

function planningTransition(page) {
  if (!learnContextSupportsCutList(learnClusterId(page))) {
    return `<section><h2>When to move from learning to planning</h2><p>Reading is useful while you are choosing a method, but the project becomes real when its dimensions, quantities, constraints, and safety checks are tested. Open the <a href="/tools/">tools hub</a>, choose the calculator that matches this material or project type, and verify the result before buying or cutting.</p></section>`;
  }
  return `<section><h2>When to move from learning to planning</h2><p>Reading is useful when you are choosing a method, but the project becomes real when dimensions, quantities, material costs, and waste are entered into a tool. If the article describes the problem you are facing, the next step is to test your own numbers. Start with the <a href="/tools/">tools hub</a>, choose the calculator that matches the material, and compare the result before buying stock. For plywood and cabinet projects, move the final plan into <a href="/apps/cutlist/">CutList</a> so the layout can be saved, reopened, exported, and used at the saw.</p></section>`;
}

function learnConversionSection(page) {
  if (!learnContextSupportsCutList(learnClusterId(page))) {
    return `<section class="inline-cta-section"><div class="inline-cta"><p>${escapeHtml(page.cta || page.recommendation || "Use the matching calculator to test the method with your own inputs.")}</p><div class="cta-row"><a class="button" href="/tools/">Choose the matching tool</a></div></div></section>`;
  }
  return cutlistConversionCta({
    context: "guide",
    source: "learn-guide",
    title: `Apply ${page.h1.toLowerCase()} to a saved project`,
    description: "Test the method with your own dimensions first. Use CutList when the reviewed plywood plan needs saved revisions, offline access, a cutting sequence, or a Pro PDF handoff.",
    secondaryHref: "/tools/",
    secondaryLabel: "Use a browser calculator first",
  });
}

function recommendedNextStep(page) {
  if (!learnContextSupportsCutList(learnClusterId(page))) {
    return `<section><h2>Recommended next step</h2><p>Open the related browser calculator and test the method with your own dimensions, quantities, and constraints. Keep this guide beside the result as a checklist, then verify the plan against the actual material or field measurements before work begins. Record the assumptions that changed the result, confirm them with the installer or fabricator, and keep the dated calculation with the project notes so later revisions can be checked against the same baseline.</p></section>`;
  }
  return `<section><h2>Recommended next step</h2><p>If you only need a quick estimate, open the related browser calculator and run the first pass. If the plywood or cabinet job has many parts, expensive material, or changing measurements, use CutList as the saved project workspace after reviewing the browser result. That creates a clear path from learning the method to checking the layout, preserving revisions, and carrying a cutting sequence to the shop.</p></section>`;
}

function landingToolRecommendation(page) {
  const appAction = learnContextSupportsCutList(learnClusterId(page))
    ? '<a class="button secondary" href="/apps/cutlist/">Open CutList</a>'
    : "";
  return `<section class="inline-cta-section">
        <div class="inline-cta">
          <p><strong>Tool recommendation:</strong> ${escapeHtml(page.recommendation)}</p>
          <div class="cta-row"><a class="button" href="/tools/">Explore WoodCutTool tools</a>${appAction}</div>
        </div>
      </section>`;
}

function articlePage(article) {
  const hierarchy = learnPageHierarchy(article);
  const maker = makerByRoute.get(`/learn/${article.slug}/`);
  const followUp = [
    ...(maker ? [] : [planningTransition(article), recommendedNextStep(article), learnConversionSection(article)]),
    pillarClusterSection(article),
    relatedGuidesSection(article.slug),
    ...(maker ? [] : [toolLinks(article)])
  ].join("\n      ");
  return `<!doctype html>
<html lang="en">
${head({
    title: `${article.seoTitle} | WoodCutTool`,
    description: article.description,
    canonical: `${siteUrl}/learn/${article.slug}/`,
    jsonLd: articleJsonLd(article),
    ogType: "article",
    preloadImage: usesWoodworkingImages(article)
      ? woodworkingImageFor(`${article.slug} ${article.h1} ${article.description}`, 0).src
      : ""
  })}
<body>
  ${breadcrumbJsonLd(hierarchy.breadcrumbTrail)}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Learn")}
  <main id="main" class="article-shell">
    <article class="article-body">
      ${hierarchy.visibleBreadcrumb}
      <p class="eyebrow">WoodCutTool Learn</p>
      <h1>${escapeHtml(article.h1)}</h1>
      <p class="lead">${escapeHtml(article.intro)}</p>${learnWoodImageAfter(article, 0, "hero")}
      <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a> · Built to help readers move from a concept to a checked material or cutting plan.</p>
      ${maker ? guideActions(maker.key) : practicalLinks(article)}
      ${learnArticleSections(article)}
      ${followUp}
    </article>
  </main>
  ${footer()}
</body>
</html>
`;
}

function landingJsonLd(page) {
  const hierarchy = learnPageHierarchy(page);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: page.h1,
        headline: page.h1,
        description: page.description,
        url: `${siteUrl}/learn/${page.slug}/`,
        mainEntityOfPage: `${siteUrl}/learn/${page.slug}/`,
        isPartOf: hierarchy.isPartOf,
        keywords: page.keywords.join(", "),
        ...(usesWoodworkingImages(page) ? {
          image: `${siteUrl}${woodworkingImageFor(`${page.slug} ${page.h1} ${page.description}`).src}`
        } : {})
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: {
            "@type": "Answer",
            text
          }
        }))
      }
    ]
  };
  return `<script type="application/ld+json">
  ${JSON.stringify(graph, null, 2)}
  </script>`;
}

function faqSection(page) {
  return `<section>
        <h2>FAQ</h2>
        <div class="faq-list">
          ${page.faqs.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("\n          ")}
        </div>
      </section>`;
}

function internalLinksSection(page) {
  return `<section class="related-tools-guides">
        <p class="eyebrow">Related resources</p>
        <h2>Continue planning with WoodCutTool</h2>
        <div class="related-grid">
          ${page.links.map(([href, label]) => `<a href="${href}"><span>Recommended</span><strong>${escapeHtml(label)}</strong></a>`).join("\n          ")}
        </div>
      </section>`;
}

function landingPage(page) {
  const hierarchy = learnPageHierarchy(page);
  return `<!doctype html>
<html lang="en">
${head({
    title: `${page.seoTitle} | WoodCutTool`,
    description: page.description,
    canonical: `${siteUrl}/learn/${page.slug}/`,
    jsonLd: landingJsonLd(page),
    ogType: "article",
    preloadImage: usesWoodworkingImages(page)
      ? woodworkingImageFor(`${page.slug} ${page.h1} ${page.description}`, 0).src
      : ""
  })}
<body>
  ${breadcrumbJsonLd(hierarchy.breadcrumbTrail)}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Learn")}
  <main id="main" class="article-shell">
    <article class="article-body">
      ${hierarchy.visibleBreadcrumb}
      <p class="eyebrow">Planning guide</p>
      <h1>${escapeHtml(page.h1)}</h1>
      <p class="lead">${escapeHtml(page.description)}</p>${learnWoodImageAfter(page, 0, "hero")}
      ${practicalLinks(page)}
      <section>
        <h2>The problem</h2>
        <p>${escapeHtml(page.problem)}</p>
      </section>
      <section>
        <h2>Step-by-step solution</h2>
        <div class="steps-grid">
          ${page.steps.map(([heading, body], index) => `<article class="step-card"><span>${index + 1}</span><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n          ")}
        </div>
      </section>${learnWoodImageAfter(page, 1)}
      ${landingToolRecommendation(page)}
      ${faqSection(page)}
      ${learnConversionSection(page)}
      ${pillarClusterSection(page)}
      ${relatedGuidesSection(page.slug) || internalLinksSection(page)}
    </article>
  </main>
  ${footer()}
</body>
</html>
`;
}

function learnJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/learn/#collection`,
        name: "WoodCutTool Learn",
        url: `${siteUrl}/learn/`,
        description: `Browse ${allLearnPages.length} guides organized into 12 woodworking topics for cut lists, cabinets, plywood, cutting quality, estimating, installation, and project workflows.`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: allLearnPages.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: article.h1,
            url: `${siteUrl}/learn/${article.slug}/`
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/learn/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Learn", item: `${siteUrl}/learn/` },
        ],
      },
    ],
  };
  return `<script type="application/ld+json">
  ${JSON.stringify(graph, null, 2)}
  </script>`;
}

function learnTopicHubJsonLd(cluster, pages) {
  const canonical = `${siteUrl}/learn/topics/${cluster.id}/`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${cluster.title} Guides`,
        headline: `${cluster.title} Guides`,
        description: cluster.opening,
        url: canonical,
        mainEntityOfPage: canonical,
        dateModified: "2026-07-26",
        isPartOf: { "@type": "CollectionPage", name: "WoodCutTool Learn", url: `${siteUrl}/learn/` },
        about: { "@type": "Thing", name: cluster.title },
      },
      {
        "@type": "ItemList",
        name: `${cluster.title} guide directory`,
        numberOfItems: pages.length,
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.h1,
          url: `${siteUrl}/learn/${page.slug}/`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: cluster.faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return `<script type="application/ld+json">
  ${JSON.stringify(graph, null, 2)}
  </script>`;
}

function learnTopicHubPage(cluster) {
  const pages = learnPagesByCluster.get(cluster.id) || [];
  const pillar = pages.find((page) => page.slug === cluster.pillarSlug);
  const supportingPages = pages.filter((page) => page.slug !== cluster.pillarSlug);
  const sourceRoute = `/learn/topics/${cluster.id}/`;
  const pillarRoute = `/learn/${cluster.pillarSlug}/`;
  const orderedPages = [pillar, ...supportingPages].filter(Boolean);
  const description = `Browse ${pages.length} ${cluster.title.toLowerCase()} guides, then follow a checked path from project inputs to evidence, release decisions, and practical tools.`;

  if (description.length < 90 || description.length > 160) {
    throw new Error(`Learn topic meta description length ${description.length} for ${cluster.id}.`);
  }

  return `<!doctype html>
<html lang="en">
${head({
    title: `${cluster.title} Guide Hub | WoodCutTool`,
    description,
    canonical: `${siteUrl}/learn/topics/${cluster.id}/`,
    jsonLd: learnTopicHubJsonLd(cluster, orderedPages),
  })}
<body>
  ${breadcrumbJsonLd([["Home", "/"], ["Learn", "/learn/"], [cluster.title, `/learn/topics/${cluster.id}/`]])}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Learn")}
  <main id="main" class="learn-page learn-topic-page">
    <section class="page-hero">
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/learn/">Learn</a> / ${escapeHtml(cluster.title)}</p>
      <p class="eyebrow">Learn topic hub · ${pages.length} guides</p>
      <h1>${escapeHtml(cluster.title)} Guides</h1>
      <p class="lead">${escapeHtml(cluster.opening)}</p>
      <div class="hero-actions"><a class="button" href="${pillarRoute}" data-conversion-event="pillar_guide_click" data-conversion-cluster="${escapeHtml(cluster.id)}" data-conversion-source-route="${sourceRoute}" data-conversion-placement="hero" data-conversion-destination-type="pillar-guide" data-conversion-destination-route="${pillarRoute}">Read the main guide</a><a class="button secondary" href="#guide-directory">Browse all ${pages.length} guides</a></div>
    </section>

    <section class="section">
      <div class="research-metrics" aria-label="${escapeHtml(cluster.title)} topic summary">
        <article class="research-metric"><span>Guides</span><strong>${pages.length}</strong><small>One method or project decision per page</small></article>
        <article class="research-metric"><span>Main guide</span><strong>1</strong><small>${escapeHtml(pageTitleBySlug[cluster.pillarSlug])}</small></article>
        <article class="research-metric"><span>Workflow</span><strong>4 stages</strong><small>Input, verify, release, preserve</small></article>
        <article class="research-metric"><span>Quality gate</span><strong>Evidence</strong><small>Source, owner, revision, and stop condition</small></article>
      </div>
    </section>

    <section class="section">
      <div class="section-heading compact">
        <p class="eyebrow">Getting started</p>
        <h2>${escapeHtml(cluster.query)}</h2>
        <p>Work through the four steps below with your own measurements. Keep a copy of the original dimensions and assumptions. If a check fails, change one input at a time and compare the result with your first version.</p>
      </div>
      <div class="steps-grid">
        ${cluster.sequence.map(([heading, body], index) => `<article class="step-card"><span>${index + 1}</span><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(body)}</p></article>`).join("\n        ")}
      </div>
    </section>

    <section class="section learn-topic-evidence">
      <article class="research-note">
        <p class="eyebrow">Evidence required</p>
        <h2>Make the result reproducible</h2>
        <p>${escapeHtml(cluster.evidence)}</p>
      </article>
      <article class="research-note">
        <p class="eyebrow">Stop condition</p>
        <h2>Do not turn uncertainty into permission</h2>
        <p>${escapeHtml(cluster.stopCondition)}</p>
      </article>
    </section>

    <section class="section">
      <div class="section-heading compact">
        <p class="eyebrow">Apply the method</p>
        <h2>Choose your next step</h2>
        <p>Use these resources to check your measurements, record what you tried and decide what to do next. If two results disagree, compare the units, material assumptions and allowances before making changes.</p>
      </div>
      <div class="related-grid">
        ${cluster.actions.map(([href, label, type], index) => `<a href="${href}" data-conversion-event="topic_action_click" data-conversion-cluster="${escapeHtml(cluster.id)}" data-conversion-source-route="${sourceRoute}" data-conversion-placement="topic-action-${index + 1}" data-conversion-destination-type="${escapeHtml(String(type).toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"))}" data-conversion-destination-route="${escapeHtml(href)}"><span>${escapeHtml(type)}</span><strong>${escapeHtml(label)}</strong></a>`).join("\n        ")}
      </div>
    </section>

    <section class="section" id="guide-directory">
      <div class="section-heading compact">
        <p class="eyebrow">Complete topic directory</p>
        <h2>${pages.length} ${escapeHtml(cluster.title)} guides</h2>
        <p>Start with the main guide for an overview. If you already have measurements or a specific problem, choose a guide below that matches your next decision.</p>
      </div>
      <div class="grid tools">
        ${orderedPages.map((page) => `<article class="card"><p class="eyebrow">${page.slug === cluster.pillarSlug ? "Main guide" : "Field guide"}</p><h3>${escapeHtml(page.h1)}</h3><p>${escapeHtml(page.description)}</p><a class="card-link" href="/learn/${page.slug}/">Read guide</a></article>`).join("\n        ")}
      </div>
    </section>

    <section class="section">
      <div class="section-heading compact"><p class="eyebrow">Questions before release</p><h2>${escapeHtml(cluster.title)} FAQ</h2></div>
      <div class="faq-list">
        ${cluster.faqs.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("\n        ")}
      </div>
    </section>

    <section class="section">
      <div class="research-note">
        <p class="eyebrow">Project notes</p>
        <h2>Keep a record of what changed</h2>
        <p>Before you leave the bench, write down the units, the source of each measurement and the date. Mark any dimensions you still need to confirm. When a measurement changes, check each part or quantity that depends on it. Save the updated list with a new date and set aside the older copy so that everyone working on the project uses the same version.</p>
      </div>
    </section>

    <section class="section inline-cta-section">
      <div class="inline-cta">
        <p>Return to the complete Learn map when the project crosses into another material, construction, estimating, installation, or closeout decision.</p>
        <div class="cta-row"><a class="button" href="/learn/">Browse all 12 topic hubs</a><a class="button secondary" href="/tools/">Choose a practical tool</a></div>
      </div>
    </section>
  </main>
  ${footer()}
</body>
</html>
`;
}

function learnClusterNavigation() {
  return `<nav class="topics template-category-nav" aria-label="Learn topics">
      ${learnClusters.map((cluster) => `<a href="/learn/topics/${cluster.id}/">${escapeHtml(cluster.title)} <span>${learnPagesByCluster.get(cluster.id).length}</span></a>`).join("\n      ")}
    </nav>`;
}

function learnClusterSections() {
  return learnClusters.map((cluster, index) => {
    const pages = learnPagesByCluster.get(cluster.id);
    return `<section class="section template-category-section" id="${cluster.id}">
      <div class="template-category-heading">
        <div><p class="index-number">Topic ${String(index + 1).padStart(2, "0")}</p><h2>${escapeHtml(cluster.title)}</h2><p>${escapeHtml(cluster.description)}</p><p><a href="/learn/topics/${cluster.id}/">Open the ${escapeHtml(cluster.title)} topic hub →</a></p></div>
        <span>${pages.length} guides</span>
      </div>
      <div class="grid tools">
        ${pages.map((page) => `<article class="card"><p class="eyebrow">${page.slug === cluster.pillarSlug ? "Main guide" : "Field guide"}</p><h3>${escapeHtml(page.h1)}</h3><p>${escapeHtml(page.description)}</p><a class="card-link" href="/learn/${page.slug}/">Read guide</a></article>`).join("\n        ")}
      </div>
    </section>`;
  }).join("\n    ");
}

function learnIndexPage() {
  return `<!doctype html>
<html lang="en">
${head({
    title: `${allLearnPages.length} Woodworking Guides by Project | WoodCutTool`,
    description: `Browse ${allLearnPages.length} woodworking guides in 12 topics covering cut lists, cabinets, plywood, cutting quality, estimating, installation, stairs, tile, quilts, and shop workflow.`,
    canonical: `${siteUrl}/learn/`,
    jsonLd: learnJsonLd(),
    extraStyles: libraryStyles
  })}
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header("Learn")}
  <main id="main" class="learn-page library">
    ${libraryCover(allLearnPages.length, learnClusters.length)}
    <section class="section shelf">
      <h2>Browse by topic</h2>
      ${learnClusterNavigation()}
    </section>
    <section class="section references" aria-label="Reference library">
      <div>
    <p><a href="#reference-index">Find a wood guide or a furniture drawing →</a></p>
    <details><summary>Wood science and the timber industry</summary><p>Read growth rings, pores, rays and color changes in the illustrated <a href="/wood-anatomy/">Wood Anatomy</a> guides. See how a board loses moisture and when it is ready to mill in <a href="/wood-drying/">Wood Drying</a>. Compare sheet edges, overlays and grade marks in the illustrated <a href="/wood-panel-atlas/">Wood Panel Atlas</a>. Follow wood from the log yard to the supply counter in the <a href="/timber-industry/">Timber Industry Guide</a> and look up mill terms and grade marks in the <a href="/timber-dictionary/">Timber Industry Dictionary</a>.</p><p>Follow parts and forces through the <a href="/furniture-anatomy/">Furniture Anatomy Atlas</a>, including <a href="/furniture-anatomy/cabinets/">cabinets and chests</a>, <a href="/furniture-anatomy/beds/">beds and daybeds</a>, <a href="/furniture-anatomy/desks/">desks and drawers</a>, and <a href="/furniture-anatomy/screens/">screens and partitions</a>. Browse studies of <a href="/furniture-anatomy/benches/">benches and settees</a>, <a href="/furniture-anatomy/shelves/">shelves and brackets</a>, <a href="/furniture-anatomy/mirrors/">mirrors and frames</a>, and <a href="/furniture-anatomy/stands/">reading and music stands</a>. See how wood carries load in <a href="/wood-mechanics/">Wood Mechanics</a> and how moisture, weather and materials affect its service life in <a href="/wood-durability/">Wood Durability</a>.</p></details>
    <details><summary>Wooden objects and structures</summary><p>Follow wooden structures through <a href="/furniture-anatomy/boxes/">boxes and caskets</a>, <a href="/furniture-anatomy/vessels/">vessels</a>, <a href="/furniture-anatomy/doors/">doors</a>, <a href="/furniture-anatomy/timber-details/">architectural woodwork</a>, <a href="/furniture-anatomy/stringed/">stringed instruments</a>, <a href="/furniture-anatomy/sound/">winds and percussion</a>, <a href="/furniture-anatomy/textile-tools/">textile tools</a>, <a href="/furniture-anatomy/clocks/">clock cases</a>, <a href="/furniture-anatomy/gameboards/">gameboards</a>, <a href="/furniture-anatomy/boat-models/">boat models</a> and <a href="/furniture-anatomy/hand-tools/">woodworking hand tools</a>.</p></details>
      </div>
      <aside><span class="index-number">Troubleshooting</span><p>Parts don’t fit? Check measurements, clearances and material defects.</p><p><a href="/troubleshooting/">Browse 100 troubleshooting checks →</a></p></aside>
    </section>
    ${learnClusterSections()}
    <section class="section" id="reference-index" aria-labelledby="reference-title">
      <h2 id="reference-title">Materials and furniture drawings</h2>
      <p>Look up a material question or open an illustrated object to study its parts. Compare <a href="/furniture-anatomy/tables/">table bases and tops</a> across different designs. For the weight and properties of a specific wood, use the <a href="/wood/">wood species library</a>.</p>
      <!-- chapters:start --><!-- chapters:end -->
    </section>
    ${toolLinks()}
  </main>
  ${footer()}
</body>
</html>
`;
}

const legacyLearnSlugMap = {
  "french-cleat-wall-plywood-layout": "french-cleat-tool-holder-planning",
  "wall-cabinet-hanging-cleat-guide": "wall-cabinet-plywood-layout-guide",
  "cabinet-back-panel-cut-list": "cabinet-box-cut-list-basics"
};

function resolveLegacyLearnLinks(html) {
  for (const [from, to] of Object.entries(legacyLearnSlugMap)) {
    html = html.replaceAll(`/learn/${from}/`, `/learn/${to}/`);
  }
  return html;
}

export function generateLearnContent() {
  const learnDir = join(root, "learn");
  mkdirSync(learnDir, { recursive: true });
  writeFileSync(join(learnDir, "index.html"), learnIndexPage());

  const learnTopicsDir = join(learnDir, "topics");
  mkdirSync(learnTopicsDir, { recursive: true });
  for (const cluster of learnClusters) {
    const dir = join(learnTopicsDir, cluster.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), learnTopicHubPage(cluster));
  }

  for (const article of articles) {
    const dir = join(learnDir, article.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), resolveLegacyLearnLinks(articlePage(article)));
  }

  for (const page of landingPages) {
    const dir = join(learnDir, page.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), landingPage(page));
  }

  console.log(`Generated ${articles.length + landingPages.length} Learn guides plus ${learnClusters.length} topic hubs, indexing ${allLearnPages.length} guides across ${learnClusters.length} pillars.`);
}

export { allLearnPages, learnClusters, learnClusterId };

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  generateLearnContent();
}
