// Applies SEO meta to the HAND-WRITTEN HTML pages (the generators handle their
// own pages). Three jobs per page, all idempotent:
//   1. recommended <title> + <meta description>  (from docs/seo-titles-descriptions.md)
//   2. Open Graph + Twitter Card tags            (between markers, re-runnable)
//   3. BreadcrumbList JSON-LD                     (between markers, in <body>)
// Run this AFTER apply-tool-schemas.mjs so its SoftwareApplication JSON-LD (the
// first <script ld+json> on tool pages) is never clobbered by the breadcrumb.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { syncArticleFaq } from "./visible-questions.mjs";
import { ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cutlist = JSON.parse(readFileSync(join(root, "data", "app-store-apps.json"), "utf8"))
  .find((app) => app.slug === "cutlist-plywood-optimizer");

// file -> { title, desc, type, bc }
// bc = breadcrumb trail [ [name, path], ... ]; omit for top-level pages.
const pages = {
  "index.html": {
    title: "Free Plywood Cut Calculator & 4×8 Sheet Layout | WoodCutTool",
    desc: "Enter a cut list and see a numbered plywood layout, sheet count and waste. Try a 4×8 cabinet or use custom sizes in inches or mm. No sign-up."
  },
  "about/index.html": {
    title: "About WoodCutTool & Our Editorial Process",
    desc: "Learn who creates WoodCutTool guides and calculators, how pages are checked, how automation is used, and when readers should verify local data.",
    bc: [["Home", "/"], ["About", "/about/"]]
  },
  "privacy-policy/index.html": {},
  "terms-of-service/index.html": {},
  "disclaimer/index.html": {},
  "cookie-policy/index.html": {},
  "copyright-notice/index.html": {},
  "acceptable-use-policy/index.html": {},
  "external-links-policy/index.html": {},
  "legal/Stringer/privacy/index.html": {},
  "legal/Stringer/support/index.html": {},
  "legal/Tinnitus/privacy/index.html": {},
  "legal/Tinnitus/support/index.html": {},
  "legal/MoodLoop/privacy/index.html": {},
  "legal/MoodLoop/support/index.html": {},
  "legal/cutlist/privacy/index.html": {},
  "legal/cutlist/support/index.html": {},
  "legal/quiltfit/privacy/index.html": {},
  "legal/quiltfit/support/index.html": {},
  "tinnitus/index.html": {
    bc: [["Home", "/"], ["Apps", "/apps/"], ["Tinnitus Relief", "/tinnitus/"]]
  },
  "drill-bit-finder/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Drill Bit Finder", "/drill-bit-finder/"]]
  },
  "fraction-calculator/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Fraction Calculator", "/fraction-calculator/"]]
  },
  "inch-mm-converter/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Inch to mm Converter", "/inch-mm-converter/"]]
  },
  "lumber-calculator/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Lumber Calculator", "/lumber-calculator/"]]
  },
  "material-cost-calculator/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Material Cost Calculator", "/material-cost-calculator/"]]
  },
  "material-list-generator/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Material List Generator", "/material-list-generator/"]]
  },
  "screw-size-finder/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Screw Size Finder", "/screw-size-finder/"]]
  },
  "sheet-calculator/index.html": {
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Sheet Calculator", "/sheet-calculator/"]]
  },
  "wood-weight-calculator/index.html": {
    title: "Wood & Plywood Weight Calculator | Sheets and Lumber",
    desc: "Calculate plywood sheet or lumber weight in lb and kg. Enter inches or mm, use density or weight per area, or start from a 4×8 plywood example.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Wood Weight Calculator", "/wood-weight-calculator/"]]
  },
  "conversion/index.html": {
    title: "Conversion Calculator for Shop Measurements | WoodCutTool",
    desc: "Convert fractions, inches, millimeters, feet, angles, and rise and run for woodworking and construction measurements.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Conversion Calculator", "/conversion/"]]
  },
  "material-library/index.html": {
    title: "Sheet Goods Material Library | Plywood, MDF & OSB",
    desc: "Compare plywood, MDF, OSB, melamine, particle board, and Baltic birch by thickness, weight, cost, and practical woodworking uses.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Material Library", "/material-library/"]]
  },
  "plywood-cut-calculator/index.html": {
    title: "Plywood Cut Calculator for CSV Lists, Sheet Layouts & Cost",
    desc: "Import CSV or paste Excel rows. Group panels by thickness, set trim and kerf, then see layouts and sheet costs for each material. Save locally for free.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Plywood Cut Calculator", "/plywood-cut-calculator/"]]
  },
  "cut-list-calculator/index.html": {
    title: "Free Cut List Calculator — Optimize Board Cuts",
    desc: "Free cut list calculator for woodworking. Enter board size, parts, quantities, and kerf to get an optimized cutting plan and waste percentage in seconds.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Cut List Calculator", "/cut-list-calculator/"]]
  },
  "wood-waste-calculator/index.html": {
    title: "Wood Waste Calculator — Estimate Scrap, Area & Cost",
    desc: "Free wood waste calculator for boards and sheet goods. Compare parts to your stock and estimate waste percentage, scrap area, and waste cost.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Wood Waste Calculator", "/wood-waste-calculator/"]]
  },
  "board-foot-calculator/index.html": {
    title: "Free Board Foot Calculator — Lumber Volume & Cost",
    desc: "Free board foot calculator for lumber. Get board feet and total cost from thickness, width, length, quantity, and price per board foot — instantly.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Board Foot Calculator", "/board-foot-calculator/"]]
  },
  "stair-stringer-calculator/index.html": {
    title: "Free Stair Stringer Calculator — Rise, Run & Angle",
    desc: "Free stair stringer calculator. Get riser height, tread depth, number of steps, stair angle, and stringer length from your total rise and run.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Stair Stringer Calculator", "/stair-stringer-calculator/"]]
  },
  "tile-calculator/index.html": {
    title: "Free Tile Calculator — Tiles, Boxes, Waste & Cost",
    desc: "Free tile calculator for floors and walls. Estimate tile count, waste allowance, boxes required, coverage, and total material cost before you buy.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Tile Calculator", "/tile-calculator/"]]
  },
  "stringer/index.html": {
    title: "Stringer Calculator — Quick Stair Rise & Run Layout",
    desc: "Quick stringer calculator for stair layout. Estimate risers, treads, stair angle, plumb-cut angle, and stringer length from total rise and run.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["Stringer Calculator", "/stringer/"]]
  },
  "quiltfit/index.html": {
    title: "Free Quilt Calculator — Blocks, Backing & Binding",
    desc: "Free quilt calculator. Plan block rows, cut sizes, backing, batting, and binding fabric, then keep going in the QuiltFit iPhone app. No login needed.",
    bc: [["Home", "/"], ["Tools", "/tools/"], ["QuiltFit Calculator", "/quiltfit/"]]
  },
  "cutlist/index.html": {
    title: "Linear Cut List Optimizer: Compare Board Lengths & Cost",
    desc: "Compare two stock lengths for the same cut list. See board counts, kerf, offcuts and optional prices, then draw the cuts for either length.",
    // The WebPage graph owns the linked breadcrumb on this page.
  },
  "compare/best-plywood-tools/index.html": {
    title: "Plywood Cutting Tools Compared: Calculator, App or Excel?",
    desc: "Test a seven-part cabinet in a free plywood layout tool. Compare sheet count and cost with a spreadsheet, paper plan or CutList subscription.",
    type: "article", modified: "2027-01-01",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Best Plywood Tools", "/compare/best-plywood-tools/"]]
  },
  "compare/track-saw-vs-table-saw-sheet-goods/index.html": {
    title: "Track Saw vs Table Saw for Plywood: Which Is Better?",
    desc: "Track saw vs table saw for cutting plywood and sheet goods: accuracy, safety, space, cost, and breaking down full 4x8 sheets. Which one should you buy?",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Track Saw vs Table Saw", "/compare/track-saw-vs-table-saw-sheet-goods/"]]
  },
  "compare/cut-list-app-vs-spreadsheet/index.html": {
    title: "Cut List App vs Spreadsheet: Which Plans Cuts Better?",
    desc: "Compare a cut list app vs spreadsheet for woodworking speed, accuracy, visual layouts, kerf, waste, revisions, and saved projects.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Cut List App vs Spreadsheet", "/compare/cut-list-app-vs-spreadsheet/"]]
  },
  "compare/cut-list-calculator-vs-manual-cutting-plan/index.html": {
    title: "Cut List Calculator vs Manual Cutting Plan: Which Is Better?",
    desc: "Compare a cut list calculator vs a manual cutting plan for accuracy, speed, kerf, waste, revisions, and practical woodworking use.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Cut List Calculator vs Manual Plan", "/compare/cut-list-calculator-vs-manual-cutting-plan/"]]
  },
  "compare/cutlist-vs-excel-for-woodworking/index.html": {
    title: "CutList vs Excel for Woodworking: Which Should You Use?",
    desc: "Compare CutList vs Excel for woodworking cut lists, including visual layouts, kerf, sheet count, formulas, revisions, and saved projects.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["CutList vs Excel for Woodworking", "/compare/cutlist-vs-excel-for-woodworking/"]]
  },
  "compare/woodworking-calculator-vs-paper-plans/index.html": {
    title: "Woodworking Calculator vs Paper Plans: Which Is Better?",
    desc: "Compare a woodworking calculator vs paper plans for accuracy, material estimates, revisions, waste, and practical project planning.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Woodworking Calculator vs Paper Plans", "/compare/woodworking-calculator-vs-paper-plans/"]]
  },
  "compare/stair-stringer-calculator-vs-manual-layout/index.html": {
    title: "Stair Stringer Calculator vs Manual Layout: Which Is Better?",
    desc: "Stair stringer calculator vs manual layout: accuracy, code checks, cut marks, and speed. See why a calculator beats stepping off a stringer by hand.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Stair Stringer Calculator vs Manual Layout", "/compare/stair-stringer-calculator-vs-manual-layout/"]]
  },
  "compare/board-foot-vs-linear-foot-calculator/index.html": {
    title: "Board Foot vs Linear Foot Calculator: What's the Difference?",
    desc: "Board foot vs linear foot explained: learn how each measures lumber, when to use each one, and how to buy the right quantity at the lumberyard.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Board Foot vs Linear Foot", "/compare/board-foot-vs-linear-foot-calculator/"]]
  },
  "compare/plywood-calculator-vs-cut-list-calculator/index.html": {
    title: "Plywood vs Cut List Calculator: Which Do You Need?",
    desc: "Plywood calculator vs cut list calculator: which to use for sheet goods vs boards, how they differ, and when to use each for an accurate cutting plan.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Plywood Calculator vs Cut List Calculator", "/compare/plywood-calculator-vs-cut-list-calculator/"]]
  },
  "compare/best-way-to-create-a-wood-cut-list/index.html": {
    title: "Best Way to Create a Wood Cut List (Step by Step)",
    desc: "The best way to create a wood cut list: list parts, set stock and kerf, lay out the cuts, check waste, and export. A simple, repeatable cut list workflow.",
    type: "article",
    bc: [["Home", "/"], ["Compare", "/compare/"], ["Best Way to Create a Wood Cut List", "/compare/best-way-to-create-a-wood-cut-list/"]]
  },
  "guides/how-to-cut-plywood-efficiently/index.html": {
    title: "How to Cut Plywood Efficiently: A 4×8 Sheet Layout",
    desc: "Plan a 4×8 plywood sheet with a scaled seven-part layout. Check the kerf, grain and offcuts, then see what changes when the back uses thinner stock.",
    type: "article", modified: "2027-01-01",
    bc: [["Home", "/"], ["How to Cut Plywood Efficiently", "/guides/how-to-cut-plywood-efficiently/"]]
  },
  "templates/index.html": {
    title: "Free Plywood Cut List Templates by Project | WoodCutTool",
    desc: "Free project-ready plywood cut list templates for cabinets, storage, furniture, shop fixtures, outdoor builds, and small projects.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Cut List Templates", "/templates/"]]
  },
  "templates/4x8-plywood-sheet/index.html": {
    title: "Free 4x8 Plywood Cut List Template & Layout Tool",
    desc: "Free 4x8 plywood cut list template. Plan cabinet panels, shelves, and furniture parts with kerf, grain direction, and an optimized sheet cutting layout.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["4x8 Plywood Cut List", "/templates/4x8-plywood-sheet/"]]
  },
  "templates/kitchen-cabinet-cut-list/index.html": {
    title: "Kitchen Cabinet Cut List Template (Free Plywood Plan)",
    desc: "Free kitchen cabinet cut list template. Plan base and wall cabinet panels, shelves, and parts from plywood with kerf, grain direction, and less waste.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Kitchen Cabinet Cut List", "/templates/kitchen-cabinet-cut-list/"]]
  },
  "templates/workbench-cut-list/index.html": {
    title: "Workbench Cut List Template (Free Plywood Plan)",
    desc: "Free workbench cut list template. Plan a sturdy DIY plywood workbench: top, legs, shelf, and aprons with kerf, grain direction, and a simple cutting plan.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Workbench Cut List", "/templates/workbench-cut-list/"]]
  },
  "templates/bookcase-cut-list/index.html": {
    title: "Bookcase Cut List Template (Free Plywood Plan)",
    desc: "Free bookcase cut list template. Plan a plywood bookcase: sides, shelves, top, bottom, and back with kerf, grain direction, and a one-sheet cutting plan.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Bookcase Cut List", "/templates/bookcase-cut-list/"]]
  },
  "templates/closet-shelving-cut-list/index.html": {
    title: "Closet Shelving Cut List Template (Free Plywood Plan)",
    desc: "Free closet shelving cut list template. Plan plywood closet shelves and dividers with kerf, grain direction, and a sheet cutting plan that cuts waste.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Closet Shelving Cut List", "/templates/closet-shelving-cut-list/"]]
  },
  "templates/drawer-box-cut-list/index.html": {
    title: "Drawer Box Cut List Template (Free Plywood Plan)",
    desc: "Free drawer box cut list template. Plan plywood drawer boxes: sides, front, back, and bottom with kerf, slide clearance, and a clean cutting plan.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Drawer Box Cut List", "/templates/drawer-box-cut-list/"]]
  },
  "templates/garage-shelving-cut-list/index.html": {
    title: "Garage Shelving Cut List: Panels, Kerf & Lumber Supports",
    desc: "Customize garage shelf and cleat panels, check saw kerf, and export a sheet cut list. Review the separate 2x4 uprights and cross braces before buying." ,
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Garage Shelving Cut List", "/templates/garage-shelving-cut-list/"]]
  },
  "templates/desk-cut-list/index.html": {
    title: "Desk Cut List Template (Free Plywood Plan)",
    desc: "Free desk cut list template. Plan a simple plywood desk with a top, legs, stretchers, and storage shelf using kerf-aware dimensions.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["Desk Cut List", "/templates/desk-cut-list/"]]
  },
  "templates/tv-stand-cut-list/index.html": {
    title: "TV Stand Cut List Template (Free Plywood Plan)",
    desc: "Free TV stand cut list template. Plan a plywood media console with cabinet sides, shelves, dividers, and back panels before cutting.",
    bc: [["Home", "/"], ["Templates", "/templates/"], ["TV Stand Cut List", "/templates/tv-stand-cut-list/"]]
  },
  // Hand-written app pages: keep their own title/desc, add OG + breadcrumb only.
  "apps/cutlist/index.html": {
    bc: [["Home", "/"], ["Apps", "/apps/"], [cutlist.name, "/apps/cutlist/"]]
  },
  "apps/quiltfit/index.html": {
    bc: [["Home", "/"], ["Apps", "/apps/"], ["QuiltFit", "/apps/quiltfit/"]]
  },
  // Hand-written woodworking blog posts (not produced by build-blog-content).
  "blog/how-to-optimize-material-layout/index.html": {
    type: "article",
    modified: "2027-01-01",
    bc: [["Home", "/"], ["Blogs", "/blog/"], ["How to Optimize Material Layout", "/blog/how-to-optimize-material-layout/"]]
  },
  "blog/wood-cutting-calculator-guide/index.html": {
    type: "article",
    modified: "2027-01-01",
    bc: [["Home", "/"], ["Blogs", "/blog/"], ["Wood Cutting Calculator Guide", "/blog/wood-cutting-calculator-guide/"]]
  }
};

const OG_START = "<!-- og:start -->";
const OG_END = "<!-- og:end -->";
const BC_START = "<!-- breadcrumb:start -->";
const BC_END = "<!-- breadcrumb:end -->";

function esc(v) {
  return String(v).replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

function canonicalOf(html, file) {
  const m = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (m) return m[1];
  // fall back to deriving from file path
  const path = "/" + file.replace(/index\.html$/, "");
  return `https://woodcuttool.com${path === "/" ? "/" : path}`;
}

function metaOf(html, re) {
  const m = html.match(re);
  return m ? m[1] : "";
}

let warnings = 0;
for (const [file, cfg] of Object.entries(pages)) {
  const { title, desc, type = "website", bc } = cfg;
  const abs = join(root, file);
  let html = readFileSync(abs, "utf8");

  // 1. title + description (only when this entry provides them; some entries
  //    are OG/breadcrumb-only and keep their existing title/desc).
  if (title) {
    if (title.length > 60) console.warn(`! title >60 (${title.length}): ${file}`);
    if (desc.length >= 155) console.warn(`! desc >=155 (${desc.length}): ${file}`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${esc(desc)}">`
    );
  }

  // OG uses this entry's title/desc, or the page's existing tags as fallback.
  const ogTitle = title || metaOf(html, /<title>([^<]*)<\/title>/);
  const ogDesc = desc || metaOf(html, /<meta name="description" content="([^"]*)"/);

  // 2. Open Graph (idempotent, wrapped in markers, placed after canonical)
  const canonical = canonicalOf(html, file);
  const ogBlock = `${OG_START}\n  ${ogTags({ title: ogTitle, description: ogDesc, canonical, type })}\n  ${OG_END}`;
  if (html.includes(OG_START)) {
    html = html.replace(new RegExp(`${OG_START}[\\s\\S]*?${OG_END}`), ogBlock);
  } else {
    html = html.replace(
      /(<link rel="canonical" href="[^"]+">)/,
      `$1\n  ${ogBlock}`
    );
  }

  // Older performance builds moved scripts out of their ownership markers.
  // Reattach only a single standalone object of the expected type.
  function restoreMarker(name, type) {
    const empty = `<!-- ${name}:start -->`;
    const end = `<!-- ${name}:end -->`;
    if (!html.includes(empty) || html.split(empty)[1].split(end)[0].trim()) return;
    const detached = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .filter(match => JSON.parse(match[1])["@type"] === type);
    if (detached.length > 1) throw new Error(`Ambiguous ${type} in ${file}`);
    if (detached.length) {
      const [script] = detached[0];
      const prefix = html.slice(0, detached[0].index);
      const before = prefix.includes("</head>") ? prefix : prefix.trimEnd();
      html = before + html.slice(prefix.length + script.length);
    }
  }
  if (bc) restoreMarker("breadcrumb", "BreadcrumbList");
  if (type === "article") restoreMarker("article-schema", "BlogPosting");

  // 3. BreadcrumbList (idempotent, right after <body>)
  if (bc) {
    const bcBlock = `${BC_START}\n  ${breadcrumbJsonLd(bc)}\n  ${BC_END}`;
    if (html.includes(BC_START)) {
      html = html.replace(new RegExp(`${BC_START}[\\s\\S]*?${BC_END}`), bcBlock);
    } else {
      html = html.replace(/<body([^>]*)>/, `<body$1>\n  ${bcBlock}`);
    }
  }

  // 4. BlogPosting schema for hand-written articles (idempotent).
  if (type === "article") {
    if (file.startsWith("compare/") || file.startsWith("guides/")) {
      html = syncArticleFaq(html, file);
    }
    const url = canonical;
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: ogTitle,
      description: ogDesc,
      url,
      mainEntityOfPage: url,
      image: "https://woodcuttool.com/assets/og/woodcuttool-og.png",
      datePublished: "2026-01-01",
      dateModified: cfg.modified ?? "2026-06-23",
      inLanguage: "en",
      author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: "https://woodcuttool.com/about/" },
      publisher: {
        "@type": "Organization",
        name: "WoodCutTool",
        url: "https://woodcuttool.com/",
        logo: { "@type": "ImageObject", url: "https://woodcuttool.com/assets/icons/icon-512.png" }
      }
    };
    const AP_START = "<!-- article-schema:start -->";
    const AP_END = "<!-- article-schema:end -->";
    const block = `${AP_START}\n  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>\n  ${AP_END}`;
    if (html.includes(AP_START)) {
      html = html.replace(new RegExp(`${AP_START}[\\s\\S]*?${AP_END}`), block);
    } else {
      html = html.replace("</head>", `  ${block}\n</head>`);
    }

    // Make authorship visible to readers as well as machines. Keep this tied to
    // the same About page used by the Article/BlogPosting schema.
    if (!/href=["']\/about\/["']/i.test(html)) {
      const byline = '<p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a> · Reviewed for practical planning, clear assumptions, and a useful next step.</p>';
      html = html.replace(/(<h1\b[^>]*>[\s\S]*?<\/h1>)/i, `$1\n      ${byline}`);
    }
  }

  writeFileSync(abs, html);
  const tag = title ? `T[${title.length}] D[${desc.length}]` : "og-only";
  console.log(`ok  ${file}  ${tag}${bc ? " +bc" : ""}`);
}
console.log(warnings ? `Done with ${warnings} warning(s).` : "Done. All hand-written pages updated.");
