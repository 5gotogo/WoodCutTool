// The hub embeds a build-time index for all three tool directories. No remote search.
const input = document.getElementById("tool-search");
const matches = document.getElementById("tool-matches");
const index = JSON.parse(document.getElementById("tool-index").textContent);
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const entries = index.map(([name, href, detail]) => ({ name, href, text: normalize(name + " " + detail) }));

function search() {
  const term = normalize(input.value);
  matches.replaceChildren();
  matches.hidden = !term;
  if (!term) return;
  const terms = term.split(" ");
  const results = entries.filter(item => terms.every(t => item.text.includes(t)))
    .sort((a, b) => Number(normalize(b.name).includes(term)) - Number(normalize(a.name).includes(term)));
  const status = document.createElement("p");
  status.textContent = results.length ? results.length + (results.length === 1 ? " match" : " matches")
    : "No matches. Try a material or a shorter phrase.";
  matches.append(status);
  for (const item of results) {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.name;
    matches.append(a);
  }
}
input.addEventListener("input", search);
input.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    input.value = "";
    search();
  }
});
input.disabled = false;
search();
