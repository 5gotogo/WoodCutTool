(function () {
  const deferredMenus = new Map();
  const languagePicker = `<label class="language-picker"><span class="visually-hidden">Language</span><select id="language-select" aria-label="Language"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="es">Español</option><option value="pt">Português</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="nl">Nederlands</option><option value="it">Italiano</option><option value="ar">العربية</option><option value="ja">日本語</option></select></label>`;

  function route() {
    return window.location.pathname || "/";
  }

  function ctaFor() {
    return ["Download CutList App", "/apps/cutlist/"];
  }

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

  function header() {
    const [label, href] = ctaFor();
    const isStoreLink = href.includes("apps.apple.com") || href.startsWith("/go/cutlist/");
    // Let localized download copy wrap within the available mobile header space.
    const landingStyle = href === "/apps/cutlist/"
      ? ' style="flex-shrink:1;min-width:0;white-space:normal"'
      : "";
    const storeIcon = isStoreLink
      ? `<span class="nav-store-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.6 2 .9 0 1.3-.6 2.5-.6s1.5.6 2.5.6c1.1 0 1.8-1 2.5-2a8.7 8.7 0 0 0 1.1-2.3 3.5 3.5 0 0 1-2.1-3Zm-2-6c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.6-1 2.6 1 .1 2-.5 2.7-1.2Z"/></svg></span>`
      : "";
    return `<header class="site-header"><nav class="nav" aria-label="Main navigation"><a class="brand" href="/" aria-label="WoodCutTool home"><img class="brand-icon" src="/assets/icons/brand-icon.webp" width="34" height="34" alt=""><span class="brand-name">WoodCutTool</span></a>${navLinks()}<button class="mobile-nav-toggle" type="button" aria-controls="site-navigation" aria-expanded="false"><span class="mobile-nav-toggle-icon" aria-hidden="true"><span></span><span></span><span></span></span><span class="visually-hidden">Open menu</span></button><a class="button small nav-download-cta" href="${href}" aria-label="${label}"${landingStyle}${isStoreLink ? ' data-app-store-link data-platform-label data-conversion-placement="navigation" rel="nofollow noopener"' : ""}>${storeIcon}<span data-platform-label-text>${label}</span></a></nav></header>`;
  }

  function footerColumn(title, links, primaryHrefs = null) {
    const renderLinks = (items) => items.map(({ href, label, rel = "" }) => `<a href="${href}"${rel ? ` rel="${rel}"` : ""}>${label}</a>`).join("");
    const primary = primaryHrefs ? links.filter(({ href }) => primaryHrefs.includes(href)) : links;
    const remaining = primaryHrefs ? links.filter(({ href }) => !primaryHrefs.includes(href)) : [];
    const more = remaining.length ? `<details class="footer-more"><summary>More resources</summary><div class="footer-more-links">${renderLinks(remaining)}</div></details>` : "";
    return `<div class="footer-column"><h2>${title}</h2>${renderLinks(primary)}${more}</div>`;
  }

  function footer() {
    const product = [
      { href: "/cutlist/", label: "CutList" },
      { href: "/apps/cutlist/", label: "CutList iPhone app" },
      { href: "/plywood-cut-calculator/", label: "Plywood calculator" },
      { href: "/cut-list-calculator/", label: "Cut list calculator" },
      { href: "/quiltfit/", label: "QuiltFit" },
      { href: "/apps/quiltfit/", label: "QuiltFit app" },
      { href: "/apps/tilefit-tile-layout-planner/", label: "TileFit app" },
      { href: "/stringer/", label: "Stair stringer" },
      { href: "/apps/stringer/", label: "Stringer app" },
      { href: "/tile-calculator/", label: "Tile calculator" },
      { href: "/tools/", label: "All tools" }
    ];

    const planning = [
      { href: "/templates/kitchen-cabinet-cut-list/", label: "Kitchen cabinet cut list" },
      { href: "/tools/components/", label: "Component cut list calculators" },
      { href: "/templates/bookcase-cut-list/", label: "Bookcase template" },
      { href: "/templates/workbench-cut-list/", label: "Workbench template" },
      { href: "/learn/how-many-sheets-of-plywood-do-i-need/", label: "Sheet count guide" },
      { href: "/learn/how-to-reduce-plywood-waste/", label: "Reduce plywood waste" },
      { href: "/learn/grain-direction-in-plywood-layouts/", label: "Grain direction" },
      { href: "/learn/saw-kerf-explained/", label: "Saw kerf explained" },
      { href: "/learn/project-cost-estimate-from-cut-list/", label: "Project cost estimate" },
      { href: "/compare/best-way-to-create-a-wood-cut-list/", label: "Choose a cut list workflow" },
      { href: "/compare/cut-list-app-vs-spreadsheet/", label: "App vs spreadsheet" }
    ];

    const resources = [
      { href: "/about/", label: "About & editorial process" },
      { href: "/research/", label: "Research & datasets" },
      { href: "/projects/", label: "Guided project playbooks" },
      { href: "/one-sheet-projects/", label: "One-sheet plywood projects" },
      { href: "/offcut-planner/", label: "Offcut Planner" },
      { href: "/cabinet-studio/", label: "Cabinet Studio" },
      { href: "/shelf-pin-layout/", label: "Shelf Pin Studio" },
      { href: "/door-installation/", label: "Door Installation Studio" },
      { href: "/drawer-fit/", label: "Drawer Fit Studio" },
      { href: "/joinery-lab/", label: "Joinery Lab" },
      { href: "/glue-up/", label: "Glue-Up Planner" },
      { href: "/assembly-check/", label: "Assembly Check" },
      { href: "/edge-banding/", label: "Edge Banding Planner" },
      { href: "/wood-movement/", label: "Wood Movement Planner" },
      { href: "/finishing-planner/", label: "Finishing Planner" },
      { href: "/tools/components/", label: "Cut list component library" },
      { href: "/troubleshooting/", label: "Troubleshooting" },
      { href: "/checklists/", label: "Woodworking checklists" },
      { href: "/worksheets/", label: "Woodworking worksheets" },
      { href: "/examples/", label: "Cut list examples" },
      { href: "/learn/", label: "Learning hub" },
      { href: "/templates/", label: "Templates" },
      { href: "/compare/", label: "Comparisons" },
      { href: "/glossary/", label: "Glossary" },
      { href: "/wood/", label: "Wood species" },
      { href: "/material-library/", label: "Material library" },
      { href: "/blog/", label: "Blog" },
      { href: "/apps/", label: "App library" },
      { href: "mailto:727268425@qq.com", label: "Contact" },
      { href: "/sitemap.xml", label: "Sitemap" }
    ];

    const legal = [
      { href: "/privacy-policy/", label: "Privacy Policy" },
      { href: "/terms-of-service/", label: "Terms of Service" },
      { href: "/disclaimer/", label: "Disclaimer" },
      { href: "/cookie-policy/", label: "Cookie Policy" },
      { href: "/copyright-notice/", label: "Copyright Notice" },
      { href: "/acceptable-use-policy/", label: "Acceptable Use" },
      { href: "/external-links-policy/", label: "External Links" }
    ];

    const primaryResources = ["/about/", "/research/", "/projects/", "/offcut-planner/", "/checklists/", "/learn/", "/templates/", "/glossary/", "/blog/", "/apps/"];

    return `<footer class="site-footer"><div class="footer-inner"><nav class="footer-directory" aria-label="Footer navigation">${footerColumn("Product", product)}${footerColumn("Planning", planning)}${footerColumn("Resources", resources, primaryResources)}${footerColumn("Legal", legal)}</nav><div class="footer-bottom"><a class="footer-brand" href="/"><span class="brand-mark">W</span><span>WoodCutTool</span></a><p class="muted">© 2026 WoodCutTool</p><div class="footer-actions">${languagePicker}</div></div></div></footer>`;
  }

  function mount(selector, fallbackSelector, html, insertFallback) {
    const target = document.querySelector(selector);
    if (target) {
      target.outerHTML = html;
      return;
    }

    const fallback = document.querySelector(fallbackSelector);
    if (fallback) {
      fallback.outerHTML = html;
      return;
    }

    insertFallback(html);
  }

  // The shared header is prebuilt once. Match its action to the current page after mounting.
  function pageAction(workflow) {
    const path = route();
    if (workflow) {
      return path === workflow.app
        ? ["Free calculator", workflow.calculator]
        : [workflow.name + " app", workflow.app];
    }
    if (path === "/tools/") return ["Project guides", "#project-guides"];
    if (["/tools/textiles/", "/tools/construction/", "/tools/woodworking/"].includes(path)) {
      return ["All calculators", "/tools/"];
    }
    if (path === "/") return ["CutList app", "/apps/cutlist/"];
    return null;
  }

  function renderSiteChrome() {
    mount("[data-site-header]", ".site-header", header(), (html) => {
      const skipLink = document.querySelector(".skip-link");
      if (skipLink) {
        skipLink.insertAdjacentHTML("afterend", html);
      } else {
        document.body.insertAdjacentHTML("afterbegin", html);
      }
    });

    const target = pageAction(document.querySelector("meta[data-maker]")?.dataset);
    const action = document.querySelector(".site-header .nav-download-cta");
    if (target && action) {
      const [label, href] = target;
      action.href = href;
      action.setAttribute("aria-label", label);
      action.querySelector("[data-platform-label-text]").textContent = label;
    }

    mount("[data-site-footer]", ".site-footer", footer(), (html) => {
      document.body.insertAdjacentHTML("beforeend", html);
    });
    // Wrap the language picker when the three footer columns no longer fit.
    const bottom = document.querySelector(".site-footer .footer-bottom");
    if (bottom) bottom.style.gridTemplateColumns = "repeat(auto-fit,minmax(min(100%,220px),1fr))";
  }

  function routeAppStoreLinks() {
    for (const link of document.querySelectorAll('a[href^="https://apps.apple.com/us/app/"]')) {
      const destination = new URL(link.href);
      if (!/^\/us\/app\/(?:[a-z0-9-]+\/)?id\d+$/i.test(destination.pathname)) continue;
      const params = new URLSearchParams({ product: destination.pathname });
      if (destination.search) params.set("query", destination.search);
      link.href = `/go/app-store/?${params}`;
    }
  }

  function initMegaNavigation() {
    const nav = document.querySelector(".nav");
    const navLinks = document.querySelector(".nav-links-mega");
    if (!nav || !navLinks || navLinks.dataset.boundMegaNavigation) return;
    navLinks.dataset.boundMegaNavigation = "true";

    const mobileQuery = window.matchMedia("(max-width: 979px)");
    const mobileToggle = nav.querySelector(".mobile-nav-toggle");
    const items = [...navLinks.querySelectorAll(".nav-menu-item")];
    if (!items.length) return;

    const updateMenuTop = () => {
      if (!mobileQuery.matches) return;
      const header = nav.closest(".site-header");
      const bottom = header ? header.getBoundingClientRect().bottom : nav.getBoundingClientRect().bottom;
      navLinks.style.setProperty("--mega-menu-top", `${Math.max(0, Math.round(bottom))}px`);
    };

    const closeSubmenus = () => {
      items.forEach((item) => {
        item.classList.remove("is-open");
        const toggle = item.querySelector(".nav-menu-toggle");
        const label = item.querySelector(".nav-trigger")?.textContent.trim() || "navigation";
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", `Open ${label} menu`);
        if (toggle?.querySelector(".visually-hidden")) {
          toggle.querySelector(".visually-hidden").textContent = `Open ${label} menu`;
        }
      });
      nav.classList.remove("nav-mega-open");
    };

    const setMobileNavigation = (isOpen) => {
      if (!mobileQuery.matches) isOpen = false;
      if (isOpen) updateMenuTop();
      nav.classList.toggle("nav-mobile-open", isOpen);
      document.body.classList.toggle("mobile-navigation-open", isOpen);
      mobileToggle?.setAttribute("aria-expanded", String(isOpen));
      mobileToggle?.setAttribute("aria-label", `${isOpen ? "Close" : "Open"} menu`);
      if (mobileToggle?.querySelector(".visually-hidden")) {
        mobileToggle.querySelector(".visually-hidden").textContent = `${isOpen ? "Close" : "Open"} menu`;
      }
      if (!isOpen) closeSubmenus();
    };

    const closeMenus = () => setMobileNavigation(false);

    const ensureMenu = (item) => {
      if (!item.querySelector(".mega-menu")) {
        const deferredMenu = deferredMenus.get(item.dataset.menuKey || "");
        const menu = typeof deferredMenu === "function" ? deferredMenu() : deferredMenu;
        if (menu) item.insertAdjacentHTML("beforeend", menu);
      }
    };

    const openMenu = (item) => {
      ensureMenu(item);
      updateMenuTop();
      items.forEach((candidate) => {
        const isCurrent = candidate === item;
        candidate.classList.toggle("is-open", isCurrent);
        const toggle = candidate.querySelector(".nav-menu-toggle");
        const label = candidate.querySelector(".nav-trigger")?.textContent.trim() || "navigation";
        const action = isCurrent ? "Close" : "Open";
        toggle?.setAttribute("aria-expanded", String(isCurrent));
        toggle?.setAttribute("aria-label", `${action} ${label} menu`);
        if (toggle?.querySelector(".visually-hidden")) {
          toggle.querySelector(".visually-hidden").textContent = `${action} ${label} menu`;
        }
      });
      nav.classList.add("nav-mega-open");
    };

    mobileToggle?.addEventListener("click", () => {
      setMobileNavigation(!nav.classList.contains("nav-mobile-open"));
    });

    items.forEach((item) => {
      const toggle = item.querySelector(".nav-menu-toggle");
      if (!toggle) return;
      toggle.setAttribute("aria-expanded", "false");
      item.addEventListener("pointerenter", (event) => {
        if (!mobileQuery.matches && event.pointerType !== "touch") ensureMenu(item);
      });
      item.addEventListener("focusin", () => {
        if (!mobileQuery.matches) ensureMenu(item);
      });
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (item.classList.contains("is-open")) {
          closeSubmenus();
        } else {
          openMenu(item);
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("nav-mega-open") && !nav.classList.contains("nav-mobile-open")) return;
      if (!event.target.closest(".site-header")) closeMenus();
    });

    navLinks.addEventListener("click", (event) => {
      if (mobileQuery.matches && event.target.closest("a")) closeMenus();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenus();
    });

    window.addEventListener("scroll", () => {
      if (nav.classList.contains("nav-mega-open")) updateMenuTop();
    }, { passive: true });

    mobileQuery.addEventListener?.("change", closeMenus);
  }

  function initBackToTop() {
    if (typeof document.createElement !== "function" || document.querySelector("[data-back-to-top]")) return;
    const button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    button.hidden = true;
    button.dataset.backToTop = "true";
    button.setAttribute("aria-label", "Back to top");
    button.innerHTML = `<span aria-hidden="true">↑</span>`;
    document.body.append(button);

    let updateFrame = 0;
    let isVisible = false;
    const updateVisibility = () => {
      updateFrame = 0;
      const nextVisible = window.scrollY >= 1100;
      if (nextVisible === isVisible) return;
      isVisible = nextVisible;
      button.hidden = !nextVisible;
    };
    const requestVisibilityUpdate = () => {
      if (!updateFrame && isVisible !== (window.scrollY >= 1100)) {
        updateFrame = window.requestAnimationFrame(updateVisibility);
      }
    };

    button.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    window.addEventListener("scroll", requestVisibilityUpdate, { passive: true });
    updateVisibility();
  }

  function initMobileExperience() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const mobileQuery = window.matchMedia("(max-width: 680px)");

    const progress = document.createElement("span");
    progress.className = "reading-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = "<span></span>";
    header.append(progress);

    // Keep the original transform and rounding. Only remeasure the document
    // when its contents or the viewport resize, not on every scroll frame.
    let scrollFrame = 0, range = 0, lastProgress = "0.0000";
    const observeSize = typeof ResizeObserver === "function";
    const updatePageProgress = () => {
      scrollFrame = 0;
      if (!mobileQuery.matches) return;
      if (!range || !observeSize) range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const top = window.scrollY;
      const value = Math.min(1, Math.max(0, top / range)).toFixed(4);
      if (lastProgress !== value) {
        progress.style.setProperty("--reading-progress", value);
        lastProgress = value;
      }
      header.classList.toggle("is-page-scrolled", top > 12);
    };
    const requestPageProgress = () => {
      if (scrollFrame || !mobileQuery.matches) return;
      // The initial CSS already displays zero. No layout read on a cold load.
      if (!window.scrollY && lastProgress === "0.0000" && !header.classList.contains("is-page-scrolled")) return;
      scrollFrame = window.requestAnimationFrame(updatePageProgress);
    };

    const rails = [...document.querySelectorAll("[data-mobile-rail]")].map((rail, railIndex) => {
      const items = [...rail.children];
      if (items.length < 2) return null;

      const status = document.createElement("div");
      status.className = "mobile-rail-status";
      status.setAttribute("aria-hidden", "true");
      status.innerHTML = `<span class="mobile-rail-track"><span></span></span><span class="mobile-rail-count">1 / ${items.length}</span>`;
      rail.insertAdjacentElement("afterend", status);
      rail.dataset.mobileRailIndex = String(railIndex + 1);
      rail.tabIndex = 0;

      let railFrame = 0;
      const getActiveIndex = () => {
        const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2;
        let activeIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;
        items.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - railCenter);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            activeIndex = index;
          }
        });
        return activeIndex;
      };
      let lastIndex = -1;
      const updateRail = () => {
        railFrame = 0;
        if (!mobileQuery.matches) return;
        const activeIndex = getActiveIndex();
        if (activeIndex === lastIndex) return;
        lastIndex = activeIndex;
        const ratio = items.length > 1 ? activeIndex / (items.length - 1) : 0;
        status.style.setProperty("--mobile-rail-progress", ratio.toFixed(4));
        const count = status.querySelector(".mobile-rail-count");
        if (count) count.textContent = `${activeIndex + 1} / ${items.length}`;
        rail.classList.toggle("is-scroll-start", activeIndex === 0);
        rail.classList.toggle("is-scroll-end", activeIndex === items.length - 1);
      };
      const requestRailUpdate = () => {
        if (railFrame) return;
        railFrame = window.requestAnimationFrame(updateRail);
      };
      rail.addEventListener("scroll", requestRailUpdate, { passive: true });
      rail.addEventListener("keydown", (event) => {
        if (!mobileQuery.matches || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const rtl = document.documentElement.dir === "rtl";
        const forward = event.key === "ArrowRight" ? 1 : -1;
        const targetIndex = Math.min(items.length - 1, Math.max(0, getActiveIndex() + (rtl ? -forward : forward)));
        const railRect = rail.getBoundingClientRect();
        const targetRect = items[targetIndex].getBoundingClientRect();
        const inset = Number.parseFloat(getComputedStyle(rail).paddingLeft) || 0;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        rail.scrollBy({ left: targetRect.left - railRect.left - inset, behavior: reduceMotion ? "auto" : "smooth" });
      });
      return requestRailUpdate;
    }).filter(Boolean);

    const sync = () => {
      range = 0;
      requestPageProgress();
      rails.forEach(requestUpdate => requestUpdate());
    };
    if (observeSize) new ResizeObserver(() => {
      range = 0;
      if (window.scrollY) requestPageProgress();
    }).observe(document.documentElement);
    window.addEventListener("scroll", requestPageProgress, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    mobileQuery.addEventListener?.("change", sync);
    sync();
  }

  function initNavigationPrefetch() {
    if (typeof HTMLScriptElement === "undefined" || !HTMLScriptElement.supports?.("speculationrules")) return;
    const connection = navigator.connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "")) return;
    const install = () => {
      if (document.querySelector("script[data-navigation-prefetch]")) return;
      const rules = document.createElement("script");
      rules.type = "speculationrules";
      rules.dataset.navigationPrefetch = "true";
      rules.textContent = JSON.stringify({ prefetch: [{
        where: { and: [
          { href_matches: "/*/" },
          { not: { href_matches: ["/", "/api/*", "/go/*", location.pathname] } },
          { not: { selector_matches: 'a[download], a[target]:not([target="_self"]), a[rel~="nofollow"], a[href*="?"], a[href*="#"], a[data-no-prefetch], [data-no-prefetch] a' } },
        ] },
        eagerness: "moderate",
      }] });
      document.body.appendChild(rules);
    };
    // Wait for paint and idle time before matching links.
    const schedule = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(install, { timeout: 1000 });
      } else {
        setTimeout(install, 0);
      }
    }));
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
  }

  renderSiteChrome();
  if (window.location.pathname.startsWith("/apps/")) routeAppStoreLinks();
  initMegaNavigation();
  initNavigationPrefetch();
  const initDeferredExperience = () => {
    initBackToTop();
    initMobileExperience();
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(initDeferredExperience, { timeout: 1000 });
  } else if (typeof setTimeout === "function") {
    setTimeout(initDeferredExperience, 0);
  } else {
    initDeferredExperience();
  }
})();
