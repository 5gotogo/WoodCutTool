export const generatedRuntimePaths = new Set([
  "/assets/app.js",
  "/assets/content-page.js",
  "/assets/directory-page.js",
  "/assets/blog-index.js",
  "/assets/home.js",
  "/assets/sheet.js",
  "/assets/wood-page.js",
]);

const fullAppMarkers = [
  'id="hero-cut-form"',
  'id="cut-list-form"',
  'id="stair-form"',
  'id="board-foot-form"',
  'id="kerf-form"',
  'id="fraction-form"',
  'id="inch-mm-form"',
  'id="conversion-fraction-form"',
  'id="conversion-unit-form"',
  'id="angle-calculator-form"',
  'id="rise-run-form"',
  'id="lumber-form"',
  'id="sheet-form"',
  'id="material-cost-form"',
  'id="cost-estimator-form"',
  'id="wood-weight-form"',
  'id="screw-size-form"',
  'id="drill-bit-form"',
  'id="material-list-form"',
  'id="waste-form"',
  'id="quiltfit-form"',
  'id="tile-form"',
];

export function needsFullAppRuntime(html) {
  return fullAppMarkers.some((marker) => html.includes(marker));
}

export function performanceProfile(file, html) {
  // Stylesheet class names and injected runtime tags are not page features.
  // Profile only authored markup so inlining is stable across repeated builds.
  const markup = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  if (file.startsWith("ouyang/") || /<meta\b[^>]*http-equiv=["']refresh["']/i.test(html)) {
    return { stylesheet: null, runtimes: [] };
  }

  if (file.startsWith("apps/")) {
    return { stylesheet: "/assets/apps.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file === "plywood-cut-calculator/index.html") {
    return { stylesheet: "/assets/plywood.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file.startsWith("checklists/")) {
    return { stylesheet: "/assets/checklists.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file.startsWith("legal/")) {
    return { stylesheet: "/assets/legal.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file === "wood-database/index.html") {
    return { stylesheet: "/assets/wood-database.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file.startsWith("glossary/")) {
    return { stylesheet: "/assets/glossary.css", runtimes: ["/assets/content-page.js"] };
  }

  if (/^(?:furniture-anatomy|finishing-planner|edge-banding|cabinet-studio|cabinet-refacing|closet-layout|picture-framing|veneer-layout|tabletop-build|sheet-defect-mapper|shop-drawing-lab|wood-movement|glue-up|shelf-pin-layout|joinery-lab|drawer-fit|door-installation)\//.test(file)) {
    return { stylesheet: "/assets/workflow-shell.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file === "index.html") {
    return { stylesheet: "/assets/home.css", runtimes: ["/assets/content-page.js", "/assets/home.js"] };
  }

  if (file === "sheet-calculator/index.html") {
    return { stylesheet: "/assets/interactive.css", runtimes: ["/assets/content-page.js", "/assets/sheet.js"] };
  }

  if (file.startsWith("blog/") && file !== "blog/index.html" && file !== "blog/archive/index.html") {
    return { stylesheet: "/assets/blog-article.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file.startsWith("compare/")) {
    return { stylesheet: "/assets/compare.css", runtimes: ["/assets/content-page.js"] };
  }

  if (file.startsWith("blog/")) {
    return {
      stylesheet: "/assets/editorial.css",
      runtimes: file === "blog/index.html"
        ? ["/assets/content-page.js", "/assets/blog-index.js"]
        : ["/assets/content-page.js"],
    };
  }

  if (file === "stringer/index.html" || file === "stair-stringer-calculator/index.html") {
    return { stylesheet: "/assets/interactive.css", runtimes: ["/assets/content-page.js"] };
  }

  if (needsFullAppRuntime(html)) {
    return { stylesheet: "/assets/interactive.css", runtimes: ["/assets/app.js"] };
  }

  if (file.startsWith("wood/")) {
    return { stylesheet: file === "wood/index.html" ? "/assets/wood.css" : "/assets/wood-species.css", runtimes: ["/assets/wood-page.js"] };
  }

  if (file.startsWith("learn/")) {
    // Inline CSS also names directory classes. Only page markup determines
    // whether a directory controller is needed on repeated generation.
    return { stylesheet: "/assets/learn.css", runtimes: markup.includes("template-category-section")
      ? ["/assets/content-page.js", "/assets/directory-page.js"] : ["/assets/content-page.js"] };
  }

  if (/^(?:worksheets|troubleshooting)\//.test(file)) {
    return { stylesheet: "/assets/planning.css", runtimes: ["/assets/content-page.js"] };
  }
  if (file.startsWith("templates/")) {
    return { stylesheet: "/assets/templates.css", runtimes: markup.includes("template-category-section")
      ? ["/assets/content-page.js", "/assets/directory-page.js"] : ["/assets/content-page.js"] };
  }
  if (html.includes('data-construction-form')) {
    return { stylesheet: "/assets/construction.css", runtimes: ["/assets/content-page.js"] };
  }

  const runtimes = ["/assets/content-page.js"];
  if (markup.includes("template-category-section")) runtimes.push("/assets/directory-page.js");
  return { stylesheet: "/assets/content.css", runtimes };
}
