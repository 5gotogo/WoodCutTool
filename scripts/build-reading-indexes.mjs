import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transform } from "lightningcss";
import { readingIndex } from "./reading-index.mjs";

// Read each series in its published order, after all generators have run.
// This also refreshes the directories when only a child series is regenerated.
const workshop = {
  "shop-drawing-lab": "Shop drawings and part dimensions",
  "estimating": "Estimates and quotes",
  "offcut-planner": "Offcut inventory and reuse",
  "workshop-atlas": "Workshop layout",
  "solid-wood-milling": "Rough lumber and milling",
  "wood-movement": "Seasonal wood movement",
  "tabletop-build": "Tabletop layout",
  "veneer-layout": "Veneer matching",
  "edge-banding": "Edge banding",
  "joinery-lab": "Joints and joinery planners",
  "glue-up": "Glue and assembly timing",
  "assembly-check": "Dry fit and squareness",
  "shelf-pin-layout": "Adjustable shelf pins",
  "drawer-fit": "Drawer boxes and slides",
  "cabinet-refacing": "Cabinet refacing",
  "door-installation": "Cabinet doors and hinges",
  "closet-layout": "Closet layouts",
  "built-in-scribe": "Built-ins and wall fillers",
  "picture-framing": "Picture framing",
  "finishing-planner": "Finish and coverage",
  "furniture-fit": "Furniture delivery and access",
};
const materials = {
  "wood-anatomy": "Growth rings and wood anatomy",
  "wood-drying": "Moisture and drying",
  "wood-mechanics": "Wood mechanics and loads",
  "wood-durability": "Durability and weathering",
  "wood-panel-atlas": "Sheet goods and panels",
  "timber-industry": "Timber production",
};
const collections = {
  tables: "Tables", cabinets: "Cabinets", desks: "Desks", benches: "Benches", beds: "Beds",
  shelves: "Shelves", stands: "Stands", mirrors: "Mirrors", doors: "Doors", screens: "Screens",
  boxes: "Boxes and chests", vessels: "Vessels", "timber-details": "Architectural details",
  "boat-models": "Boat models", "hand-tools": "Hand tools", "textile-tools": "Textile tools",
  gameboards: "Game boards", clocks: "Clocks", stringed: "Stringed instruments", sound: "Sound and music",
};

const read = file => readFileSync(resolve(import.meta.dirname, "..", file), "utf8");
function chapters(series, title, skip = {}) {
  const path = `/${series}/`;
  const page = read(`${series}/index.html`);
  const routes = new Set();
  for (const [, route] of page.matchAll(/<a\b[^>]*\shref=["'](\/[a-z0-9/-]+\/)(?:#[^"']*)?["']/gi)) {
    if (!route.startsWith(path)) continue;
    const slug = route.slice(path.length, -1);
    if (!slug || slug.includes("/") || Object.hasOwn(skip, slug)) continue;
    routes.add(route);
  }
  const items = [];
  for (const route of routes) {
    const html = read(route.slice(1) + "index.html");
    if (!html.includes(`<link rel="canonical" href="https://woodcuttool.com${route}">`) ||
        /<meta name="robots" content="[^"]*noindex/i.test(html)) {
      throw new Error(`Unexpected chapter target: ${route}`);
    }
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
    if (!heading) throw new Error(`Missing chapter heading: ${route}`);
    const text = heading.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
      .replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
    items.push([route, text]);
  }
  return { title, items };
}

function directory(file) {
  if (file === "tools/index.html") return readingIndex({
    label: "Find a workshop guide",
    placeholder: "Try drawer, tenon or wall gap",
    groups: Object.entries(workshop).map(([slug, title]) => chapters(slug, title)),
  });
  if (file === "learn/index.html") return readingIndex({
    label: "Find a wood guide or an object",
    placeholder: "Try shelf sag, maple or desk",
    groups: [
      ...Object.entries(materials).map(([slug, title]) => chapters(slug, title)),
      chapters("furniture-anatomy", "Chairs and stools", collections),
      ...Object.entries(collections).map(([slug, title]) => chapters("furniture-anatomy/" + slug, title)),
    ],
  });
  throw new Error(`Unknown reading series: ${file}`);
}

export function applyReadingIndexes(file, html) {
  const next = html.replace(/(<!-- chapters:start -->)[\s\S]*?(<!-- chapters:end -->)/,
    (_, start, end) => start + directory(file) + end);
  if (!next.includes("data-reading-index")) return next;
  const css = transform({ filename: "reading-index.css", minify: true,
    code: Buffer.from(read("src/styles/reading-index.css")) }).code.toString();
  const assets = `<style data-reading-styles>${css}</style><script type="module" src="/assets/reading-index.js"></script>`;
  return next.replace(/<style data-reading-styles>[\s\S]*?<\/style>/g, "")
    .replaceAll('<script type="module" src="/assets/reading-index.js"></script>', "")
    .replace("</head>", assets + "</head>");
}
