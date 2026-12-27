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

  function menuLink({ href, title, description, aliases = [] }) {
    const active = isActive(href, aliases) ? " active" : "";
    return `<a class="mega-link${active}" href="${href}"><span>${title}</span><span class="mega-link-description">${description}</span></a>`;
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
    const cutListTool = { href: "/cutlist/", aliases: ["/cut-list-calculator/", "/plywood-cut-calculator/"], title: "CutList", description: "Optimize sheet cuts and reduce waste" };
    const quiltTool = { href: "/quiltfit/", title: "QuiltFit", description: "Plan quilt blocks and fabric" };
    const tileTool = { href: "/tile-calculator/", title: "Tile calculator", description: "Estimate tile, boxes and waste" };
    const stairTool = { href: "/stringer/", aliases: ["/stair-stringer-calculator/"], title: "Stair stringer", description: "Calculate rise, run and cuts" };
    const kerfTool = { href: "/kerf-calculator/", title: "Kerf calculator", description: "Allow for saw blade width" };
    const boardFootTool = { href: "/board-foot-calculator/", title: "Board foot", description: "Calculate lumber volume" };

    const planningApps = [
      { href: "/apps/cutlist/", aliases: ["/apps/cutlist-plywood-optimizer/"], title: "CutList app", description: "Save cut lists and sheet layouts" },
      { href: "/apps/quiltfit/", aliases: ["/apps/quiltfit-quilt-design-planner/"], title: "QuiltFit app", description: "Design quilts and plan fabric" },
      { href: "/apps/tilefit-tile-layout-planner/", title: "TileFit app", description: "Lay out tile and export cut plans" },
      { href: "/apps/stringer/", aliases: ["/apps/stringer-stair-layout/"], title: "Stringer app", description: "Save stair layouts and cut sheets" }
    ];
    const everydayApps = [
      { href: "/apps/thumbtype-typing-speed-test/", title: "ThumbType", description: "Test typing speed and accuracy" },
      { href: "/apps/atomic-clock-precision-time/", title: "Atomic Clock", description: "Compare device time with UTC" },
      { href: "/apps/private-meeting-transcriber/", title: "Priviscribe", description: "Transcribe audio on your device" }
    ];
    const fabricationApps = [
      { href: "/apps/ductlab-hvac-duct-layout/", title: "DuctLab", description: "Lay out HVAC duct fittings" },
      { href: "/apps/casework-cabinet-cut-lists/", title: "Casework", description: "Plan cabinet parts and cuts" },
      { href: "/apps/compare/", title: "App comparisons", description: "Compare features and workflows" }
    ];

    const learnMenu = {
      href: "/learn/", label: "Learn", aliases: ["/timber-industry/", "/wood-mechanics/", "/wood-durability/", "/wood-anatomy/", "/wood-drying/", "/wood-panel-atlas/", "/furniture-anatomy/"], directory: "All learning guides",
      columns: [
        { title: "Wood science", links: [
          { href: "/timber-industry/", title: "Timber Industry Guide", description: "From sawlogs to finished stock" },
          { href: "/wood-anatomy/", title: "Wood Anatomy", description: "Read growth rings and grain" },
          { href: "/wood-drying/", title: "Wood Drying", description: "Track moisture as lumber dries" },
          { href: "/wood-mechanics/", title: "Wood Mechanics", description: "Understand stiffness and loads" },
          { href: "/wood-durability/", title: "Wood Durability", description: "Manage weathering and decay" }
        ] },
        { title: "Woodworking", links: [
          { href: "/learn/woodworking/", title: "Woodworking hub", description: "Plan cuts, cabinets and stock" },
          { href: "/learn/plywood/", title: "Plywood hub", description: "Plan sheets, grain and waste" },
          { href: "/wood-panel-atlas/", title: "Wood Panel Atlas", description: "Identify cores, faces and grades" },
          { href: "/furniture-anatomy/", title: "Furniture Anatomy Atlas", description: "Explore furniture and wooden objects" },
          { href: "/troubleshooting/", title: "Troubleshooting", description: "Diagnose cutting and fit issues" }
        ] },
        { title: "Construction", links: [
          { href: "/learn/stairs/", title: "Stairs", description: "Work out rise, run and treads" },
          { href: "/learn/roofing/", title: "Roofing", description: "Plan pitch, rafters and shingles" },
          { href: "/learn/tile-calculator-inputs-explained/", title: "Tile planning", description: "Measure layout, grout and waste" },
          { href: "/learn/material-estimation-for-carpentry/", title: "Material estimates", description: "Estimate quantities and costs" },
          { href: "/checklists/", title: "Project checklists", description: "Verify key steps before building" }
        ] },
        { title: "Outdoor", links: [
          { href: "/learn/deck/", title: "Deck", description: "Plan boards, stairs and finishes" },
          { href: "/learn/fence/", title: "Fence", description: "Space posts and pickets" },
          { href: "/learn/playhouse-plywood-material-guide/", title: "Playhouse projects", description: "Choose panels for outdoor builds" },
          { href: "/examples/outdoor-storage-box-cut-list/", title: "Outdoor storage", description: "Plan box parts and drainage" }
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
          { href: "/workshop-atlas/", title: "Workshop Atlas", description: "Plan shop layout and workflow" },
          { href: "/one-sheet-projects/", title: "One-sheet project gallery", description: "Build from one 4×8 sheet" },
          { href: "/offcut-planner/", title: "Offcut Planner", description: "Track and reuse leftover stock" },
          { href: "/cabinet-studio/", title: "Cabinet Studio", description: "Design cabinets and export cuts" }
        ] },
        { title: "Calculations & records", links: [
          { href: "/tools/components/", title: "Component calculators", description: "Size cabinet and drawer parts" },
          { href: "/estimating/", title: "Material & cost planning", description: "Budget for materials and waste" },
          { href: "/worksheets/", title: "Worksheets", description: "Record sizes and setups" },
          { href: "/checklists/", title: "Checklists", description: "Verify key steps before building" }
        ] },
        { title: "Guides & references", links: [
          { href: "/troubleshooting/", title: "Troubleshooting", description: "Diagnose cutting and fit issues" },
          { href: "/research/", title: "Open datasets", description: "Inspect methods and download CSVs" },
          { href: "/learn/topics/cabinet-planning/", title: "Cabinet planning", description: "From site measures to final fit" },
          { href: "/learn/topics/furniture-projects/", title: "Furniture projects", description: "Find templates and build guides" }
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
          { href: "/examples/", title: "Examples", description: "Inspect cut lists and layouts" },
          { href: "/blog/", title: "Blog", description: "Read recent guides and tips" },
          { href: "/about/", title: "Editorial process", description: "See how guides are produced" },
          { href: "/sitemap.xml", title: "Sitemap", description: "Browse the site’s page index" }
        ] },
        { title: "Materials", links: [
          { href: "/material-library/", title: "Material library", description: "Compare sheet sizes and costs" },
          { href: "/wood/", title: "Wood species", description: "Look up density and hardness" },
          { href: "/urban-wood/", title: "Urban Wood Recovery", description: "Track salvaged logs and lumber" }
        ] },
        { title: "Compare & look up", links: [
          { href: "/compare/", title: "Comparisons", description: "Weigh tools and materials" },
          { href: "/timber-dictionary/", title: "Timber Industry Dictionary", description: "Look up grades and trade terms" },
          { href: "/glossary/", title: "Glossary", description: "Define shop and layout terms" }
        ] }
      ]
    };

    // Keep newest additions first and limit the dropdown to four recent tools.
    const latestTools = [
      { href: "/duct-size-calculator/", title: "HVAC Duct Size", description: "Compare openings from CFM" },
      { href: "/drop-ceiling-tile-calculator/", title: "Drop Ceiling Tiles", description: "Plan panels and borders" },
      { href: "/tools/textiles/", title: "Fabric and Yarn", description: "Yardage, cushions and gauge" },
      { href: "/sheet-stock-cost-calculator/", title: "Sheet Stock Costs", description: "Compare two sheet sizes" },
      { href: "/cabinet-pull-hole-calculator/", title: "Cabinet Pulls", description: "Map mirrored hole positions" },
      { href: "/plank-flooring-calculator/", title: "Plank Flooring", description: "Stagger plank joints" },
      { href: "/round-reducer-calculator/", title: "Round Reducer", description: "Develop a duct pattern" },
      { href: "/l-shaped-tile-calculator/", title: "L-Shaped Tile" },
      { href: "/wallpaper-roll-calculator/", title: "Wallpaper Rolls" },
      { href: "/segmented-ring-calculator/", title: "Segmented Rings" },
      { href: "/circular-arch-calculator/", title: "Circular Arch" },
      { href: "/rectangular-duct-transition-calculator/", title: "Duct Transitions" },
      { href: "/u-channel-flat-pattern-calculator/", title: "U-Channel" },
      { href: "/veneer-layout/", title: "Veneer Layout Studio", description: "Match leaves and plan seams" },
      { href: "/tabletop-build/", title: "Tabletop Build", description: "Arrange boards and check trim" },
      { href: "/closet-layout/", title: "Closet Layout", description: "Size uprights and shelf bays" },
      { href: "/picture-framing/", title: "Picture Framing", description: "Size miters and moulding" },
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
        { href: "/tools/woodworking/", title: "Woodworking tools", description: "Cut lists, cabinets and joinery" },
        cutListTool, kerfTool, boardFootTool
      ] },
      { title: "Layout & planning", links: [
        { href: "/tools/construction/", title: "Construction tools", description: "Stairs, decks, fences and roofs" },
        stairTool, tileTool, quiltTool
      ] },
      { title: "Latest tools", links: latestTools.slice(0, 4) }
    ] });
    const appsMenu = megaMenu({ href: "/apps/", label: "Apps", directory: "All apps", columns: [
      { title: "Planning apps", links: planningApps },
      { title: "Everyday tools", links: everydayApps },
      { title: "Fabrication & comparisons", links: fabricationApps }
    ] });

    return `<div class="nav-links nav-links-mega" id="site-navigation">${navMenuItem({ href: "/tools/", label: "Tools", aliases: [...[cutListTool, quiltTool, tileTool, stairTool, kerfTool, boardFootTool, ...latestTools].map((item) => item.href), "/wood-weight-calculator/", "/screw-size-finder/", "/cabinet-studio/", "/edge-banding/", "/finishing-planner/"], menu: toolsMenu })}${resourceNavMenu(projectsMenu)}${resourceNavMenu(learnMenu)}${resourceNavMenu(resourcesMenu)}${navMenuItem({ href: "/apps/", label: "Apps", menu: appsMenu })}</div>`;
  }


export function menuFor(key) {
  deferredMenus.clear();
  navLinks();
  const menu = deferredMenus.get(key);
  return typeof menu === "function" ? menu() : menu;
}
