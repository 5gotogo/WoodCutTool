// Generated from assets/site-chrome.js; fetched only on menu intent.
const deferredMenus = new Map();
function route() { return window.location.pathname || "/"; }
  function isActive(href, aliases = []) {
    const current = route();
    const candidates = [href, ...aliases];
    return candidates.some((candidate) => {
      if (candidate === "/") return current === "/";
      return current === candidate || current.startsWith(candidate);
    });
  }

  function menuLink({ href, title, aliases = [] }) {
    const active = isActive(href, aliases) ? " active" : "";
    return `<a class="mega-link${active}" href="${href}">${title}</a>`;
  }

  function megaMenu({ href, label, directory, columns }) {
    return () => `<div class="mega-menu" role="group" aria-label="${label} menu">
      <div class="mega-columns">${columns.map(({ title, links }) => `<div class="mega-column">
        <p class="mega-column-title">${title}</p>
        <div class="mega-column-links">${links.map(menuLink).join("")}</div>
      </div>`).join("")}</div>
      <div class="mega-footer"><a class="mega-directory" href="${href}">${directory}</a></div>
    </div>`;
  }

  function navMenuItem({ href, label, menu, aliases = [] }) {
    const isCurrent = isActive(href, aliases);
    deferredMenus.set(label, menu);
    return `<div class="nav-menu-item${isCurrent ? " active" : ""}" data-menu-key="${label}"><div class="nav-menu-control"><a class="nav-trigger${isCurrent ? " active" : ""}" href="${href}">${label}</a><button class="nav-menu-toggle" type="button" aria-label="Open ${label} menu" aria-haspopup="true" aria-expanded="false"><span class="visually-hidden">Open ${label} menu</span></button></div></div>`;
  }

  function resourceNavMenu(config) {
    return navMenuItem({ ...config, menu: megaMenu(config) });
  }

  function navLinks() {
    const cutListTool = { href: "/cutlist/", aliases: ["/cut-list-calculator/", "/plywood-cut-calculator/"], title: "CutList" };
    const quiltTool = { href: "/quiltfit/", title: "QuiltFit" };
    const tileTool = { href: "/tile-calculator/", title: "Tile calculator" };
    const stairTool = { href: "/stringer/", aliases: ["/stair-stringer-calculator/"], title: "Stair stringer" };
    const kerfTool = { href: "/kerf-calculator/", title: "Kerf calculator" };
    const boardFootTool = { href: "/board-foot-calculator/", title: "Board foot" };

    const planningApps = [
      { href: "/apps/cutlist/", aliases: ["/apps/cutlist-plywood-optimizer/"], title: "CutList app" },
      { href: "/apps/quiltfit/", aliases: ["/apps/quiltfit-quilt-design-planner/"], title: "QuiltFit app" },
      { href: "/apps/tilefit-tile-layout-planner/", title: "TileFit app" },
      { href: "/apps/stringer/", aliases: ["/apps/stringer-stair-layout/"], title: "Stringer app" }
    ];
    const everydayApps = [
      { href: "/apps/thumbtype-typing-speed-test/", title: "ThumbType" },
      { href: "/apps/atomic-clock-precision-time/", title: "Atomic Clock" },
      { href: "/apps/private-meeting-transcriber/", title: "Priviscribe" }
    ];
    const fabricationApps = [
      { href: "/apps/ductlab-hvac-duct-layout/", title: "DuctLab" },
      { href: "/apps/casework-cabinet-cut-lists/", title: "Casework" },
      { href: "/apps/compare/", title: "App comparisons" }
    ];

    const learnMenu = {
      href: "/learn/", label: "Learn", aliases: ["/timber-industry/", "/wood-mechanics/", "/wood-durability/", "/wood-anatomy/", "/wood-drying/", "/wood-panel-atlas/", "/furniture-anatomy/"], directory: "All learning guides",
      columns: [
        { title: "Wood science", links: [
          { href: "/timber-industry/", title: "Timber Industry Guide" },
          { href: "/wood-anatomy/", title: "Wood Anatomy" },
          { href: "/wood-drying/", title: "Wood Drying" },
          { href: "/wood-mechanics/", title: "Wood Mechanics" },
          { href: "/wood-durability/", title: "Wood Durability" }
        ] },
        { title: "Woodworking", links: [
          { href: "/learn/woodworking/", title: "Woodworking hub" },
          { href: "/learn/plywood/", title: "Plywood hub" },
          { href: "/wood-panel-atlas/", title: "Wood Panel Atlas" },
          { href: "/furniture-anatomy/", title: "Furniture Anatomy Atlas" },
          { href: "/troubleshooting/", title: "Troubleshooting" }
        ] },
        { title: "Construction", links: [
          { href: "/learn/stairs/", title: "Stairs" },
          { href: "/learn/roofing/", title: "Roofing" },
          { href: "/learn/tile-calculator-inputs-explained/", title: "Tile planning" },
          { href: "/learn/material-estimation-for-carpentry/", title: "Material estimates" },
          { href: "/checklists/", title: "Project checklists" }
        ] },
        { title: "Outdoor", links: [
          { href: "/learn/deck/", title: "Deck" },
          { href: "/learn/fence/", title: "Fence" },
          { href: "/learn/playhouse-plywood-material-guide/", title: "Playhouse projects" },
          { href: "/examples/outdoor-storage-box-cut-list/", title: "Outdoor storage" }
        ] }
      ]
    };

    const projectsMenu = {
      href: "/projects/",
      label: "Projects",
      aliases: ["/workshop-atlas/", "/projects/", "/one-sheet-projects/", "/offcut-planner/", "/templates/", "/examples/", "/tools/components/", "/checklists/", "/worksheets/", "/troubleshooting/"],
      directory: "All guided projects",
      columns: [
        { title: "Project planning", links: [
          { href: "/workshop-atlas/", title: "Workshop Atlas" },
          { href: "/one-sheet-projects/", title: "One-sheet project gallery" },
          { href: "/offcut-planner/", title: "Offcut Planner" },
          { href: "/cabinet-studio/", title: "Cabinet Studio" }
        ] },
        { title: "Calculations & records", links: [
          { href: "/tools/components/", title: "Component calculators" },
          { href: "/estimating/", title: "Material & cost planning" },
          { href: "/worksheets/", title: "Worksheets" },
          { href: "/checklists/", title: "Checklists" }
        ] },
        { title: "Guides & references", links: [
          { href: "/troubleshooting/", title: "Troubleshooting" },
          { href: "/research/", title: "Open datasets" },
          { href: "/learn/topics/cabinet-planning/", title: "Cabinet planning" },
          { href: "/learn/topics/furniture-projects/", title: "Furniture projects" }
        ] }
      ]
    };

    const resourcesMenu = {
      href: "/research/",
      label: "Resources",
      aliases: ["/compare/", "/blog/", "/glossary/", "/wood/", "/material-library/", "/urban-wood/", "/timber-dictionary/"],
      directory: "Research and datasets",
      columns: [
        { title: "Site resources", links: [
          { href: "/examples/", title: "Examples" },
          { href: "/blog/", title: "Blog" },
          { href: "/about/", title: "Editorial process" },
          { href: "/sitemap.xml", title: "Sitemap" }
        ] },
        { title: "Materials", links: [
          { href: "/material-library/", title: "Material library" },
          { href: "/wood/", title: "Wood species" },
          { href: "/urban-wood/", title: "Urban Wood Recovery" }
        ] },
        { title: "Compare & look up", links: [
          { href: "/compare/", title: "Comparisons" },
          { href: "/timber-dictionary/", title: "Timber Industry Dictionary" },
          { href: "/glossary/", title: "Glossary" }
        ] }
      ]
    };

    // Keep newest additions first and limit the dropdown to four recent tools.
    const latestTools = [
      { href: "/veneer-layout/", title: "Veneer Layout Studio" },
      { href: "/tabletop-build/", title: "Tabletop Build" },
      { href: "/closet-layout/", title: "Closet Layout" },
      { href: "/picture-framing/", title: "Picture Framing" },
      { href: "/cabinet-refacing/", title: "Cabinet Refacing" },
      { href: "/built-in-scribe/", title: "Built-in Cabinet Scribing" },
      { href: "/furniture-fit/", title: "Furniture Fit & Delivery" },
      { href: "/door-installation/", title: "Door Installation Studio" },
      { href: "/drawer-fit/", title: "Drawer Fit Studio" },
      { href: "/solid-wood-milling/", title: "Solid Wood Milling" },
      { href: "/joinery-lab/", title: "Joinery Lab" },
      { href: "/shelf-pin-layout/", title: "Shelf Pin Studio" },
      { href: "/glue-up/", title: "Glue-Up Planner" },
      { href: "/wood-movement/", title: "Wood Movement Planner" },
      { href: "/assembly-check/", title: "Assembly Check" }
    ];

    const toolsMenu = megaMenu({ href: "/tools/", label: "Tools", directory: "All calculators and tools", columns: [
      { title: "Cut & materials", links: [
        { href: "/tools/woodworking/", title: "Woodworking tools" },
        cutListTool, kerfTool, boardFootTool
      ] },
      { title: "Layout & planning", links: [
        { href: "/tools/construction/", title: "Construction tools" },
        stairTool, tileTool, quiltTool
      ] },
      { title: "Latest tools", links: latestTools.slice(0, 4) }
    ] });
    const appsMenu = megaMenu({ href: "/apps/", label: "Apps", directory: "All apps", columns: [
      { title: "Planning apps", links: planningApps },
      { title: "Everyday tools", links: everydayApps },
      { title: "Fabrication & comparisons", links: fabricationApps }
    ] });

    return `<div class="nav-links nav-links-mega" id="site-navigation">${navMenuItem({ href: "/tools/", label: "Tools", aliases: [...[cutListTool, quiltTool, tileTool, stairTool, kerfTool, boardFootTool].map((item) => item.href), "/wood-weight-calculator/", "/screw-size-finder/", "/veneer-layout/", "/tabletop-build/", "/closet-layout/", "/picture-framing/", "/cabinet-refacing/", "/built-in-scribe/", "/furniture-fit/", "/door-installation/", "/drawer-fit/", "/cabinet-studio/", "/solid-wood-milling/", "/joinery-lab/", "/shelf-pin-layout/", "/glue-up/", "/edge-banding/", "/assembly-check/", "/finishing-planner/", "/wood-movement/"], menu: toolsMenu })}${resourceNavMenu(projectsMenu)}${resourceNavMenu(learnMenu)}${resourceNavMenu(resourcesMenu)}${navMenuItem({ href: "/apps/", label: "Apps", menu: appsMenu })}</div>`;
  }


export function menuFor(key) {
  deferredMenus.clear();
  navLinks();
  const menu = deferredMenus.get(key);
  return typeof menu === "function" ? menu() : menu;
}
