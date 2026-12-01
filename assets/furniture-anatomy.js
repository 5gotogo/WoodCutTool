(() => {
  const collectionNav = document.querySelector(".fa-volumes");
  const currentCollection = collectionNav?.querySelector("[aria-current]");
  if (currentCollection && collectionNav.scrollWidth > collectionNav.clientWidth) {
    const bounds = collectionNav.getBoundingClientRect();
    const active = currentCollection.getBoundingClientRect();
    collectionNav.scrollLeft += active.left - bounds.left - (bounds.width - active.width) / 2;
  }

  const filters = document.querySelector("[data-fa-filters]");
  if (filters) {
    const search = filters.querySelector("[data-fa-search]");
    const family = filters.querySelector("[data-fa-family]");
    const results = document.querySelector("[data-fa-results]");
    const cards = [...document.querySelectorAll("#collection [data-fa-card]")];
    const normalize = (value) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

    function filterCards() {
      const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const card of cards) {
        const matchesFamily = !family.value || family.value === card.dataset.faCard;
        const keywords = normalize(card.dataset.faKeywords);
        card.hidden = !matchesFamily || !terms.every((term) => keywords.includes(term));
        if (!card.hidden) count += 1;
      }
      results.textContent = count ? `${count} of ${cards.length} specimens` : "No matching specimens. Try a different name, material or construction.";
    }

    filters.hidden = false;
    results.hidden = false;
    search.addEventListener("input", filterCards);
    family.addEventListener("change", filterCards);
    filterCards();
  }

  for (const workbench of document.querySelectorAll("[data-fa-workbench]")) {
    let mode = "assembled";
    const pickers = [...workbench.querySelectorAll("[data-fa-picker]")];
    const summaryText = new WeakMap();

    function updateModel(model) {
      const note = model.querySelector("[data-fa-note]");
      if (!summaryText.has(model)) summaryText.set(model, note.textContent);
      const selected = model.querySelector('[data-fa-part][aria-pressed="true"]')?.dataset.faPart;
      const noteKey = selected || (mode === "load" || mode === "movement" ? mode : "");
      for (const piece of model.querySelectorAll("[data-fa-piece]")) {
        piece.classList.toggle("fa-dimmed", Boolean(selected) && piece.dataset.faPiece !== selected);
      }
      model.dataset.mode = mode;
      const text = noteKey ? model.querySelector(`[data-note="${noteKey}"]`).textContent : summaryText.get(model);
      if (note.textContent !== text) note.textContent = text;
      model.classList.add("fa-ready");
      model.querySelector("[data-fa-parts]").hidden = false;
    }

    function selectSpecimen(picker) {
      const template = document.getElementById("fa-model-" + picker.value);
      const slot = workbench.querySelector(`[data-fa-slot="${picker.dataset.faPicker}"]`);
      slot.replaceChildren(template.content.cloneNode(true));
      updateModel(slot.firstElementChild);
    }

    if (pickers.length === 2) {
      const requested = new URLSearchParams(location.search).get("left");
      const [left, right] = pickers;
      if ([...left.options].some((option) => option.value === requested)) {
        left.value = requested;
        if (right.value === requested) right.selectedIndex = [...right.options].findIndex((option) => option.value !== requested);
      }
    }
    for (const picker of pickers) {
      picker.closest("[data-fa-controls]").hidden = false;
      picker.addEventListener("change", () => selectSpecimen(picker));
      if (picker.selectedOptions[0] && !picker.selectedOptions[0].defaultSelected) selectSpecimen(picker);
    }

    workbench.querySelector("[data-fa-modes]").hidden = false;
    workbench.querySelectorAll("[data-fa-model]").forEach(updateModel);
    workbench.addEventListener("click", (event) => {
      const modeButton = event.target.closest("[data-fa-mode]");
      if (modeButton) {
        mode = modeButton.dataset.faMode;
        if (workbench.querySelector("[data-fa-angle]")) workbench.dataset.mode = mode;
        for (const button of workbench.querySelectorAll("[data-fa-mode]")) button.setAttribute("aria-pressed", String(button === modeButton));
        for (const button of workbench.querySelectorAll("[data-fa-part]")) button.setAttribute("aria-pressed", "false");
        workbench.querySelectorAll("[data-fa-model]").forEach(updateModel);
      }

      const part = event.target.closest("[data-fa-part]");
      if (part) {
        const model = part.closest("[data-fa-model]");
        const selected = part.getAttribute("aria-pressed") === "true";
        for (const button of model.querySelectorAll("[data-fa-part]")) button.setAttribute("aria-pressed", String(button === part && !selected));
        updateModel(model);
      }
    });
  }
})();
