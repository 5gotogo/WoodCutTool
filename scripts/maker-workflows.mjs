// One primary browser tool and one worked guide per Maker & Calculator app.
// Additional routes inherit the same subscription boundary and store ID.
import { readFileSync } from "node:fs";
import { escape as e } from "../assets/trade/shared.js";

const catalog = JSON.parse(readFileSync(new URL("../data/app-store-apps.json", import.meta.url)));
function workflow(slug, name, tool, task, guide, lesson, upgrade, extra = [], shortSlug = slug) {
  const app = catalog.find(item => item.slug === slug);
  if (!app?.id) throw Error("Missing maker app " + slug);
  return { slug, name, id: app.id, landing: "/apps/" + shortSlug + "/", tool, task, guide, lesson, upgrade, extra };
}

export const makers = {
  cutlist: workflow("cutlist-plywood-optimizer", "CutList",
    "/cut-list-calculator/", "Plan cuts along a board",
    "/learn/what-is-cut-list-optimization/", "Choose a board or sheet layout",
    "For plywood projects, save panel layouts offline and export a cutting sequence as a PDF.",
    ["/plywood-cut-calculator/", "/sheet-stock-cost-calculator/", "/circular-arch-calculator/"], "cutlist"),
  ductlab: workflow("ductlab-hvac-duct-layout", "DuctLab",
    "/duct-size-calculator/", "Size a duct from CFM and velocity",
    "/guides/duct-size-from-cfm/", "Check velocity after rounding a duct size",
    "Once fitting dimensions are confirmed, group parts, estimate sheet stock and share a fabrication PDF.",
    ["/rectangular-duct-transition-calculator/", "/round-reducer-calculator/", "/apps/ductlab-hvac-duct-layout/square-to-round-example/"]),
  tilefit: workflow("tilefit-tile-layout-planner", "TileFit",
    "/tile-calculator/", "Estimate tiles, boxes and cost",
    "/learn/tile-calculator-inputs-explained/", "Turn room measurements into a tile order",
    "Compare six tile patterns, group matching cuts and export an installation PDF.",
    ["/l-shaped-tile-calculator/", "/learn/topics/tile-planning/", "/learn/bathroom-tile-layout-measurement-guide/", "/learn/backsplash-tile-measuring-guide/", "/learn/large-format-tile-waste-planning/", "/learn/tile-waste-allowance-guide/"]),
  stringer: workflow("stringer-stair-layout", "Stringer",
    "/stair-stringer-calculator/", "Calculate stair rise, run and stringer length",
    "/learn/stair-stringer-calculator-inputs-explained/", "Measure a flight and compare riser counts",
    "Save stair layouts, compare alternatives on site and export a printable cut sheet.",
    ["/stair-calculator/", "/stringer/", "/deck-stair-calculator/", "/rise-run-calculator/", "/stair-angle-calculator/", "/learn/stairs/", "/learn/topics/stairs-construction/", "/learn/deck-stair-material-estimate/", "/learn/stair-headroom-measurement-checklist/", "/learn/stair-landing-material-estimate/", "/learn/stair-rise-run-comfort-guide/"], "stringer"),
  casework: workflow("casework-cabinet-cut-lists", "Casework",
    "/cabinet-cut-list-calculator/", "Calculate cabinet box parts",
    "/learn/cabinet-box-cut-list-basics/", "Build a cabinet cut list from outside dimensions",
    "Turn cabinet construction choices into parts, sheet layouts and a purchasing summary.",
    ["/cabinet-pull-hole-calculator/", "/cabinet-door-calculator/", "/drawer-box-calculator/", "/learn/cabinet-door-cut-list-planning/", "/learn/face-frame-material-estimate-guide/"]),
  shelf: workflow("shelf-planner-cabinet-shelves", "Shelf Planner",
    "/shelf-spacing-calculator/", "Space shelves evenly",
    "/learn/shelf-span-and-plywood-thickness-guide/", "Compare shelf spans and thicknesses",
    "Save shelf variations with 32 mm hole references and share a workshop PDF.", ["/shelf-sag-calculator/"]),
  spring: workflow("spring-miter-bevel", "Spring",
    "/crown-molding-angle-calculator/", "Find crown miter and bevel angles",
    "/guides/crown-molding-spring-angle/", "Compare 38° and 45° crown at the same corner",
    "Save the angles and turn directions for each corner and prepare a room reference PDF."),
  woodcheck: workflow("woodcheck-carpentry-checklist", "WoodCheck",
    "/assembly-check/", "Compare cabinet diagonals",
    "/assembly-check/measure-diagonals/", "Repeat diagonal measurements at the same points",
    "Keep inspection photos, track defects to closure and export a dated PDF record.",
    ["/assembly-check/tolerance-and-repeatability/", "/assembly-check/dry-fit-release/"]),
  floorquote: workflow("floorquote-flooring-quotes", "FloorQuote",
    "/plank-flooring-calculator/", "Plan plank rows and count cartons",
    "/guides/plank-flooring-cartons/", "Check offcut reuse and carton rounding",
    "Combine rooms, add labor and materials, and send a customer quote as a PDF."),
  ceiling: workflow("ceilinggridfit-drop-ceiling", "CeilingGridFit",
    "/drop-ceiling-tile-calculator/", "Count drop ceiling panels",
    "/guides/drop-ceiling-border-tiles/", "Balance the border tiles in a ceiling grid",
    "Keep a suspended ceiling layout, material takeoff and cost estimate together for a client."),
  flashing: workflow("flashinglab-sheet-metal", "FlashingLab",
    "/u-channel-flat-pattern-calculator/", "Calculate a U-channel flat pattern",
    "/guides/u-channel-bend-deduction/", "Use a test bend to check blank width",
    "Compare custom profiles, price material and labor, and share a bend schedule in a PDF."),
  quiltfit: workflow("quiltfit-quilt-design-planner", "QuiltFit",
    "/quiltfit/", "Estimate quilt yardage",
    "/learn/quilt-yardage-calculator-inputs/", "Measure a quilt top, backing and binding",
    "Preview patterns, build a fabric shopping list and track cutting and sewing steps.",
    ["/learn/topics/quilt-planning/", "/learn/quilt-backing-binding-batting-estimate/", "/learn/quilt-border-yardage-planning/", "/learn/quilt-precut-bundle-planning-guide/"], "quiltfit"),
  fabric: workflow("fabricnest-fabric-planner", "FabricNest",
    "/fabric-yardage-calculator/", "Find yardage for repeated rectangles",
    "/guides/fabric-yardage-for-rectangles/", "Compare fabric layouts with and without rotation",
    "Arrange different piece sizes on the same fabric and keep a cutting plan offline."),
  cushion: workflow("cushioncut-fabric-foam", "CushionCut",
    "/box-cushion-calculator/", "Size box cushion cover pieces",
    "/guides/box-cushion-cut-list/", "Add seams to faces and boxing strips",
    "Plan covers and foam together and review cutting diagrams for the full order."),
  yarn: workflow("yarnfit-knit-crochet-charts", "YarnFit",
    "/knitting-gauge-calculator/", "Convert gauge into stitches and rows",
    "/guides/knitting-gauge-to-stitch-count/", "Round stitches to a pattern repeat",
    "Make a colorwork chart, plan yarn and track progress row by row.")
};

export const makerByRoute = new Map();
for (const [key, m] of Object.entries(makers)) {
  m.key = key;
  for (const route of [m.tool, m.guide, m.landing, ...m.extra]) {
    if (makerByRoute.has(route)) throw Error("Conflicting app for " + route);
    makerByRoute.set(route, m);
  }
}

export function guideActions(key) {
  const m = makers[key];
  return `<section class="article-application-panel" aria-label="Tools for this guide">
        <div class="related-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr))">
          <a href="${m.tool}"><span>Free calculator</span><strong>${e(m.task)} →</strong></a>
          <a href="${m.landing}"><span>${e(m.name)} · Subscription required</span><strong>${e(m.upgrade)} →</strong></a>
        </div>
      </section>`;
}
