function initBlogDirectorySearch() {
  const root = document.querySelector("[data-blog-index]");
  if (!root) return;

  const input = root.querySelector("[data-blog-search-input]");
  const status = root.querySelector("[data-blog-search-status]");
  const empty = root.querySelector("[data-blog-search-empty]");
  const featured = root.querySelector("[data-blog-featured]");
  const directoryPanel = root.querySelector("[data-blog-directory-panel]");
  const cards = [...root.querySelectorAll("[data-blog-card]")];
  const directoryItems = [...root.querySelectorAll("[data-blog-directory-item]")];
  const categoryLinks = [...root.querySelectorAll("[data-blog-category-link]")];
  const sections = [...root.querySelectorAll("[data-blog-section]")];
  const blogMain = root.querySelector(".blog-main");
  const mobileQuery = window.matchMedia("(max-width: 680px)");
  const sectionCards = cards.filter((card) => !featured?.contains(card));
  if (!input) return;
  let activeCategory = "";
  let mobileVisibleLimit = 24;

  const mobilePager = document.createElement("div");
  mobilePager.className = "blog-mobile-pager";
  mobilePager.hidden = true;
  mobilePager.innerHTML = `<p data-blog-page-status></p><button class="button secondary" type="button">${t("More")}</button>`;
  blogMain?.append(mobilePager);
  const mobilePagerStatus = mobilePager.querySelector("[data-blog-page-status]");
  const mobilePagerButton = mobilePager.querySelector("button");
  categoryLinks.forEach((link) => {
    const countElement = link.querySelector("[data-blog-category-count]");
    if (countElement && !countElement.dataset.originalBlogCategoryCount) {
      countElement.dataset.originalBlogCategoryCount = countElement.textContent;
    }
  });

  const normalize = (value) => String(value || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const getTerms = () => normalize(input.value).split(" ").filter(Boolean);
  const isMatch = (element, terms) => {
    const searchText = `${element.dataset.blogSearch || ""} ${normalize(element.textContent)}`;
    return terms.every((term) => searchText.includes(term));
  };

  const applyMobilePagination = () => {
    if (!mobileQuery.matches) {
      mobilePager.hidden = true;
      return;
    }

    const eligibleCards = sectionCards.filter((card) => card.dataset.blogFilterMatch !== "false");
    eligibleCards.forEach((card, index) => {
      const isVisible = index < mobileVisibleLimit;
      card.hidden = !isVisible;
      card.style.display = isVisible ? "" : "none";
    });

    sections.forEach((section) => {
      const visibleCards = [...section.querySelectorAll("[data-blog-card]")].some((card) => !card.hidden);
      section.hidden = !visibleCards;
      section.style.display = visibleCards ? "" : "none";
    });

    const shownCount = Math.min(mobileVisibleLimit, eligibleCards.length);
    mobilePager.hidden = eligibleCards.length === 0;
    if (mobilePagerStatus) {
      mobilePagerStatus.textContent = `${activeCategory ? `${activeCategory} · ` : ""}${shownCount} / ${eligibleCards.length}`;
    }
    if (mobilePagerButton) {
      mobilePagerButton.hidden = shownCount >= eligibleCards.length;
    }
  };

  const applyFilter = () => {
    const terms = getTerms();
    if (!terms.length && !activeCategory) {
      [...cards, ...directoryItems, ...categoryLinks, ...sections, featured].filter(Boolean).forEach((element) => {
        element.hidden = false;
        element.style.display = "";
      });
      cards.forEach((card) => {
        card.dataset.blogFilterMatch = "true";
      });
      categoryLinks.forEach((link) => {
        const countElement = link.querySelector("[data-blog-category-count]");
        if (countElement?.dataset.originalBlogCategoryCount) {
          countElement.textContent = countElement.dataset.originalBlogCategoryCount;
        }
      });
      if (status) status.textContent = `${directoryItems.length} articles`;
      if (empty) empty.hidden = true;
      applyMobilePagination();
      return;
    }

    let visibleItems = 0;
    const visibleByCategory = new Map();

    cards.forEach((card) => {
      const matched = (!activeCategory || card.dataset.blogCategory === activeCategory) && isMatch(card, terms);
      card.dataset.blogFilterMatch = String(matched);
      card.hidden = !matched;
      card.style.display = matched ? "" : "none";
    });

    directoryItems.forEach((item) => {
      const matched = (!activeCategory || item.dataset.blogCategory === activeCategory) && isMatch(item, terms);
      item.hidden = !matched;
      item.style.display = matched ? "" : "none";
      if (matched) {
        visibleItems += 1;
        const category = item.dataset.blogCategory || "";
        visibleByCategory.set(category, (visibleByCategory.get(category) || 0) + 1);
      }
    });

    categoryLinks.forEach((link) => {
      const category = link.dataset.blogCategoryLink || "";
      const count = visibleByCategory.get(category) || 0;
      const countElement = link.querySelector("[data-blog-category-count]");
      if (countElement) countElement.textContent = String(count);
      const hideLink = count === 0;
      link.hidden = hideLink;
      link.style.display = hideLink ? "none" : "";
    });

    sections.forEach((section) => {
      const visibleCards = [...section.querySelectorAll("[data-blog-card]")].some((card) => !card.hidden);
      const hideSection = !visibleCards;
      section.hidden = hideSection;
      section.style.display = hideSection ? "none" : "";
    });

    if (featured) {
      const visibleFeaturedCards = [...featured.querySelectorAll("[data-blog-card]")].some((card) => !card.hidden);
      const hideFeatured = !visibleFeaturedCards;
      featured.hidden = hideFeatured;
      featured.style.display = hideFeatured ? "none" : "";
    }

    if (status) status.textContent = `${visibleItems} matches`;

    if (empty) {
      empty.hidden = visibleItems > 0;
    }

    applyMobilePagination();
  };

  // Prefill from ?q= when linking to filtered blog directory views.
  try {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      input.value = q;
      if (directoryPanel) directoryPanel.open = true;
    }
  } catch (e) { /* ignore */ }

  input.addEventListener("input", () => {
    activeCategory = "";
    mobileVisibleLimit = 24;
    applyFilter();
  });
  categoryLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileQuery.matches) return;
      activeCategory = link.dataset.blogCategoryLink || "";
      input.value = "";
      mobileVisibleLimit = 24;
      applyFilter();
    });
  });
  mobilePagerButton?.addEventListener("click", () => {
    mobileVisibleLimit += 24;
    applyMobilePagination();
  });
  mobileQuery.addEventListener?.("change", () => {
    mobileVisibleLimit = 24;
    applyFilter();
  });
  applyFilter();
}

function initLearnMobileSections() {
  const root = document.querySelector(".learn-page");
  if (!root) return;
  const sections = [...root.querySelectorAll(":scope > .template-category-section")];
  if (!sections.length) return;
  const mobileQuery = window.matchMedia("(max-width: 680px)");

  const entries = sections.map((section, index) => {
    const heading = section.querySelector(":scope > .template-category-heading");
    const content = section.querySelector(":scope > .grid.tools");
    const title = heading?.querySelector("h2")?.textContent.trim() || `Section ${index + 1}`;
    if (!heading || !content) return null;
    if (!content.id) content.id = `learn-section-${section.id || index + 1}`;

    const button = document.createElement("button");
    button.className = "learn-section-toggle";
    button.type = "button";
    button.setAttribute("aria-controls", content.id);
    button.innerHTML = `<span aria-hidden="true"></span>`;
    heading.append(button);

    const setExpanded = (expanded) => {
      content.hidden = !expanded;
      section.classList.toggle("is-expanded", expanded);
      button.setAttribute("aria-expanded", String(expanded));
      button.setAttribute("aria-label", `${expanded ? "Hide" : "Show"} ${title} guides`);
    };

    button.addEventListener("click", () => {
      section.dataset.learnUserToggled = "true";
      setExpanded(button.getAttribute("aria-expanded") !== "true");
    });

    return { section, content, button, setExpanded, index };
  }).filter(Boolean);

  const sync = () => {
    entries.forEach(({ section, content, button, setExpanded, index }) => {
      if (!mobileQuery.matches) {
        content.hidden = false;
        button.hidden = true;
        section.classList.remove("is-expanded");
        return;
      }
      button.hidden = false;
      if (!section.dataset.learnUserToggled) {
        const hashMatches = Boolean(window.location.hash && `#${section.id}` === window.location.hash);
        setExpanded(index === 0 || hashMatches);
      }
    });
  };

  mobileQuery.addEventListener?.("change", sync);
  window.addEventListener("hashchange", sync);
  sync();
}

function initApp() {
  if (window.WCTAppInitialized) return;
  window.WCTAppInitialized = true;
  initI18n();
  initHeroCutPlanner();
  if (document.querySelector("script[data-calculator]")) return;
  initCutList();
  initStairs();
  initBoardFoot();
  initKerf();
  initFractionCalculator();
  initInchMmConverter();
  initConversionCalculators();
  initLumberCalculator();
  initSheetCalculator();
  initMaterialCostCalculator();
  initCostEstimator();
  initWoodWeightCalculator();
  initScrewSizeFinder();
  initDrillBitFinder();
  initMaterialListGenerator();
  initWaste();
  initQuiltFit();
  initTileCalculator();
  initBlogDirectorySearch();
  initLearnMobileSections();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp, { once: true });
} else {
  initApp();
}
