import { comparisonResources } from "./content/comparison-resources.mjs";
import { comparisonCases } from "./content/comparison-cases.mjs";
import { comparisonNotes, comparisonSources } from "./content/comparison-notes.mjs";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ogTags, breadcrumbJsonLd } from "./seo-meta.mjs";
import { heroPicture, heroPreload } from "./lcp-images.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://woodcuttool.com";
const version = "20260701-nav";
const heroSizes = "(max-width: 679px) calc(100vw - 32px), 520px";

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const compareVisuals = {
  Material: ["/assets/images/compare/compare-materials.webp", "Plywood, MDF, and solid wood samples arranged for a material comparison"],
  Tools: ["/assets/images/compare/compare-saws.webp", "Track saw and table saw set up for a woodworking tool comparison"],
  Saws: ["/assets/images/compare/compare-saws.webp", "Track saw and table saw set up for a woodworking tool comparison"],
  Construction: ["/assets/images/compare/compare-construction.webp", "Deck framing and stair layout prepared for a construction-method comparison"],
  Stairs: ["/assets/images/compare/compare-construction.webp", "Deck framing and stair layout prepared for a construction-method comparison"],
  Software: ["/assets/images/compare/compare-planning.webp", "Paper cut plan beside a tablet-based woodworking planning workflow"],
  Planning: ["/assets/images/compare/compare-planning.webp", "Paper cut plan beside a tablet-based woodworking planning workflow"],
  Calculators: ["/assets/images/compare/compare-planning.webp", "Paper measurements and digital calculators used for project planning"],
  Cabinets: ["/assets/images/tools/tools-cabinet.webp", "Cabinet panels, drawer parts, and hardware organized for assembly"],
  Hardware: ["/assets/images/tools/tools-cabinet.webp", "Cabinet screws, drawer hardware, and plywood joinery parts organized for comparison"],
  Tile: ["/assets/images/learn/tile-layout.webp", "Tile pieces arranged around a measured room layout"],
  QuiltFit: ["/assets/images/learn/quilt-planning.webp", "Fabric pieces arranged for a quilt layout comparison"]
};

function compareVisual(category) {
  const [src, alt] = compareVisuals[category] || ["/assets/images/compare/compare-hero.webp", "Woodworking materials, saws, and plans arranged for a side-by-side comparison"];
  return { src, alt };
}

function responsiveImage(src) {
  const small = src.replace(/\.webp$/, "-800.webp");
  if (small === src || !existsSync(join(root, small))) return null;
  const width = {
    "/assets/images/compare/compare-hero.webp": 1600,
    "/assets/images/learn/tile-layout.webp": 1448,
    "/assets/images/learn/quilt-planning.webp": 1448,
  }[src] || 1200;
  // Match the mobile page rails and desktop figure widths; retain the full
  // image for high-DPR displays. Preload and img must use the same candidates.
  const sizes = "(max-width: 679px) calc(100vw - 32px), 520px";
  return { srcset: `${small} 800w, ${src} ${width}w`, sizes };
}

function imagePreload(src) {
  return heroPreload(src, heroSizes);
}

function visualFigure(src, alt, { wide = false, eager = false, className = "" } = {}) {
  const dimensions = wide ? 'width="1600" height="900"' : 'width="1200" height="900"';
  const priority = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const responsive = responsiveImage(src);
  const img = `<img src="${src}"${responsive ? ` srcset="${responsive.srcset}" sizes="${responsive.sizes}"` : ""} alt="${escapeHtml(alt)}" ${dimensions} ${priority} decoding="async">`;
  return `<figure class="visual-frame${wide ? " wide" : ""}${className ? ` ${className}` : ""}">${eager ? heroPicture(img, src, heroSizes) : img}</figure>`;
}

function head({ title, description, canonical, jsonLd = "", ogType = "article", preloadImage = "" }) {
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
${preloadImage ? `  ${imagePreload(preloadImage)}\n` : ""}  <link rel="stylesheet" href="/assets/editorial.css">
  <script defer src="/assets/content-page.js"></script>
  ${jsonLd}
</head>`;
}

function header() {
  return `<div data-site-header></div>`;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-inner"><div class="footer-main"><a class="footer-brand" href="/"><span class="brand-mark">W</span><span>WoodCutTool</span></a><nav class="footer-links footer-primary" aria-label="Footer navigation"><a href="/apps/">Apps</a><a href="/blog/">Blogs</a><a href="/cutlist/">CutList</a><a href="/quiltfit/">QuiltFit</a><a href="mailto:727268425@qq.com">Contact</a></nav></div><div class="footer-bottom"><p class="muted"><span>© 2026 WoodCutTool.</span> <span>All rights reserved.</span></p><nav class="footer-links footer-legal" aria-label="Legal navigation"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-of-service/">Terms of Service</a><a href="/disclaimer/">Disclaimer</a><a href="/sitemap.xml">Sitemap</a></nav></div></div></footer>`;
}

const existingComparisons = [
  ["Material", "Plywood vs MDF", "Choose between plywood and MDF for cabinets, shelves, doors, and painted projects.", "/compare/plywood-vs-mdf/"],
  ["Material", "MDF vs particle board", "Compare two budget sheet goods for cabinets, shelves, and furniture parts.", "/compare/mdf-vs-particle-board/"],
  ["Saws", "Track saw vs table saw for sheet goods", "Compare sheet breakdown accuracy, space, safety, and repeatability.", "/compare/track-saw-vs-table-saw-sheet-goods/"],
  ["Saws", "Circular saw vs table saw", "Compare the two common saw choices for DIY woodworking and sheet goods.", "/compare/circular-saw-vs-table-saw/"],
  ["Software", "Best plywood cutting tools", "Compare manual planning, spreadsheets, browser calculators, and CutList.", "/compare/best-plywood-tools/"],
  ["Software", "Cut list app vs spreadsheet", "Compare visual cut planning against spreadsheet estimating.", "/compare/cut-list-app-vs-spreadsheet/"],
  ["Software", "CutList vs Excel for woodworking", "Compare a dedicated cut list app against Excel workflows.", "/compare/cutlist-vs-excel-for-woodworking/"],
  ["Planning", "Best way to create a wood cut list", "Compare paper notes, spreadsheets, calculators, and apps.", "/compare/best-way-to-create-a-wood-cut-list/"],
  ["Planning", "Cut list calculator vs manual plan", "Compare calculated cutting plans against hand-drawn layouts.", "/compare/cut-list-calculator-vs-manual-cutting-plan/"],
  ["Planning", "Woodworking calculator vs paper plans", "Compare digital calculation with paper-only project planning.", "/compare/woodworking-calculator-vs-paper-plans/"],
  ["Calculators", "Plywood calculator vs cut list calculator", "Compare sheet-first and part-list-first calculators.", "/compare/plywood-calculator-vs-cut-list-calculator/"],
  ["Calculators", "Board foot vs linear foot calculator", "Compare lumber volume and length-based estimating.", "/compare/board-foot-vs-linear-foot-calculator/"],
  ["Stairs", "Stair stringer calculator vs manual layout", "Compare calculated stringer layout with framing-square layout.", "/compare/stair-stringer-calculator-vs-manual-layout/"]
];

const comparisonDefinitions = [
  ["plywood-vs-mdf", "Material", "Plywood vs MDF: Which Sheet Material Should You Use?", "Compare plywood and MDF for cabinets, shelves, painted projects, screw holding, moisture, weight, price, and workability.", "Plywood", "MDF", "Compare a specified plywood core for cabinet boxes and a smooth MDF sample for painted fronts. Include edge finishing, the actual panel weight and the hardware requirements in the quote.", "veneered cabinet boxes, built-ins and parts with a visible wood face", "flat painted panels, interior templates and smooth decorative fronts", [["Core", "Veneers or another specified core", "Compressed wood fibers"], ["Moisture", "Check the exposure classification", "Check product suitability and protected edges"], ["Paint finish", "Needs edge prep and grain control", "Very smooth for paint"], ["Cost", "Usually higher", "Usually lower"], ["Weight", "Request the sheet weight by core", "Check density and actual sheet weight"]], "/learn/mdf-cut-list-planning-guide/", "/wood-weight-calculator/"],
  ["mdf-vs-particle-board", "Material", "MDF vs Particle Board: Which Panel Is Better?", "Compare MDF and particle board for shelves, cabinets, laminate substrate, screw holding, moisture, weight, price, and finish quality.", "MDF", "Particle board", "Use MDF when paint quality, smooth machining, and denser edges matter. Use particle board when low cost and laminate substrate work matter more than strength or moisture resistance.", "painted panels, routed profiles, doors, templates, and smooth flat work", "laminate counters, budget furniture, dry closet shelves, and low-cost substrates", [["Surface", "Smooth and paint-friendly", "Best under laminate or veneer"], ["Edges", "Allow for sealing and hardware requirements", "Check exposed core and compatible fasteners"], ["Moisture", "Verify the exact grade", "Verify the exact grade"], ["Cost", "Low to medium", "Usually lower"], ["Preparation", "Budget for edge finishing", "Allow for exposed edges and surface chips"]], "/material-library/", "/material-cost-calculator/"],
  ["baltic-birch-vs-plywood", "Material", "Baltic Birch vs Plywood: Which Should You Buy?", "Compare Baltic birch and standard plywood for drawer boxes, jigs, cabinets, exposed edges, price, strength, and sheet yield.", "Baltic birch", "Standard plywood", "Use Baltic birch for precision parts, exposed ply edges, jigs, and drawer boxes. Use standard plywood for larger cabinets, lower cost, and broad 4x8 sheet availability.", "drawer boxes, shop jigs, templates and exposed layered edges", "cabinet boxes, shelves, built-ins, shop furniture, and general sheet layouts", [["Core", "Many thin consistent plies", "Core quality varies by grade"], ["Sheet size", "Often 5x5 or metric sizes", "Common 4x8 sheets"], ["Edge quality", "Attractive exposed edge", "Usually needs banding"], ["Cost", "Higher", "Lower to medium"], ["Best role", "Precision and appearance", "General yield and availability"]], "/wood/baltic-birch/", "/plywood-cut-calculator/"],
  ["birch-vs-maple", "Material", "Birch vs Maple Wood: Cabinets, Drawers & Furniture", "Compare birch and maple for cabinet parts, drawer boxes, furniture, hardness, density, price, stain behavior, and paint quality.", "Birch", "Maple", "Use birch when you want a practical, paint-friendly hardwood or plywood face at a moderate price. Use maple when hardness, smooth texture, and premium cabinet durability matter more.", "drawer boxes, cabinet parts, plywood faces, painted furniture, and utility shelving", "cabinet doors, drawers, work surfaces, furniture, and high-wear interiors", [["Hardness", "Medium-hard and practical", "Harder, especially hard maple"], ["Price", "Usually medium", "Medium to high"], ["Paint", "Good paint surface", "Excellent smooth paint surface"], ["Stain", "Can blotch", "Can blotch and needs testing"], ["Best use", "Utility cabinet parts", "Durable premium parts"]], "/wood/birch/", "/wood/maple/"],
  ["oak-vs-maple", "Material", "Oak vs Maple Wood: Which Hardwood Fits Your Project?", "Compare oak and maple for cabinets, furniture, flooring, hardness, grain, stain, paint, price, and workability.", "Oak", "Maple", "Choose oak for a pronounced grain pattern and consider maple for a finer texture. Compare the actual species and finish samples when wear, color or a painted surface matters.", "stained cabinets, flooring, tables, stair parts, and visible grain projects", "painted cabinets, drawers, work surfaces, furniture, and smooth light finishes", [["Grain", "Open and prominent", "Fine and smooth"], ["Hardness", "Hard and wear resistant", "Hard maple is very hard"], ["Stain", "Takes stain strongly", "Can blotch without testing"], ["Paint", "Grain can show", "Smooth paint base"], ["Cost", "Medium to high", "Medium to high"]], "/wood/oak/", "/wood/maple/"],
  ["pine-vs-cedar", "Material", "Pine vs Cedar: Outdoor, Furniture & Cost Comparison", "Compare pine and cedar for outdoor projects, shelves, trim, garden builds, cost, durability, moisture resistance, and finish behavior.", "Pine", "Cedar", "Use pine for low-cost indoor, painted, and utility projects. Use cedar when natural outdoor resistance, light weight, and weather-friendly garden or fence work matter.", "painted furniture, shop fixtures, trim, shelves, and beginner projects", "outdoor furniture, fencing, garden projects, cladding, and closet lining", [["Outdoor durability", "Needs treatment or protection", "Naturally more weather resistant"], ["Cost", "Lower", "Medium"], ["Weight", "Light", "Light"], ["Surface hardness", "Soft and dents easily", "Soft and dents easily"], ["Finish", "Paints well; stain can blotch", "Often left clear or stained outdoors"]], "/wood/pine/", "/wood/cedar/"],
  ["hardwood-vs-softwood", "Material", "Hardwood vs Softwood: Strength, Cost & Best Uses", "Compare hardwood and softwood for furniture, cabinets, framing, shelves, outdoor work, price, hardness, and woodworking use.", "Hardwood", "Softwood", "Use the species, grade and clear dimensions to compare two boards. Hardwood and softwood describe tree groups, so either group can supply a better fit depending on the part, finish and cost.", "furniture, cabinets, flooring, tool handles, and high-wear finished parts", "framing, trim, outdoor structures, shop fixtures, and painted utility work", [["Source", "Broadleaf trees", "Conifer trees"], ["Hardness", "Often harder, but varies", "Often softer, but varies"], ["Cost", "Usually higher", "Usually lower"], ["Workability", "Can be denser and slower", "Usually easier to cut"], ["Best role", "Finished woodworking", "Construction and utility"]], "/wood/", "/lumber-calculator/"],
  ["solid-wood-vs-plywood", "Material", "Solid Wood vs Plywood: Which Is Better For Builds?", "Compare solid wood and plywood for shelves, cabinets, furniture, movement, cost, edging, strength, moisture, and cut-list planning.", "Solid wood", "Plywood", "Use solid wood when natural edges, shaping, and visible grain are central to the design. Use plywood when stable wide panels, repeatable parts, and sheet yield matter more.", "fine furniture, visible edges, shaped parts, and clear-finished grain", "cabinets, closets, built-ins, wide shelves, painted projects, and sheet layouts", [["Movement", "Moves across the grain", "More dimensionally stable"], ["Wide panels", "Needs glue-up", "Available from sheets"], ["Edges", "Natural wood edge", "Needs banding or lipping"], ["Cost", "Depends on species and grade", "Predictable sheet pricing"], ["Cut planning", "Board selection and defects", "Sheet layout and kerf"]], "/wood-movement/", "/wood-weight-calculator/"],
  ["acx-vs-bcx-plywood", "Material", "ACX vs BCX Plywood: Grades, Faces & Outdoor Use", "Compare ACX and BCX plywood for exterior projects, faces, cost, sheathing, paint quality, durability, and project planning.", "ACX plywood", "BCX plywood", "An A face may reduce surface work on a visible panel. A B face can save money if the actual sample meets the finish requirements. Check the panel stamp separately for the required bond classification.", "painted panels, utility doors and visible faces where the A grade saves preparation", "covered backing and utility panels when the B face is acceptable", [["Face grade", "A face on one side", "B face on one side"], ["Back face", "C back", "C back"], ["Exposure", "Read the bond classification", "Read the bond classification"], ["Cost", "Price the A face and its preparation", "Check the B face for extra finish work"], ["Question", "Will the higher face grade remain visible?", "Does the approved sample need any extra work?"]], "/learn/plywood-grade-selection-for-cabinets/", "/wood-panel-atlas/"],
  ["circular-saw-vs-table-saw", "Tools", "Circular Saw vs Table Saw: Which Should You Buy First?", "Compare circular saws and table saws for plywood, boards, accuracy, safety, space, cost, repeat cuts, and beginner woodworking.", "Circular saw", "Table saw", "Use a circular saw first when budget, portability, and breaking down sheet goods matter. Use a table saw when repeatable rips, precise sizing, and shop-based production matter.", "first-tool plywood breakdown, job-site cuts, budget shops, and large sheets", "repeat rips, cabinet parts, small pieces, precision sizing, and shop workflows", [["Portability", "Portable and compact", "Stationary and heavy"], ["Accuracy", "Good with a guide", "Excellent with fence and setup"], ["Cost", "Lower", "Higher"], ["Sheet goods", "Great for first breakdown", "Needs support for full sheets"], ["Repeat cuts", "Slower", "Fast and consistent"]], "/blog/cutting-large-sheets-without-a-table-saw/", "/plywood-cut-calculator/"],
  ["track-saw-vs-circular-saw", "Tools", "Track Saw vs Circular Saw: Sheet Goods & Accuracy", "Compare track saws and circular saws for plywood breakdown, accuracy, splinter control, cost, portability, and shop workflow.", "Track saw", "Circular saw", "Use a track saw when straight, clean sheet-good cuts are frequent enough to justify the rail system. Use a circular saw when budget and general-purpose cutting matter more.", "cabinet-grade sheet breakdown, clean plywood cuts, small shops, and job-site accuracy", "rough cuts, framing, budget plywood breakdown, and general DIY cutting", [["Accuracy", "Rail-guided and repeatable", "Depends on straightedge setup"], ["Cut quality", "Cleaner with splinter strip", "Blade and guide dependent"], ["Cost", "Higher", "Lower"], ["Portability", "Portable with rails", "Very portable"], ["Best role", "Sheet-good system", "General cutting tool"]], "/learn/track-saw-sheet-breakdown-workflow/", "/plywood-cut-calculator/"],
  ["router-vs-planer", "Tools", "Router vs Planer: Which Woodworking Tool Do You Need?", "Compare routers and planers for shaping, flattening, joinery, thicknessing, surface prep, cost, and shop workflow.", "Router", "Planer", "Use a router for edges, dados, rabbets, templates, and joinery details. Use a planer when board thickness, parallel faces, and milling rough lumber are the problem.", "edge profiles, dados, rabbets, templates, signs, and joinery details", "bringing prepared boards to a matched thickness", [["Primary job", "Shape and cut profiles", "Set board thickness"], ["Material handling", "Tool moves over or along work", "Board feeds through machine"], ["Cost", "Lower entry cost", "Higher entry cost"], ["Dust", "Localized chips and dust", "Large chip volume"], ["Best shop stage", "Joinery and details", "Stock preparation"]], "/blog/router-bit-drawer-cabinet-cut-list/", "/solid-wood-milling/"],
  ["jointer-vs-planer", "Tools", "Jointer vs Planer: Flattening Lumber Correctly", "Compare jointers and planers for flattening boards, parallel faces, rough lumber prep, cost, shop space, and milling workflow.", "Jointer", "Planer", "Use a jointer to create one flat face and one square edge. Use a planer to make the opposite face parallel and bring boards to final thickness.", "flattening one face, straightening one edge, and preparing rough stock reference surfaces", "thicknessing boards, making faces parallel, and batch dimensioning lumber", [["First reference", "Creates flat reference face", "Needs a reference face"], ["Thickness", "Not for final thickness alone", "Excellent for thickness"], ["Edge jointing", "Excellent", "Not the main job"], ["Cost", "Medium to high", "Medium to high"], ["Best workflow", "Before planer", "After jointer"]], "/blog/planing-and-flattening-rough-lumber/", "/solid-wood-milling/"],
  ["brad-nailer-vs-finish-nailer", "Tools", "Brad Nailer vs Finish Nailer: Trim, Cabinets & Furniture", "Compare brad nailers and finish nailers for trim, cabinets, holding power, hole size, splitting risk, and shop use.", "Brad nailer", "Finish nailer", "Use a brad nailer for light trim, small parts, and delicate work with smaller holes. Use a finish nailer for stronger trim, casing, and parts needing more holding power.", "small trim, cabinet backs, lightweight moldings, and delicate assemblies", "door casing, baseboard, heavier trim, and stronger fastening", [["Fastener size", "Smaller 18 gauge brads", "Larger 15 or 16 gauge nails"], ["Hole size", "Smaller", "Larger"], ["Holding power", "Lower", "Higher"], ["Splitting risk", "Lower", "Higher in small stock"], ["Best use", "Light trim", "Heavier trim"]], "/blog/screws-nails-glue-joining-compared/", "/workshop-atlas/"],
  ["pocket-hole-vs-dowels", "Tools", "Pocket Hole vs Dowels: Joinery Strength & Speed", "Compare pocket holes and dowels for cabinet boxes, face frames, furniture, strength, alignment, tools, and visibility.", "Pocket holes", "Dowels", "Use pocket holes when speed, clamps, and hidden backside fastening matter. Use dowels when invisible alignment and cleaner joinery are worth slower layout.", "face frames, cabinet boxes, shop projects, and fast hidden fastening", "furniture joints, alignment, hidden joinery, and cleaner visible work", [["Speed", "Fast", "Slower"], ["Visibility", "Visible from one side unless hidden", "Hidden"], ["Alignment", "Good with clamps", "Excellent with accurate drilling"], ["Tools", "Pocket-hole jig", "Doweling jig or machine"], ["Best use", "Fast cabinet construction", "Cleaner furniture joinery"]], "/blog/pocket-hole-joinery-for-plywood/", "/joinery-lab/"],
  ["pocket-hole-vs-biscuit-joint", "Tools", "Pocket Hole vs Biscuit Joint: Which Joinery Fits?", "Compare pocket holes and biscuit joints for panels, cabinets, alignment, strength, clamps, speed, and visible fasteners.", "Pocket holes", "Biscuit joints", "Use pocket holes for mechanical fastening and fast cabinet assembly. Use biscuits for alignment during glue-ups and light hidden registration, not as the main structural fastener.", "fast cabinet boxes, face frames, and hidden mechanical fastening", "panel alignment, edge glue-ups, and hidden registration", [["Strength role", "Mechanical screw joint", "Alignment plus glue"], ["Speed", "Fast after jig setup", "Fast slots but needs glue/clamps"], ["Visibility", "Pocket can show on one side", "Hidden"], ["Tools", "Pocket-hole jig", "Biscuit joiner"], ["Best use", "Assembly fastening", "Panel alignment"]], "/blog/pocket-hole-joinery-for-plywood/", "/glue-up/"],
  ["pocket-hole-vs-mortise-and-tenon", "Tools", "Pocket Hole vs Mortise and Tenon: Fast vs Traditional", "Compare pocket-hole joinery and mortise-and-tenon joints for furniture, cabinets, strength, time, tools, and appearance.", "Pocket holes", "Mortise and tenon", "Use pocket holes for fast hidden assembly and practical cabinet work. Use mortise and tenon when traditional strength, appearance, and long-term furniture joinery justify the time.", "quick cabinet frames, shop fixtures, face frames, and hidden fasteners", "chairs, tables, doors, heirloom furniture, and high-stress frames", [["Strength", "Good for many cabinets", "Excellent long-grain mechanical joint"], ["Speed", "Very fast", "Slow and precise"], ["Appearance", "Hidden only if placed carefully", "Traditional and clean"], ["Tools", "Simple jig and screws", "Chisels, router, hollow chisel, or machines"], ["Best use", "Production and utility", "Fine furniture"]], "/glossary/mortise-and-tenon/", "/joinery-lab/"],
  ["corded-vs-cordless-circular-saw", "Tools", "Corded vs Cordless Circular Saw: Power, Runtime & Cost", "Compare corded and cordless circular saws for plywood, framing, runtime, power, portability, batteries, and shop workflow.", "Corded circular saw", "Cordless circular saw", "Use a corded saw when continuous power and lower tool cost matter. Use a cordless saw when mobility, quick setup, and job-site freedom are more important.", "long cutting sessions, shop power, budget buying, and heavy repeated cuts", "job sites, quick sheet breakdown, ladder work, and cord-free mobility", [["Power", "Consistent wall power", "Battery and motor dependent"], ["Runtime", "Check site power and duty limits", "Check the battery, load and charger"], ["Portability", "Needs cord management", "Very portable"], ["Cost", "Lower tool cost", "Higher with batteries"], ["Best use", "Shop and long sessions", "Mobile work"]], "/blog/cutting-large-sheets-without-a-table-saw/", "/plywood-cut-calculator/"],
  ["deck-screws-vs-wood-screws", "Construction", "Deck Screws vs Wood Screws: Which Fastener Should You Use?", "Compare deck screws and wood screws for outdoor projects, corrosion resistance, shear strength, pilot holes, cost, and best applications.", "Deck screws", "Wood screws", "Check the fastener schedule and product approvals first. A deck-board screw may be specified for a particular exterior system. A general wood screw may suit an indoor fixture. Neither name establishes approval for structural connectors.", "deck-board attachments specifically listed for that fastener and exposure", "furniture and interior fittings where the fastener specification matches the joint", [["Corrosion", "Exterior coatings or stainless options", "Varies widely; many are indoor only"], ["Head style", "Often bugle or trim heads", "Many head styles"], ["Cost", "Higher than basic screws", "Broad range"], ["Outdoor use", "Designed for it when rated", "Only if specified"], ["Best check", "Coating compatibility", "Pilot and countersink"]], "/blog/screws-nails-glue-joining-compared/", "/deck-board-calculator/"],
  ["nails-vs-screws", "Construction", "Nails vs Screws: Strength, Speed & Best Uses", "Compare nails and screws for framing, cabinets, decks, shear strength, withdrawal resistance, speed, cost, and repairability.", "Nails", "Screws", "Use the fastener required for the connection. For nonstructural finish work, nails can leave a small mark and screws can make removable parts easier to service. Verify every substitution on a specified connection.", "specified nail schedules and approved trim applications", "removable panels, hardware and specified screw connections", [["Speed", "Very fast with nailer", "Slower"], ["Withdrawal", "Check specified nail and substrate", "Check specified screw and substrate"], ["Connection capacity", "Use the approved nail schedule", "Use the approved screw schedule"], ["Removal", "Harder", "Easier"], ["Cost", "Lower per fastener", "Higher per fastener"]], "/blog/screws-nails-glue-joining-compared/", "/material-list-generator/"],
  ["pressure-treated-vs-cedar", "Construction", "Pressure Treated vs Cedar: Decks, Fences & Outdoor Builds", "Compare pressure-treated lumber and cedar for decks, fences, garden projects, rot resistance, maintenance, cost, and appearance.", "Pressure-treated lumber", "Cedar", "Match treated lumber to the service conditions on its end tag. Consider an identified cedar species and grade where its appearance suits the design. Verify the design values and exposure requirements for each component.", "members specified with the appropriate treatment and grade", "decorative slats, trim and visible parts in suitable exposure conditions", [["Exposure", "Confirm the treatment use category", "Confirm species, grade and service conditions"], ["Appearance", "Utility look", "Warm natural look"], ["Cost", "Usually lower", "Higher"], ["Weight", "Heavier when wet", "Light"], ["Maintenance", "Needs drying and finish planning", "Needs finish for color retention"]], "/wood-durability/", "/deck-board-calculator/"],
  ["concrete-footing-vs-deck-blocks", "Construction", "Concrete Footing vs Deck Blocks: Foundation Choice", "Compare concrete footings and deck blocks for decks, sheds, frost, code, load, speed, cost, and long-term movement.", "Concrete footing", "Deck blocks", "Ask which foundation system is allowed for the site and loads before comparing prices. A cast footing and a surface-bearing block address different support conditions. A small project can still require an approved design.", "projects with a specified footing and bearing detail", "projects where the exact support system is approved for site, loads and anchorage", [["Bearing", "Verify the specified footing size and depth", "Verify the required base and block capacity"], ["Frost", "Check design depth and protection", "Check site movement and approval"], ["Approval", "Verify inspection stages", "Confirm the specific system is permitted"], ["Schedule", "Excavation, forms and curing", "Base preparation, support and anchoring"], ["Quote", "Include disposal and concrete delivery", "Include the approved base and restraints"]], "/blog/deck-stair-footing-layout/", "/estimating/"],
  ["2x4-vs-2x6", "Construction", "2x4 vs 2x6: Framing, Shelves & Outdoor Builds", "Compare 2x4 and 2x6 lumber for framing, shelves, decks, strength, span, weight, cost, and project planning.", "2x4", "2x6", "Compare the actual section, grade, length and price on the approved list. A deeper member changes the assembly depth and material volume. Only design data for the exact use can establish a permitted span or load.", "space-limited details and parts specified with this section", "assemblies designed for greater depth or a different member schedule", [["Depth", "Check actual finished section", "Allow for the deeper section"], ["Weight", "Lighter", "Heavier"], ["Cost", "Lower", "Higher"], ["Span", "Verify species, grade, load and spacing", "Verify species, grade, load and spacing"], ["Review", "Measure the space left for finishes", "Review transitions and adjoining work"]], "/lumber-calculator/", "/wood-weight-calculator/"],
  ["joist-tape-vs-no-tape", "Construction", "Joist Tape vs No Tape: Deck Framing Protection", "Compare using joist tape vs no tape on deck framing for moisture protection, cost, installation time, maintenance, and durability.", "Joist tape", "No tape", "Check the specified water-management detail first. Include compatible joist tape when the system calls for it. Compare an untaped option only when the complete assembly permits that detail.", "deck joists, stair stringer tops, beam caps, and moisture-prone framing", "details that explicitly allow an untaped assembly", [["Moisture", "Check substrate and tape compatibility", "Check drainage and drying details"], ["Cost", "Added material cost", "No added tape cost"], ["Labor", "Adds installation step", "Faster"], ["Service", "Inspect continuity and compatibility", "Inspect the exposed surfaces and drainage"], ["Requirement", "Follow the specified tape detail", "Verify the approved untaped detail"]], "/deck-calculator/", "/material-cost-calculator/"],
  ["composite-deck-vs-wood-deck", "Construction", "Composite Deck vs Wood Deck: Cost, Maintenance & Feel", "Compare composite decking and wood decking for cost, maintenance, heat, span, appearance, fasteners, and long-term durability.", "Composite deck", "Wood deck", "Use composite decking when lower maintenance and consistent boards matter. Use wood decking when lower upfront cost, stiffness, repairability, and natural feel matter more.", "low-maintenance decks, consistent color, hidden fasteners, and long-term finish savings", "budget decks, natural boards, easier replacement, and cooler traditional surfaces", [["Care", "Use the product cleaning instructions", "Plan for the selected finish"], ["Upfront cost", "Higher", "Lower"], ["Sun exposure", "Review the exact surface and color", "Review the species and finish"], ["Support", "Check the profile and installed angle", "Check the species, grade and orientation"], ["Repair", "Board replacement", "Sand, refinish, or replace"]], "/deck-board-calculator/", "/deck-stain-calculator/"],
  ["deck-stain-vs-paint", "Construction", "Deck Stain vs Paint: Which Finish Lasts Better?", "Compare deck stain and paint for outdoor wood decks, maintenance, peeling, moisture, appearance, cost, and refinishing.", "Deck stain", "Paint", "Compare a stain sample when you want to retain wood texture and an opaque coating when color uniformity matters. For walking surfaces, require written approval for that use and check the existing coating first.", "deck boards, fences, cedar, pressure-treated lumber, and visible wood texture", "vertical trim, rail parts, opaque color changes, and protected exterior surfaces", [["Appearance", "Shows wood texture", "Opaque color"], ["Peeling", "Less film buildup", "Can peel on walking surfaces"], ["Maintenance", "Recoat regularly", "Scrape and repaint if failing"], ["Moisture", "Check product limits and drying conditions", "Check product limits and surface preparation"], ["Best use", "Decking and fences", "Trim and accents"]], "/blog/wood-finish-types-compared/", "/deck-stain-calculator/"],
  ["cedar-fence-vs-vinyl-fence", "Construction", "Cedar Fence vs Vinyl Fence: Cost, Maintenance & Look", "Compare cedar and vinyl fences for privacy, cost, maintenance, durability, repair, appearance, wind, and installation.", "Cedar fence", "Vinyl fence", "Use cedar when natural appearance, repairability, and traditional fence detailing matter. Use vinyl when low maintenance and consistent color matter more than natural material feel.", "natural privacy fences, custom details, repairable boards, and stained outdoor projects", "low-maintenance privacy fences, uniform panels, and no-paint exterior boundaries", [["Maintenance", "Needs stain or weathering plan", "Low maintenance washing"], ["Appearance", "Natural wood grain", "Uniform manufactured look"], ["Repair", "Replace boards easily", "Panel/profile dependent"], ["Cost", "Varies by grade", "Higher upfront in many markets"], ["Durability", "Good with maintenance", "Good but can crack or fade"]], "/fence-stain-calculator/", "/fence-calculator/"],
  ["gravel-vs-concrete-shed-foundation", "Construction", "Gravel vs Concrete Shed Foundation: Which Base Works?", "Compare gravel and concrete shed foundations for drainage, cost, permanence, floor support, DIY difficulty, and maintenance.", "Gravel foundation", "Concrete slab", "Compare the base systems the shed supplier and local reviewer permit. A prepared aggregate pad may support a specified floor system. A designed slab may also form the floor, so include the same scope in both quotes.", "approved aggregate pad designs with a compatible floor and anchorage", "approved slab designs, including any required floor and foundation details", [["Water", "Verify grading and drainage", "Verify surface and edge drainage"], ["Cost", "Lower", "Higher"], ["DIY difficulty", "Moderate", "Higher"], ["Permanence", "Easier to change", "Permanent"], ["Request", "Base section and floor details", "Slab section and connection details"]], "/material-cost-calculator/", "/estimating/"],
  ["plywood-vs-osb", "Material", "Plywood vs OSB: Which Sheet Good Should You Use?", "Compare plywood and OSB for cabinets, sheathing, shop projects, moisture, screw holding, edges, and finish quality.", "Plywood", "OSB", "Compare the panel grade and approved application before choosing plywood or OSB. Plywood offers veneer faces for visible work. Rated OSB can be an economical choice where the specified structural panel will be covered.", "visible utility parts, cabinets and specified plywood applications", "rated sheathing or floor applications where the selected panel is approved", [["Face quality", "Smoother and easier to finish", "Rough strand texture; usually hidden"], ["Edges", "Check exposed veneers and any voids", "Check strand edges and surface requirements"], ["Exposure", "Read the panel stamp", "Read the panel stamp"], ["Cost", "Usually higher", "Usually lower"], ["Best role", "Finished or semi-finished projects", "Hidden structural panels"]], "/wood-panel-atlas/", "/wood-weight-calculator/"],
  ["baltic-birch-vs-cabinet-grade-plywood", "Material", "Baltic Birch vs Cabinet Plywood for Drawers and Jigs", "Compare exposed edges, visible faces and sheet yield for a drawer order. See when a birch-throughout panel or a cabinet veneer saves an extra sheet.", "Baltic birch", "Cabinet-grade plywood", "A birch-throughout panel can suit exposed edges on drawers and jigs. For decorative cabinets, compare the desired face veneer and available sheet sizes. Inspect a sample of either product for gaps and repairs.", "drawer boxes, templates, shop jigs, exposed ply edges, and small precision parts", "cabinet boxes, finished ends, large panels, and species-matched visible faces", [["Core", "Confirm birch throughout", "Request the actual core description"], ["Face choices", "Often birch faces", "Maple, oak, birch, prefinished, and more"], ["Edge look", "Attractive layered edge", "May need banding"], ["Sheet size", "Often different from 4x8 stock", "Common 4x8 sheets"], ["Cost check", "Price the available format", "Add any edge covering and labor"]], "/blog/baltic-birch-vs-cabinet-grade-plywood/", "/plywood-cut-calculator/"],
  ["melamine-vs-plywood-for-cabinets", "Material", "Melamine vs Plywood For Cabinets", "Compare melamine and plywood for cabinet boxes, closets, shelves, edge banding, chipout, weight, and long-term durability.", "Melamine", "Plywood", "Use melamine for clean white interiors, closets, and budget cabinet boxes when chipout is controlled. Use plywood for stronger screw holding, lighter weight, better edges, and higher durability.", "closet systems, white interiors, utility cabinets, and low-finish labor", "shop cabinets, high-use boxes, exposed edges, and moisture-prone spaces", [["Finish", "Factory finished surface", "Needs finish or prefinished sheet"], ["Edges", "Plan the matching band and core detail", "Inspect the core and intended finish"], ["Weight", "Often heavy", "Usually lighter"], ["Fastening", "Match the fitting to the substrate", "Verify core and edge requirements"], ["Waste risk", "Damaged corners and chipout", "Defects and grain constraints"]], "/blog/melamine-vs-plywood-cut-list-considerations/", "/edge-banding/"],
  ["mdf-vs-plywood-for-painted-cabinets", "Material", "MDF vs Plywood For Painted Cabinets", "Compare MDF and plywood for painted cabinet doors, boxes, shelves, weight, screw holding, smoothness, and moisture risk.", "MDF", "Plywood", "Use MDF for smooth painted doors and panels that need a flat surface. Use plywood for cabinet boxes, shelves, and parts where stiffness, screw holding, and lower weight matter.", "painted flat doors, panels, and low-movement surfaces", "carcasses, shelves, structural cabinet parts, and damp-adjacent areas", [["Paint surface", "Very smooth", "Needs more prep for grain"], ["Support", "Check the specified part and support", "Verify the selected core and support"], ["Hardware", "Confirm edge fastener requirements", "Confirm hardware fit in the chosen core"], ["Exposure", "Check the grade and protected edges", "Check the grade and bond classification"], ["Preparation", "Seal sample edges before comparing", "Test grain visibility after primer"]], "/learn/mdf-cut-list-planning-guide/", "/finishing-planner/"],
  ["hardwood-plywood-vs-softwood-plywood", "Material", "Hardwood Plywood vs Softwood Plywood", "Compare hardwood and softwood plywood for furniture, cabinets, shop fixtures, sheathing, appearance, and cost.", "Hardwood plywood", "Softwood plywood", "Select hardwood plywood for a particular decorative veneer. For construction work select panels by the required grade and rating, which may lead to softwood plywood. A face species alone cannot establish structural suitability.", "visible furniture, cabinet sides, finished shelving, and stain-grade faces", "construction panels, shop storage, subfloors, and rough utility work", [["Appearance", "Decorative face veneers", "Construction-grade faces"], ["Strength role", "Furniture and cabinet use", "Structural and sheathing use"], ["Finish", "Better for stain or clear finish", "Usually painted or hidden"], ["Cost", "Higher", "Lower"], ["Cut planning", "Protect show faces", "Optimize for utility and strength"]], "/learn/plywood-grade-selection-for-cabinets/", "/wood-panel-atlas/"],
  ["solid-wood-vs-plywood-for-shelves", "Material", "Solid Wood vs Plywood For Shelves", "Compare solid wood and plywood shelves for span, movement, edging, cost, finishing, and cut-list planning.", "Solid wood", "Plywood", "Choose solid wood when a shaped solid edge and continuous grain matter. Consider plywood for repeatable wide parts with a specified face. Verify shelf support and load for the particular assembly in either material.", "furniture shelves with visible grain and shaped edges", "built-ins, closets, cabinets, wide shelves, and painted projects", [["Movement", "Expands and contracts across width", "More dimensionally stable"], ["Wide shelves", "Needs glue-up", "Easy from sheet goods"], ["Edges", "Natural edge", "Needs banding or edging"], ["Yield", "Board selection matters", "Sheet layout matters"], ["Best finish", "Clear or stain", "Paint, veneer, or banded face"]], "/blog/plywood-thickness-guide-for-projects/", "/templates/closet-shelving-cut-list/"],
  ["prefinished-plywood-vs-raw-plywood", "Material", "Prefinished Plywood vs Raw Plywood", "Compare prefinished plywood and raw plywood for cabinet interiors, finish labor, cut planning, touch-ups, and cost.", "Prefinished plywood", "Raw plywood", "Use prefinished plywood when clean interiors and reduced finishing time matter. Use raw plywood when you need custom stain, paint, repair flexibility, or lower upfront sheet cost.", "cabinet interiors, drawer boxes, shop runs, and clear-coated utility parts", "custom finished furniture, paint-grade work, and projects needing on-site finish control", [["Labor", "Saves finishing time", "Needs sanding and finish"], ["Scratch repair", "Harder to blend perfectly", "Can refinish more easily"], ["Cost", "Higher upfront", "Lower upfront"], ["Cut handling", "Protect finished face", "More forgiving before finish"], ["Best use", "Cabinet interiors", "Custom exterior surfaces"]], "/learn/plywood-grade-selection-for-cabinets/", "/finishing-planner/"],
  ["face-frame-vs-frameless-cabinets", "Cabinets", "Face-Frame vs Frameless Cabinets", "Compare face-frame and frameless cabinet construction for strength, access, cut lists, reveals, hardware, and plywood yield.", "Face-frame cabinets", "Frameless cabinets", "Use face-frame construction when you want traditional reveals and a forgiving front frame. Use frameless construction when you want full access, modern lines, and box accuracy.", "traditional kitchens, inset or overlay doors, and uneven openings", "modern cabinets, maximum access, and repeatable box systems", [["Front structure", "Frame adds stiffness and reveals", "Box edges define reveals"], ["Access", "Frame narrows opening", "Wider interior access"], ["Cut-list tolerance", "Frame can hide small box issues", "Box must be very square"], ["Hardware", "More overlay choices", "System hardware and precise drilling"], ["Style", "Traditional", "Modern European"]], "/blog/face-frame-vs-frameless-cut-list/", "/cabinet-studio/"],
  ["inset-vs-overlay-cabinet-doors", "Cabinets", "Inset vs Overlay Cabinet Doors", "Compare inset and overlay cabinet doors for reveals, hardware, difficulty, tolerance, cost, and cut-list planning.", "Inset doors", "Overlay doors", "Inset doors fit within the opening and need consistent clearance around each front. Overlay doors cover part of the frame or case edge. Confirm the hinge geometry and reveal before deriving door sizes.", "high-end furniture-style cabinets and controlled shop builds", "DIY cabinets, utility cabinets, and faster installation", [["Reveal", "Even gap around the door", "Door covers the opening"], ["Difficulty", "High precision required", "More forgiving"], ["Hardware", "Special hinges or catches", "Common concealed hinges"], ["Cost", "More labor", "Lower labor"], ["Best fit", "Fine cabinetry", "Most practical cabinet runs"]], "/blog/cabinet-door-styles-explained/", "/cabinet-door-calculator/"],
  ["drawer-slides-side-mount-vs-undermount", "Cabinets", "Side-Mount vs Undermount Drawer Slides", "Compare side-mount and undermount drawer slides for clearance, drawer box sizing, appearance, cost, and installation.", "Side-mount slides", "Undermount slides", "Use side-mount slides for budget, easy installation, and utility drawers. Use undermount slides when hidden hardware, soft-close feel, and premium cabinet interiors matter.", "shop cabinets, utility drawers, and budget builds", "kitchen drawers, furniture drawers, and premium interiors", [["Visibility", "Visible when open", "Hidden under drawer"], ["Clearance", "Needs side clearance", "Needs bottom and notch details"], ["Cost", "Lower", "Higher"], ["Installation", "Forgiving", "More precise"], ["Drawer box", "Simple box sizing", "Specific box rules"]], "/learn/drawer-box-cut-list-basics/", "/drawer-fit/"],
  ["drawer-box-dovetail-vs-rabbet", "Cabinets", "Dovetail vs Rabbet Drawer Boxes", "Compare dovetail and rabbet drawer box joinery for strength, speed, tools, appearance, and sizing.", "Dovetail", "Rabbet", "Compare visible dovetail corners with a rabbeted drawer design by making a sample from the intended stock. Finish, allowances and setup time can matter more than the name of the joint.", "premium drawers, exposed joinery, and heirloom furniture", "cabinet drawers, shop drawers, and efficient batch production", [["Appearance", "Decorative joinery", "Mostly hidden"], ["Tools", "Jig or hand skills", "Table saw or router"], ["Speed", "Slower", "Faster"], ["Fit check", "Inspect pins, tails and shoulder gaps", "Inspect shoulder fit and panel overlap"], ["Best use", "High-end work", "Cabinet production"]], "/blog/drawer-box-joinery-compared/", "/drawer-box-calculator/"],
  ["table-saw-vs-track-saw-for-cabinet-parts", "Saws", "Table Saw vs Track Saw For Cabinet Parts", "Compare table saws and track saws for cabinet parts, repeatability, sheet breakdown, shop space, accuracy, and safety.", "Table saw", "Track saw", "Use a table saw for repeatable final sizing when you have space and support. Use a track saw for breaking down full sheets safely and accurately in a small shop.", "repeat rips, narrow parts, and production sizing", "full-sheet breakdown, small shops, job sites, and first cuts", [["Full sheets", "Needs infeed and outfeed", "Excellent on foam or bench"], ["Repeatability", "Excellent with fence", "Needs stops or marks"], ["Space", "Large footprint", "Compact"], ["Cut quality", "Excellent with setup", "Excellent with guide rail"], ["Best workflow", "Final sizing", "Initial breakdown"]], "/compare/track-saw-vs-table-saw-sheet-goods/", "/learn/sheet-cutting-calculator/"],
  ["track-saw-vs-panel-saw", "Saws", "Track Saw vs Panel Saw", "Compare track saws and panel saws for sheet goods, plywood breakdown, shop space, repeat cuts, cost, and workflow.", "Track saw", "Panel saw", "Use a track saw for flexible small-shop and job-site breakdown. Use a panel saw when sheet processing is frequent enough to justify a dedicated vertical cutting station.", "mobile work, small shops, occasional sheet breakdown, and angled cuts", "high-volume sheet cutting, retail shops, and repeated square cuts", [["Footprint", "Stores compactly", "Dedicated wall space"], ["Repeat cuts", "Manual setup", "Very fast with stops"], ["Cost", "Lower", "Higher"], ["Mobility", "Portable", "Stationary"], ["Best user", "DIY and small shops", "Sheet-heavy shops"]], "/blog/track-saw-plywood-cut-plan/", "/plywood-cut-calculator/"],
  ["jigsaw-vs-circular-saw-for-plywood", "Saws", "Jigsaw vs Circular Saw For Plywood", "Compare jigsaws and circular saws for plywood cuts, straight lines, curves, tearout, speed, and accuracy.", "Jigsaw", "Circular saw", "Use a jigsaw for curves, notches, and cutouts. Use a circular saw for straight plywood breakdown and long cuts.", "sink cutouts, curves, small notches, and irregular shapes", "straight rips, crosscuts, and sheet breakdown", [["Cut shape", "Curves and cutouts", "Straight lines"], ["Speed", "Slower", "Faster"], ["Accuracy", "Depends on blade and guide", "Good with straightedge"], ["Tearout", "Can be rough", "Cleaner with right blade"], ["Best role", "Detail cuts", "Primary breakdown"]], "/blog/cutting-large-sheets-without-a-table-saw/", "/learn/sheet-cutting-calculator/"],
  ["miter-saw-vs-table-saw-for-crosscuts", "Saws", "Miter Saw vs Table Saw For Crosscuts", "Compare miter saw and table saw crosscut workflows for boards, repeatability, long stock support, accuracy, and shop layout.", "Miter saw", "Table saw", "Consider a miter saw for approved board and trim crosscuts or a table saw with a compatible crosscut system for repeated panels. Verify workpiece limits, support and guarding for the exact machine.", "long boards, trim, framing stock, and fast rough crosscuts", "precise furniture parts, small panels, sled work, and repeat stops", [["Long stock", "Easy with wings", "Needs support"], ["Small parts", "Check minimum size and support", "Check approved fixtures and limits"], ["Angles", "Fast angle setup", "Accurate with sled or gauge"], ["Repeatability", "Good with stop block", "Excellent with sled"], ["Best shop role", "Board station", "Precision station"]], "/blog/miter-saw-station-cut-list/", "/cutlist/"],
  ["router-vs-table-saw-for-dados", "Tools", "Router vs Table Saw For Dados", "Compare routers and table saws for dados, grooves, rabbets, plywood shelves, accuracy, dust, and setup time.", "Router", "Table saw", "Use a router when the dado must stop, follow a template, or happen on a large panel. Use a table saw for repeated through dados with consistent setup.", "stopped dados, large panels, and on-site adjustments", "repeated shelf dados, through grooves, and batch cabinet parts", [["Stopped cuts", "Excellent", "Not practical"], ["Repeat grooves", "Good with jig", "Fast with dado stack"], ["Large panels", "Works on the panel", "Panel handling can be hard"], ["Dust", "High and localized", "High but collected at saw"], ["Setup", "Jigs and guides", "Fence and blade setup"]], "/blog/dado-joints-for-shelving-guide/", "/templates/bookcase-cut-list/"],
  ["cutlist-vs-sketchup", "Software", "CutList vs SketchUp For Cut Lists", "Compare CutList and SketchUp for woodworking cut lists, plywood layout, kerf, sheet count, revisions, and shop-ready cutting plans.", "CutList", "SketchUp", "Use SketchUp to resolve geometry and component dimensions. Use CutList to arrange the resulting panel list on stock and review kerf and sheet count. Check any report or extension against the actual model before transferring dimensions.", "kerf-aware sheet layouts, fast revisions, saved cut plans, and Pro PDFs", "3D design, visual modeling, client presentation, and spatial planning", [["Primary role", "Cut-list optimizer", "3D modeling workspace"], ["Sheet layout", "Panel layout from entered parts", "Depends on the chosen process and extensions"], ["Kerf", "Enter it for the layout", "Check the cutting workflow used with the model"], ["Revision speed", "Re-run layout quickly", "Revise geometry, then rebuild list"], ["Output", "Review the project and available exports", "Model and configured attribute report"]], "/apps/compare/cutlist-vs-sketchup-for-cut-lists/", "/apps/cutlist/"],
  ["cutlist-vs-cut-optimizer", "Software", "CutList vs Cut Optimizer Websites", "Compare CutList and generic cut optimizer websites for plywood projects, privacy, saved layouts, offline use, PDF export, and repeat revisions.", "CutList", "Cut optimizer websites", "Compare CutList for saved mobile sheet projects with a browser optimizer for a quick layout. Check the particular website’s retention, export, sign-in and offline behavior before choosing where to enter a customer list.", "saved iPhone projects, private local planning, Pro PDF export, repeated revisions, and workshop use", "quick browser experiments, occasional one-sheet estimates, and no-install testing", [["Saving", "Local project records", "Test reopening the specific site"], ["Account", "Check subscription access", "Varies by website"], ["Connection", "Offline project work", "Verify the selected site"], ["Output", "Confirm included export options", "Check available print and file formats"], ["Best fit", "Real builds and repeat plans", "Quick feasibility checks"]], "/apps/compare/cutlist-vs-cut-optimizer-websites/", "/plywood-cut-calculator/"],
  ["cutlist-vs-maxcut", "Software", "CutList vs MaxCut For Woodworking Layouts", "Compare CutList and MaxCut for plywood cut lists, cabinet parts, desktop workflows, mobile shop use, kerf, labels, and saved projects.", "CutList", "MaxCut", "Compare CutList for an on-device project with MaxCut for a desktop workflow. Use the same panel list to check edging allowances, sheet grouping, saved revisions and the exact output your shop needs.", "mobile shop planning, quick project revisions, local records, and Pro PDF handoff", "desktop-based planning, larger shop office workflows, and users already committed to Windows software", [["Platform", "iPhone app", "Desktop software"], ["Shop mobility", "Good at the saw or store", "Better at the desk"], ["Setup", "Focused cut list workflow", "More desktop configuration"], ["Output", "Saved project and Pro PDF", "Production-style reports"], ["Best user", "DIY builders and small shops", "Desktop-oriented shops"]], "/guides/how-to-cut-plywood-efficiently/", "/apps/cutlist/"],
  ["cutlist-vs-cutlist-plus", "Software", "CutList vs CutList Plus: Which Cut List Tool Fits?", "Compare CutList and CutList Plus for woodworking cut lists, desktop vs mobile planning, sheet layouts, printed reports, revisions, and shop workflow.", "CutList", "CutList Plus", "Choose a mobile workflow if the person recording measurements also reviews the sheet layout on site. Compare CutList Plus when your priority is desktop parts management and a bill of materials. Check the exact edition and reports.", "mobile-first planning, fast revisions, local iPhone records, and simple shop handoff", "desktop cut-list management, printed report workflows, and PC-based shop administration", [["Workflow location", "Phone and shop", "Desktop and office"], ["Learning curve", "Focused app workflow", "Traditional desktop workflow"], ["Revisions", "Quick project edits", "Report-oriented edits"], ["Best output", "Mobile project and Pro PDF", "Desktop reports"], ["Best fit", "Personal builders and small shops", "PC-centered shops"]], "/blog/best-plywood-cutting-workflow-2026/", "/compare/cut-list-app-vs-spreadsheet/"],
  ["cutlist-vs-paper-cutting-diagram", "Planning", "CutList vs Paper Cutting Diagram", "Compare CutList and paper cutting diagrams for plywood projects, revisions, kerf, sheet count, labels, and shop communication.", "CutList", "Paper diagram", "Use a paper diagram for quick thinking and simple one-sheet jobs. Use CutList when the plan needs kerf, revisions, sheet count confidence, and a saved project record.", "multi-sheet plywood projects, client changes, repeated parts, and Pro PDF sharing", "an annotated one-off drawing you can check against the original list", [["Revision", "Easy to edit and re-run", "Messy after changes"], ["Kerf", "Included as input", "Easy to forget"], ["Clarity", "Part labels and layout", "Depends on handwriting"], ["Speed", "Fast after entry", "Fast for rough sketch"], ["Best stage", "Final plan", "Early idea"]], "/learn/cut-list-revision-workflow/", "/apps/cutlist/"],
  ["cut-list-template-vs-cut-list-calculator", "Planning", "Cut List Template vs Cut List Calculator", "Compare project cut list templates and calculators for cabinets, shelves, drawer boxes, rough estimates, and final layouts.", "Cut list template", "Cut list calculator", "Use a template when the project type is known, like a drawer box or cabinet. Use a calculator when custom dimensions and stock layout need to be tested.", "standard projects with known part patterns", "custom dimensions, sheet layout, kerf, and material count", [["Starting point", "Project-specific structure", "Blank calculation workflow"], ["Speed", "Fast for common projects", "Flexible for any project"], ["Layout", "May need separate calculation", "Directly calculates cuts"], ["Best user", "Needs a checklist", "Needs a material answer"], ["Best together", "Template creates parts", "Calculator tests parts"]], "/templates/", "/cutlist/"],
  ["plywood-calculator-vs-wood-waste-calculator", "Calculators", "Plywood Calculator vs Wood Waste Calculator", "Compare plywood cut calculators and wood waste calculators: sheet count, layout fit, scrap value, and cost decisions.", "Plywood calculator", "Wood waste calculator", "Start with a plywood layout to check that all required rectangles fit under your rotation and kerf assumptions. Use the waste calculation alongside it to compare the cost of offcuts and material loss.", "sheet count, part fit, layout alternatives, and kerf-aware planning", "waste cost, scrap value, offcut decisions, and material efficiency review", [["Main question", "How many sheets and what layout?", "How much waste and what cost?"], ["Timing", "Before purchase", "Before and after planning"], ["Output", "Sheet layout", "Waste value"], ["Best for", "Fit and count", "Cost review"], ["Use together", "Plan layout first", "Measure waste impact"]], "/plywood-cut-calculator/", "/wood-waste-calculator/"],
  ["board-foot-calculator-vs-wood-waste-calculator", "Calculators", "Board Foot Calculator vs Wood Waste Calculator", "Compare board foot and wood waste calculators for hardwood buying, material volume, offcuts, scrap cost, and project estimates.", "Board foot calculator", "Wood waste calculator", "Use a board foot calculator to buy lumber by volume. Use a wood waste calculator to review how much of that material becomes offcut, trimming, or scrap.", "hardwood buying, board volume, thickness, width, length, and price", "scrap value, offcut tracking, trimming loss, and material efficiency", [["Main unit", "Board feet", "Waste area or value"], ["Best timing", "Before buying lumber", "After layout assumptions"], ["Cost use", "Purchase estimate", "Efficiency review"], ["Blind spot", "Does not show layout waste", "Needs material baseline"], ["Best together", "Buy enough stock", "Control leftover cost"]], "/board-foot-calculator/", "/wood-waste-calculator/"],
  ["metric-vs-imperial-cut-list-calculator", "Calculators", "Metric vs Imperial Cut List Calculator", "Compare metric and imperial cut list workflows for plywood, boards, kerf, rounding, conversions, and shop accuracy.", "Metric workflow", "Imperial workflow", "Keep the original unit on the drawing and convert once at the handoff. A calculator that accepts the source units and retains precision helps avoid repeated rounding when hardware, sheet sizes and tape markings differ.", "millimeter-based plans, European hardware, and precise cabinet systems", "inch-based lumber, U.S. sheet goods, and familiar job-site measuring", [["Precision", "Clean decimal millimeters", "Fractions require care"], ["Material labels", "Common outside U.S.", "Common in U.S. lumberyards"], ["Hardware", "Strong for 32 mm systems", "Strong for local stock sizes"], ["Risk", "Wrong conversion", "Fraction rounding"], ["Best rule", "Stay consistent", "Stay consistent"]], "/inch-mm-converter/", "/plywood-cut-calculator/"],
  ["stair-calculator-vs-stair-chart", "Stairs", "Stair Calculator vs Stair Chart", "Compare stair calculators and stair charts for rise, run, total height, code checks, headroom, and stringer layout.", "Stair calculator", "Stair chart", "Use a chart for a quick comparison of possible proportions. A calculator can divide the actual finished rise and help check the arithmetic against a section drawing. Verify the design and local requirements separately.", "site-specific rise, run, pitch, tread thickness, and layout marks", "reference dimensions and preliminary comparisons", [["Input", "Your measured site", "Precomputed examples"], ["Accuracy", "Specific to total rise", "Generic"], ["Speed", "Fast after measurement", "Instant reference"], ["Risk", "Bad input gives bad output", "May not match site"], ["Best output", "Layout numbers", "Feasibility range"]], "/learn/stair-stringer-calculator-inputs-explained/", "/stair-stringer-calculator/"],
  ["open-riser-vs-closed-riser-stairs", "Stairs", "Open Riser vs Closed Riser Stairs", "Compare open and closed risers using an eight-rise stair example. Separate the finished rise, clear opening and number of riser boards before ordering.", "Open riser stairs", "Closed riser stairs", "Open risers can leave a view through a flight. Closed risers cover the vertical faces and change the trim and finish order. Compare the actual openings, edges and landing transitions against the locally approved design before choosing either.", "designs with reviewed openings and a clear sightline requirement", "designs with enclosed faces and a coordinated finish", [["Appearance", "Light and open", "Solid and traditional"], ["Opening", "Check the clear space below each tread", "Check the closure and transition details"], ["Cleaning", "Dust falls through", "Easier to contain"], ["Parts", "List any required closures", "Count each separate vertical face"], ["Review", "Openings, sightlines and edge profile", "Joints, trim and cleanable surfaces"]], "/blog/open-riser-stair-planning/", "/stair-stringer-calculator/"],
  ["wood-treads-vs-composite-deck-stair-treads", "Stairs", "Wood Treads vs Composite Deck Stair Treads", "Price six deck stair treads in two stock lengths. Compare wood and composite support requirements, fasteners, cut allowances and maintenance.", "Wood treads", "Composite treads", "Compare the permitted tread assembly first. A wood detail depends on the grade, section and support design. A composite product needs the exact stair profile, support and fastening instructions. Price both complete assemblies.", "a specified wood assembly with an appropriate maintenance plan", "a matching deck surface with a verified manufacturer stair detail", [["Stringers", "Use the specified wood tread detail", "Check the product’s stair support limits"], ["Care", "Follow the selected wood finish schedule", "Use the product cleaning instructions"], ["Cost", "Include finish and approved hardware", "Include trims and any support changes"], ["Fasteners", "Verify material and exposure compatibility", "Check the listed stair fastening system"], ["Check", "Grade, size and support", "Profile, spacing and edge detail"]], "/blog/stair-stringer-spacing-for-composite-decking/", "/deck-stair-calculator/"],
  ["porcelain-vs-ceramic-tile", "Tile", "Porcelain vs Ceramic Tile", "Compare porcelain and ceramic tile for floors, walls, wet areas, cutting difficulty, durability, cost, and layout waste.", "Porcelain tile", "Non-porcelain ceramic", "Porcelain is a category of ceramic tile. Compare it with a non-porcelain product by the listed use, surface, water absorption, carton yield and installed cost. Confirm wet-area suitability for the whole assembly.", "a project specifying a suitable porcelain surface and absorption class", "walls or floors with an approved non-porcelain tile", [["Classification", "Check the porcelain specification", "Check the product classification"], ["Location", "Verify the declared area of use", "Verify the declared area of use"], ["Price", "Compare delivered cartons", "Compare delivered cartons"], ["Cutting", "Test edges with compatible equipment", "Verify glaze and edge condition"], ["Surface", "Review slip and maintenance information", "Review slip and maintenance information"]], "/tile-calculator/", "/learn/tile-calculator-inputs-explained/"],
  ["large-format-tile-vs-standard-tile", "Tile", "Large-Format Tile vs Standard Tile", "Compare large-format and standard tile for layout, substrate flatness, lippage, cuts, waste, and installation difficulty.", "Large-format tile", "Standard tile", "Large modules can reduce grout lines on a regular wall. Smaller modules can offer more choices around obstacles and changes of plane. Compare actual tile dimensions, joint requirements and the prepared substrate.", "large open floors, modern walls, and fewer grout lines", "small bathrooms, complex cuts, slopes, and easier handling", [["Grout lines", "Fewer", "More"], ["Substrate demand", "Very high", "More forgiving"], ["Handling", "Harder", "Easier"], ["Waste risk", "High per broken tile", "Lower per tile"], ["Best room", "Open, flat surfaces", "Complex layouts"]], "/blog/large-format-tile-cut-planning/", "/tile-calculator/"],
  ["straight-lay-vs-diagonal-tile", "Tile", "Straight Lay vs Diagonal Tile", "Compare straight-lay and diagonal tile patterns for waste, layout complexity, room appearance, cuts, and cost.", "Straight lay", "Diagonal tile", "A straight grid can simplify boundary cuts. A diagonal pattern often changes usable offcuts and visible edge pieces. Draw both layouts on the measured field before choosing a waste allowance.", "budget installs, simple rooms, and lower waste", "feature floors, out-of-square rooms, and stronger visual movement", [["Waste", "Lower", "Higher"], ["Cuts", "Simpler edge cuts", "More angled cuts"], ["Look", "Calm grid", "More movement"], ["Layout", "Easier", "More planning"], ["Best use", "Most rooms", "Selected feature areas"]], "/blog/diagonal-tile-layout-waste/", "/tile-calculator/"],
  ["wideback-vs-pieced-quilt-backing", "QuiltFit", "Wideback vs Pieced Quilt Backing", "Compare wideback and pieced quilt backing for yardage, seams, cost, directional prints, longarm prep, and leftover fabric.", "Wideback backing", "Pieced backing", "Use wideback when fewer seams and faster longarm prep matter. Use pieced backing when fabric choice, leftover use, or design control matters more.", "fast finishing, large quilts, and fewer backing seams", "stash use, design backs, directional control, and smaller fabric widths", [["Seams", "Few or none", "Planned seams"], ["Fabric choice", "More limited", "Very flexible"], ["Prep time", "Faster", "More piecing"], ["Cost", "Can be efficient", "Depends on fabric choices"], ["Best use", "Clean utility backing", "Creative or stash backing"]], "/blog/quilt-backing-wideback-vs-pieced/", "/quiltfit/"],
  ["jelly-roll-vs-layer-cake-quilt-planning", "QuiltFit", "Jelly Roll vs Layer Cake Quilt Planning", "Compare jelly rolls and layer cakes for quilt planning, fabric yield, block design, cutting speed, and leftover management.", "Jelly roll", "Layer cake", "Use jelly rolls for strip-based quilts and fast piecing. Use layer cakes for larger patch units, half-square triangles, and block layouts with more shape flexibility.", "strip quilts, rail fence designs, and fast repetitive piecing", "block quilts, HSTs, large squares, and flexible layouts", [["Precut shape", "2.5 inch strips", "10 inch squares"], ["Speed", "Fast for strips", "Fast for blocks"], ["Design fit", "Linear patterns", "Patch and block patterns"], ["Waste", "Ends and strip leftovers", "Trimmed squares and triangles"], ["Best planning tool", "Strip count", "Block count"]], "/blog/quiltfit-precut-bundle-planning-jelly-roll-layer-cake/", "/quiltfit/"],
  ["quiltfit-vs-graph-paper-for-quilt-planning", "QuiltFit", "QuiltFit vs Graph Paper For Quilt Planning", "Compare QuiltFit and graph paper for quilt layout, fabric estimates, color studies, shopping lists, and project tracking.", "QuiltFit", "Graph paper", "Use graph paper for quick sketching and visual exploration. Use QuiltFit when the design needs fabric roles, yardage, shopping lists, saved revisions, and progress tracking.", "yardage-aware planning, saved options, and project records", "rough sketches, early ideas, and low-tech color blocking", [["Speed to sketch", "Fast after setup", "Very fast"], ["Yardage", "Built into workflow", "Manual math"], ["Revisions", "Saved and editable", "Redraw or annotate"], ["Shopping list", "Structured", "Manual"], ["Best stage", "Project planning", "Idea capture"]], "/apps/compare/quiltfit-vs-graph-paper/", "/apps/quiltfit/"],
  ["batch-cutting-vs-part-by-part-cutting", "Planning", "Batch Cutting vs Part-by-Part Cutting", "Compare batch cutting and part-by-part cutting for repeated parts, setup changes, labeling, accuracy, revision risk, offcuts, and small-shop workflow.", "Batch cutting", "Part-by-part cutting", "Use batch cutting when a released cut list contains verified repeated parts and one stable setup can produce them consistently. Use part-by-part cutting when parts are unique, the design is still changing, or each piece needs individual fitting.", "released cabinet parts, repeated shelves, drawer components, rails, dividers, and production-style setups", "custom fitting, prototypes, one-off parts, field adjustments, and projects with unresolved dimensions", [["Setup strategy", "One verified setup produces a group", "Setup follows each individual part"], ["Repeat accuracy", "High after a first-article check", "Depends on repeated measuring"], ["Revision risk", "A wrong setup can affect the whole batch", "A mistake is more likely to stay isolated"], ["Labeling", "Requires batch IDs and quantity control", "Each part can be labeled immediately"], ["Best workflow", "Freeze, test one, then complete the batch", "Measure, cut, verify, and fit one part at a time"]], "/learn/table-saw-repeat-cut-workflow/", "/cut-list-calculator/"],
  ["applied-vs-captured-cabinet-backs", "Cabinets", "Applied vs Captured Cabinet Backs", "Compare applied and captured cabinet backs for dimensions, squaring, grooves, installation space, material thickness, assembly order, and cut-list planning.", "Applied cabinet backs", "Captured cabinet backs", "Use an applied back when fast assembly, easy squaring, and full interior dimensions matter. Use a captured back when a recessed edge, protected panel, and integrated cabinet construction justify the extra groove or rabbet planning.", "shop cabinets, simple boxes, fast assembly, easy replacement, and projects where a rear overlay is acceptable", "finished cabinets, recessed rear edges, protected panels, and construction designed around grooves or rabbets", [["Panel position", "Fastens over the rear case edges", "Fits inside grooves or rabbets"], ["Case depth", "Adds material behind the case", "Usually stays within the case envelope"], ["Machining", "Minimal edge machining", "Requires accurate grooves or rabbets"], ["Squaring", "Can square the box during fastening", "Requires the panel and joinery to seat accurately"], ["Cut-list effect", "Panel follows outside case size", "Panel follows the captured opening and groove depth"]], "/learn/cabinet-box-cut-list-basics/", "/cabinet-cut-list-calculator/"],
  ["pocket-screws-vs-confirmat-screws", "Hardware", "Pocket Screws vs Confirmat Screws for Cabinets", "Compare pocket screws and confirmat screws for cabinet boxes, plywood and engineered panels, drilling, visibility, holding, assembly speed, and disassembly.", "Pocket screws", "Confirmat screws", "Use pocket screws when angled fastening can stay on a hidden face and a jig-based workflow suits plywood or solid-wood parts. Use confirmat screws when engineered-panel cabinet boxes are designed for straight, accurately predrilled fasteners.", "face frames, plywood cabinets, hidden interior fastening, shop fixtures, and builds already using a pocket-hole jig", "particleboard or MDF casework, straight panel-to-edge joints, knock-down access, and repeatable predrilled production", [["Fastener path", "Angled through a pocket", "Straight through a face into a panel edge"], ["Drilling", "Pocket-hole jig and matched bit", "Accurate stepped or pilot drilling"], ["Best material fit", "Plywood and solid-wood assemblies", "Engineered panels designed for confirmat joints"], ["Visibility", "Pocket remains on one face unless plugged", "Head remains visible unless covered"], ["Assembly control", "Clamping prevents joint shift", "Predrilling and alignment control the joint"]], "/blog/pocket-hole-joinery-for-plywood/", "/joinery-lab/"]
];

const freshComparisonSlugs = new Set([
  "batch-cutting-vs-part-by-part-cutting",
  "applied-vs-captured-cabinet-backs",
  "pocket-screws-vs-confirmat-screws"
]);

const freshComparisonDetails = {
  "batch-cutting-vs-part-by-part-cutting": {
    eyebrow: "Release strategy",
    title: "The real decision is when to freeze the setup",
    paragraphs: [
      "Batch cutting is not simply making several pieces at once. It is a controlled release decision. The drawing, material group, grain rule, finished dimension, and quantity must be stable before one fence or stop setting is allowed to produce the whole group. A verified first article protects the batch: measure it, check its reference edge and orientation, label it, and compare it with the current revision before cutting the remaining quantity.",
      "Part-by-part cutting keeps each decision local. That is slower for repeated shelves or dividers, but useful while fitting an uneven opening, prototyping hardware clearance, or working through unique visible parts. The tradeoff is more measuring and more opportunities to reference from a different edge. A mixed workflow is often strongest: fit the uncertain part individually, approve its dimension, then batch only the repeated parts derived from that approved result."
    ],
    checks: ["Confirm the released revision and expanded quantity.", "Choose one reference face and edge for the group.", "Measure and label a first article before continuing.", "Stop the batch if the setup, stock, or design changes."]
  },
  "applied-vs-captured-cabinet-backs": {
    eyebrow: "Dimension path",
    title: "Back construction changes more than one panel size",
    paragraphs: [
      "An applied back usually follows the cabinet's outside width and height, then adds its thickness behind the case. That can be efficient in the shop because the back helps pull the box square while it is fastened. The installation drawing still needs to account for the added rear thickness, wall irregularity, hanging rails, service space, and any finished side that must conceal the back edge.",
      "A captured back moves the calculation inside the case. Groove or rabbet position, depth, corner treatment, panel expansion, and assembly sequence all affect the finished back size. The side, top, bottom, nailer, and interior-depth decisions must be coordinated before optimization. Changing from applied to captured after the cut list is released is therefore a cabinet redesign, not a one-row panel edit. Dry-fit the case and back before glue locks the joinery."
    ],
    checks: ["Name the back method on the cabinet drawing.", "Calculate case depth from the finished installation envelope.", "Measure groove or rabbet geometry from one datum.", "Dry-fit and compare cabinet diagonals before permanent fastening."]
  },
  "pocket-screws-vs-confirmat-screws": {
    eyebrow: "Fastener system",
    title: "Choose the joint around the panel and drilling process",
    paragraphs: [
      "Pocket screws approach the joint at an angle from a drilled pocket. The method is fast and accessible with a jig, but the pocket needs a hidden or acceptable face, the work must be clamped against shift, and screw length must suit the real stock thickness. Edge quality, plywood voids, pilot geometry, and over-driving can all change holding performance, so a test joint in project offcut is more useful than a generic screw rule.",
      "Confirmat screws approach a panel edge in a straight, deliberately predrilled joint. They are commonly associated with repeatable casework in particleboard, MDF, and other engineered panels, where the specified pilot and shank geometry matters. They do not turn inaccurate drilling into accurate cabinetry: the panels still need square edges and controlled hole location. Use the exact fastener manufacturer's drilling guidance, verify edge distance, and test the complete joint before releasing a cabinet batch."
    ],
    checks: ["Identify the actual panel core and finished thickness.", "Keep the drilling face and fastener head visible in the plan.", "Use the matched jig, bit, pilot, and screw specification.", "Build and inspect a test corner before production assembly."]
  }
};

function articleJsonLd(article) {
  const visual = compareVisual(article.category);
  const graph = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${siteUrl}/compare/${article.slug}/`,
    mainEntityOfPage: `${siteUrl}/compare/${article.slug}/`,
    image: `${siteUrl}${visual.src}`,
    datePublished: freshComparisonSlugs.has(article.slug) ? "2026-07-19" : "2026-07-02",
    dateModified: "2027-01-01",
    inLanguage: "en",
    articleSection: article.category,
    author: { "@type": "Organization", name: "WoodCutTool Editorial Team", url: `${siteUrl}/about/` },
    publisher: {
      "@type": "Organization",
      name: "WoodCutTool",
      url: `${siteUrl}/`,
      logo: { "@type": "ImageObject", url: `${siteUrl}/assets/icons/icon-512.png` }
    }
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

function faqJsonLd(article) {
  const graph = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text }
    }))
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

function makeArticle([
  slug,
  category,
  title,
  description,
  optionA,
  optionB,
  quickAnswer,
  bestA,
  bestB,
  rows,
  relatedA,
  relatedB
]) {
  const [group, caseTitle, example, takeaway, question, answer, more, detail] = comparisonCases[slug] || [];
  const [review, method, check, followup, explanation, reference] = comparisonNotes[group] || [];
  const resources = [relatedB, relatedA].map(path => {
    const [label, note] = comparisonResources[path] || [];
    if (!label) throw Error("Missing comparison link text for " + path);
    const kind = /^\/apps\/compare\//.test(path) ? "Case study" : path.startsWith("/apps/") ? "Subscription app"
      : /^\/(?:blog|guides|learn|glossary|wood|compare)\//.test(path) ? "Guide"
      : path.startsWith("/templates/") ? "Template" : "Tool";
    return { path, label, note, kind };
  });
  if (!caseTitle || !reference) throw Error("Missing comparison case for " + slug);
  const sources = [comparisonSources[slug], reference]
    .filter(source => source && !resources.some(link => link.path === source[1]));
  return {
    slug, category, title, description, optionA, optionB, quickAnswer, bestA, bestB,
    rows, caseTitle, example, takeaway, review, method, check, sources, resources,
    faqs: [[question, answer], [more, detail], [followup, explanation]],
    h1: title.replace(/: .+\?$/, "")
  };
}

const newComparisons = comparisonDefinitions.map(makeArticle);

// Small topics can use a related field example instead of wrapping into an
// unrelated category when fewer than three direct comparisons are available.
const relatedExamples = {
  Stairs: {
    href: "/compare/stair-stringer-calculator-vs-manual-layout/",
    h1: "Stair stringer calculator vs manual layout",
    description: "Review one measured flight in two ways. Compare the reference surfaces and counts on the section before discussing the proposed layout with the local reviewer."
  },
  Tile: {
    href: "/blog/entryway-tile-pattern-waste/",
    h1: "Check the pattern at an entryway",
    description: "Follow the visible edges, thresholds and border cuts at the entrance to a room. Check which remnants have a real location before adding spare tiles to the order."
  },
  QuiltFit: {
    href: "/apps/compare/quiltfit-vs-spreadsheet-fabric-planning/",
    h1: "QuiltFit vs a fabric spreadsheet",
    description: "Compare a visual quilt plan with a spreadsheet for keeping a record of fabric already owned, calculating yardage for each print and recording a revised shopping list after the block count changes."
  }
};

function relatedComparisonArticles(article, count = 3) {
  const related = [];
  const joinery = ["pocket-hole-vs-dowels", "pocket-hole-vs-biscuit-joint", "pocket-screws-vs-confirmat-screws", "pocket-hole-vs-mortise-and-tenon"];
  const seen = new Set([article.slug]);
  const addRing = (peers, targetCount) => {
    const currentIndex = peers.findIndex((candidate) => candidate.slug === article.slug);
    if (currentIndex === -1 || peers.length < 2) return;
    for (let distance = 1; related.length < targetCount && distance < peers.length; distance += 1) {
      for (const direction of [1, -1]) {
        const candidate = peers[(currentIndex + direction * distance + peers.length) % peers.length];
        if (!candidate || seen.has(candidate.slug)) continue;
        seen.add(candidate.slug);
        related.push(candidate);
        if (related.length >= targetCount) break;
      }
    }
  };

  const family = category => ({ Hardware: "Tools", Saws: "Tools", Calculators: "Planning" }[category] || category);
  if (joinery.includes(article.slug)) addRing(newComparisons.filter(candidate => joinery.includes(candidate.slug)), 2);
  addRing(newComparisons.filter(candidate => candidate.category === article.category), count);
  addRing(newComparisons.filter(candidate => family(candidate.category) === family(article.category)), count);
  const example = relatedExamples[article.category];
  if (related.length < count && example) related.push({ ...example, category: article.category });
  if (related.length < count) throw Error("Missing related comparisons for " + article.slug);

  return related;
}

function comparisonPage(article) {
  const canonical = `${siteUrl}/compare/${article.slug}/`;
  const visual = compareVisual(article.category);
  const freshDetail = freshComparisonDetails[article.slug];
  const relatedComparisons = relatedComparisonArticles(article);
  return `<!doctype html>
<html lang="en">
${head({
    title: article.title,
    description: article.description,
    canonical,
    jsonLd: `${faqJsonLd(article)}\n${articleJsonLd(article)}`,
    preloadImage: visual.src
  })}
<body>
  ${breadcrumbJsonLd([["Home", "/"], ["Compare", "/compare/"], [article.h1, `/compare/${article.slug}/`]])}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header()}
  <main id="main" class="comparison-page">
    <article>
      <p class="breadcrumb"><a href="/">Home</a> / <a href="/compare/">Compare</a> / ${escapeHtml(article.h1)}</p>
      <section class="comparison-hero">
        <div>
          <p class="eyebrow">${escapeHtml(article.category)} comparison</p>
          <h1>${escapeHtml(article.h1)}</h1>
          <p class="lead">${escapeHtml(article.description)}</p>
          <p class="article-byline">By <a href="/about/">WoodCutTool Editorial Team</a> · Updated <time datetime="2027-01-01">January 1, 2027</time></p>
          <div class="hero-actions"><a class="button" href="#worked-example">See the worked example</a><a class="button secondary" href="#comparison-table">Compare side by side</a></div>
        </div>
        <div class="comparison-hero-side">
          ${visualFigure(visual.src, visual.alt, { eager: true, className: "comparison-hero-visual" })}
          <aside class="comparison-verdict-card" aria-label="Quick verdict">
            <span>Quick verdict</span>
            <strong>${escapeHtml(article.optionA)} vs ${escapeHtml(article.optionB)}</strong>
            <p>${escapeHtml(article.quickAnswer)}</p>
          </aside>
        </div>
      </section>

      <section class="comparison-section" id="worked-example">
        <div class="section-heading compact"><p class="eyebrow">Worked example</p><h2>${escapeHtml(article.caseTitle)}</h2></div>
        <p>${escapeHtml(article.example)}</p>
        <div class="comparison-callout"><p>${escapeHtml(article.takeaway)}</p></div>
      </section>

      <section class="comparison-section" id="comparison-table">
        <div class="section-heading compact"><p class="eyebrow">Side by side</p><h2>${escapeHtml(article.optionA)} vs ${escapeHtml(article.optionB)}</h2></div>
        <div class="table-scroll">
          <table class="comparison-table">
            <thead><tr><th scope="col">Factor</th><th scope="col">${escapeHtml(article.optionA)}</th><th scope="col">${escapeHtml(article.optionB)}</th></tr></thead>
            <tbody>
              ${article.rows.map(([factor, a, b]) => `<tr><th scope="row">${escapeHtml(factor)}</th><td>${escapeHtml(a)}</td><td>${escapeHtml(b)}</td></tr>`).join("\n              ")}
            </tbody>
          </table>
        </div>
        <div class="comparison-use-grid">
          <article><h3>When to consider ${escapeHtml(article.optionA)}</h3><p>${escapeHtml(article.bestA.replace(/^./, c => c.toUpperCase()))}.</p></article>
          <article><h3>When to consider ${escapeHtml(article.optionB)}</h3><p>${escapeHtml(article.bestB.replace(/^./, c => c.toUpperCase()))}.</p></article>
        </div>
      </section>

${freshDetail ? `      <section class="comparison-section">
        <div class="section-heading compact"><p class="eyebrow">${escapeHtml(freshDetail.eyebrow)}</p><h2>${escapeHtml(freshDetail.title)}</h2></div>
        ${freshDetail.paragraphs.map((paragraph) => `<p class="comparison-copy">${escapeHtml(paragraph)}</p>`).join("\n        ")}
        <div class="comparison-callout"><h3>Release checklist</h3><ul>${freshDetail.checks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
      </section>

` : ""}      <section class="comparison-section">
        <div class="section-heading compact"><p class="eyebrow">Project check</p><h2>${escapeHtml(article.review)}</h2></div>
        <p>${escapeHtml(article.method)}</p>
        <p>${escapeHtml(article.check)}</p>
      </section>

      <section class="comparison-section faq-list" aria-label="${escapeHtml(article.h1)} FAQ">
        <div class="section-heading compact"><p class="eyebrow">FAQ</p><h2>Common questions</h2></div>
        ${article.faqs.map(([question, answer], index) => `<details${index === 0 ? " open" : ""}><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("\n        ")}
      </section>

      <section class="comparison-section">
        <div class="section-heading compact"><p class="eyebrow">Next steps</p><h2>Tools and references</h2></div>
        <div class="related-grid">
          ${article.resources.map(({ path, kind, label, note }) => `<a href="${path}"><span>${kind}</span><strong>${escapeHtml(label)}</strong><em>${escapeHtml(note)}</em></a>`).join("\n          ")}
          ${article.sources.map(([label, href, note]) => `<a href="${escapeHtml(href)}"><span>Reference</span><strong>${escapeHtml(label)}</strong><em>${escapeHtml(note)}</em></a>`).join("\n          ")}
        </div>
      </section>

      <section class="comparison-section">
        <div class="section-heading compact"><p class="eyebrow">Read next</p><h2>Related comparisons</h2></div>
        <div class="related-grid">
          ${relatedComparisons.map((candidate) => `<a href="${candidate.href || `/compare/${candidate.slug}/`}"><span>${escapeHtml(candidate.category)}</span><strong>${escapeHtml(candidate.h1)}</strong><em>${escapeHtml(candidate.description)}</em></a>`).join("\n          ")}
        </div>
      </section>

    </article>
  </main>
  ${footer()}
</body>
</html>
`;
}

function indexJsonLd(allCards) {
  const graph = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Woodworking Comparisons",
    description: "Side-by-side woodworking, material, saw, calculator, stair, tile, and QuiltFit comparisons.",
    url: `${siteUrl}/compare/`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allCards.map((card, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: card[1],
        url: `${siteUrl}${card[3]}`
      }))
    }
  };
  return `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`;
}

function renderCard([category, title, description, href]) {
  return `<article class="card"><h3><a class="card-link" href="${href}">${escapeHtml(title)}</a></h3><p>${escapeHtml(description)}</p></article>`;
}

function uniqueCards(cards) {
  const seen = new Set();
  return cards.filter((card) => {
    const href = card[3];
    if (seen.has(href)) return false;
    seen.add(href);
    return true;
  });
}

function compareIndexPage() {
  const newCards = newComparisons.map((article) => [article.category, article.h1, article.description, `/compare/${article.slug}/`]);
  const allCards = uniqueCards([...newCards, ...existingComparisons]);
  const grouped = Map.groupBy(allCards, ([category]) => category);
  return `<!doctype html>
<html lang="en">
${head({
    title: "Woodworking Comparisons | Materials, Tools and Cut Lists",
    description: "Compare plywood, lumber, saws and cut list tools with worked examples. Check cabinet, stair, deck and tile choices against your own measurements.",
    canonical: `${siteUrl}/compare/`,
    jsonLd: indexJsonLd(allCards),
    ogType: "website",
    preloadImage: "/assets/images/compare/compare-hero.webp"
  })}
<body>
  ${breadcrumbJsonLd([["Home", "/"], ["Compare", "/compare/"]])}
  <a class="skip-link" href="#main">Skip to content</a>
  ${header()}
  <main id="main">
    <section class="page-hero visual-hub-hero">
      <div class="visual-hub-copy">
        <p class="breadcrumb"><a href="/">Home</a> / Compare</p>
        <p class="eyebrow">Comparison Center</p>
        <h1>Woodworking comparisons</h1>
        <p class="lead">Compare materials, tools and plans side by side. Follow a worked example, then check the decision with your own dimensions and prices.</p>
        <nav aria-label="Comparison topics">
          ${[...grouped.keys()].map(category => `<a class="card-link" href="#topic-${category.toLowerCase()}">${escapeHtml(category)}</a>`).join(" · ")}
        </nav>
      </div>
      ${visualFigure("/assets/images/compare/compare-hero.webp", "Track saw, table saw, sheet materials, and planning tools arranged for woodworking comparisons", { wide: true, eager: true })}
    </section>
    ${[...grouped.entries()].map(([category, cards]) => { const visual = compareVisual(category); return `<section class="section" id="topic-${category.toLowerCase()}" style="scroll-margin-top:8rem">
      <div class="visual-section-heading"><div class="section-heading compact"><p class="eyebrow">${escapeHtml(category)}</p><h2>${escapeHtml(category)} comparisons</h2></div>${visualFigure(visual.src, visual.alt)}</div>
      <div class="grid tools">
        ${cards.map(renderCard).join("\n        ")}
      </div>
    </section>`; }).join("\n    ")}
    <section class="related-tools-guides">
      <p class="eyebrow">Next step</p>
      <h2>Plan the work after you choose</h2>
      <div class="related-grid">
        <a href="/plywood-cut-calculator/"><span>Calculator</span><strong>Plywood cut calculator</strong></a>
        <a href="/cut-list-calculator/"><span>Calculator</span><strong>Cut list calculator</strong></a>
        <a href="/wood-waste-calculator/"><span>Calculator</span><strong>Wood waste calculator</strong></a>
        <a href="/apps/cutlist/"><span>App</span><strong>CutList Optimizer</strong></a>
      </div>
    </section>
  </main>
  ${footer()}
</body>
</html>
`;
}

const compareDir = join(root, "compare");
mkdirSync(compareDir, { recursive: true });
writeFileSync(join(compareDir, "index.html"), compareIndexPage());

for (const article of newComparisons) {
  const dir = join(compareDir, article.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), comparisonPage(article));
}

for (const [category, , , route] of existingComparisons) {
  const target = join(root, route, "index.html");
  const html = readFileSync(target, "utf8");
  const visual = compareVisual(category);
  const figure = visualFigure(visual.src, visual.alt, { eager: true, className: "article-lead-visual" }).replace("<figure ", '<figure data-compare-visual ');
  let enhanced = html.includes("comparison-hero-side") || html.includes("data-compare-visual")
    ? html
    : html.replace(/(<p class="lead">[\s\S]*?<\/p>)/, `$1\n      ${figure}`);
  enhanced = enhanced
    .replace(/\/assets\/(?:styles|apps|editorial)\.css(?:\?v=[^"]+)?/g, "/assets/editorial.css")
    .replace(/\/assets\/app\.js(?:\?v=[^"]+)?/g, "/assets/content-page.js");
  // Legacy pages are retained in place; update their existing figures too.
  enhanced = enhanced.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g, figure => figure.replace(/<picture\b[^>]*>[\s\S]*?(<img\b[^>]*>)[\s\S]*?<\/picture>/g, "$1").replace(/<img\b[^>]*>/g, tag => {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    const responsive = src && responsiveImage(src);
    if (!responsive) return tag;
    if (tag.includes('fetchpriority="high"')) return heroPicture(tag, src, heroSizes);
    return tag.replace(/\s+(?:srcset|sizes)="[^"]*"/g, "").replace(/\bsrc="[^"]+"/, `$& srcset="${responsive.srcset}" sizes="${responsive.sizes}"`);
  }));
  const leadImage = enhanced.match(/(?:article-lead-visual|comparison-hero-visual)[^>]*>(?:<picture[^>]*><source[^>]*>)?<img\b[^>]*\bsrc="([^"]+)"/);
  if (leadImage) {
    enhanced = enhanced.replace(/\s*<link\b[^>]*\brel="preload"[^>]*\bas="image"[^>]*>/g, "");
    enhanced = enhanced.replace(
      /(<link rel="stylesheet" href="\/assets\/(?:editorial|compare)\.css">|<style data-compare-styles>)/,
      `${imagePreload(leadImage[1])}\n  $1`
    );
  }
  if (enhanced !== html) writeFileSync(target, enhanced);
}

console.log(`Generated ${newComparisons.length} new compare pages and enhanced legacy comparisons.`);
