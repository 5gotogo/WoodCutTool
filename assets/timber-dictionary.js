(() => {
  const form = document.querySelector("[data-timber-search]");
  if (!form) return;

  const query = form.elements.namedItem("q");
  const category = form.elements.namedItem("category");
  const status = form.querySelector("[role=status]");
  const buttons = [...form.querySelectorAll("[data-letter]")];
  const topics = [...document.querySelectorAll("[data-timber-topics] a")];
  const empty = document.querySelector("[data-timber-empty]");
  const allowedCategories = new Set([...category.options].map(({ value }) => value));
  const allowedLetters = new Set(buttons.map(({ dataset }) => dataset.letter));
  const normalize = (value) => value.toLowerCase().normalize("NFKD")
    .replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();

  const groups = topics.map((topic) => {
    const section = document.getElementById(topic.hash.slice(1));
    const entries = [...section.querySelectorAll("[data-term]")].map((entry) => {
      const name = normalize(entry.querySelector("h3").textContent);
      const text = normalize([...entry.querySelectorAll("h3, p")].map((node) => node.textContent).join(" "));
      const aliases = entry.querySelector(".timber-alias")?.textContent.split(" · ") ?? [];
      const exactNames = [name, ...aliases.map(normalize)].map((value) => value.replaceAll(" ", ""));
      return {
        entry, text, exactNames, tokens: new Set(text.split(" ")),
        letter: /^[0-9]/.test(name) ? "#" : name[0].toUpperCase(),
      };
    });
    return { section, entries, topic };
  });

  let letter = "";

  function render() {
    const wholeQuery = normalize(query.value);
    const words = wholeQuery.split(" ").filter(Boolean);
    const compactQuery = wholeQuery.replaceAll(" ", "");
    let total = 0;
    for (const { section, entries, topic } of groups) {
      let matches = 0;
      for (const item of entries) {
        const matchesQuery = words.every((word) => word.length < 3
          ? item.tokens.has(word)
          : item.text.includes(word)) || (compactQuery.length > 1 && item.exactNames.includes(compactQuery));
        const visible = (!category.value || section.id === category.value)
          && (!letter || item.letter === letter)
          && matchesQuery;
        item.entry.hidden = !visible;
        if (visible) matches++;
      }
      section.hidden = matches === 0;
      topic.hidden = section.hidden;
      total += matches;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.letter === letter));
    status.textContent = `${total} ${total === 1 ? "term" : "terms"}`;
    empty.hidden = total !== 0;
  }

  function applyFilters() {
    render();
    const url = new URL(window.location.href);
    const target = document.getElementById(url.hash.slice(1));
    if (target?.closest("[hidden]")) url.hash = "";
    for (const [key, value] of [["q", query.value.trim()], ["category", category.value], ["letter", letter]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, "", url);
  }

  function readFilters() {
    const params = new URLSearchParams(location.search);
    query.value = (params.get("q") || "").slice(0, query.maxLength);
    category.value = allowedCategories.has(params.get("category")) ? params.get("category") : "";
    letter = allowedLetters.has(params.get("letter")) ? params.get("letter") : "";
    render();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });
  query.addEventListener("input", (event) => {
    if (!event.isComposing) applyFilters();
  });
  query.addEventListener("compositionend", applyFilters);
  category.addEventListener("change", applyFilters);
  for (const button of buttons) {
    button.addEventListener("click", () => {
      letter = button.dataset.letter;
      applyFilters();
    });
  }
  form.addEventListener("reset", (event) => {
    event.preventDefault();
    query.value = "";
    category.value = "";
    letter = "";
    applyFilters();
    query.focus();
  });
  window.addEventListener("popstate", readFilters);
  readFilters();
  form.hidden = false;

  const initialEntry = document.getElementById(location.hash.slice(1));
  if (initialEntry && !initialEntry.closest("[hidden]")) initialEntry.scrollIntoView();
})();
