const search = document.querySelector("[data-atlas-search]");
const chapters = Array.from(document.querySelectorAll("[data-atlas-chapter]"), (section) => ({
  section,
  links: Array.from(section.querySelectorAll("[data-atlas-card]"), (card) => ({
    card,
    label: (card.textContent + " " + card.dataset.atlasCard).toLowerCase(),
  })),
}));
const query = search.querySelector("input");
const status = document.querySelector("[data-atlas-status]");
const empty = document.querySelector("[data-atlas-empty]");
const topics = document.querySelector("[data-atlas-topics]");

function filterGuides() {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { section, links } of chapters) {
    let matches = 0;
    for (const { card, label } of links) {
      const match = words.every((word) => label.includes(word));
      card.hidden = !match;
      if (match) matches += 1;
    }
    section.hidden = matches === 0;
    count += matches;
  }
  status.textContent = count === 1 ? "1 guide" : count + " guides";
  empty.hidden = count > 0;
}

search.addEventListener("submit", (event) => event.preventDefault());
query.addEventListener("input", filterGuides);
search.addEventListener("reset", (event) => {
  event.preventDefault();
  query.value = "";
  query.focus();
  filterGuides();
});
topics.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    query.value = "";
    filterGuides();
  }
});

filterGuides();
search.hidden = false;
