// Render the complete directory in HTML. Filtering is optional and runs on the page.
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function readingIndex({ label, placeholder, groups }) {
  const seen = new Set();
  const ids = new Set();
  const sections = groups.map(({ title, items, id }) => {
    if (id && (!/^topic-[a-z0-9-]+$/.test(id) || ids.has(id))) throw new Error("Invalid topic id: " + id);
    if (id) ids.add(id);
    if (!items.length) throw new Error(`Empty reading group: ${title}`);
    const links = items.map(([href, name]) => {
      if (!/^\/(?:[a-z0-9-]+\/)+$/.test(href) || !name?.trim() || seen.has(href)) {
        throw new Error(`Invalid or duplicate entry in ${title}: ${href}`);
      }
      seen.add(href);
      return `<a href="${href}">${escape(name)}</a>`;
    }).join("");
    return `<details${id ? ` id="${id}"` : ""}><summary><span>${escape(title)}</span><small>${items.length}</small></summary><div>${links}</div></details>`;
  }).join("\n");
  return `<div class="reading-index" data-reading-index>
    <template data-reading-controls><div class="ri-search">
      <label for="reading-search">${escape(label)} <span>${escape(placeholder)}</span></label>
      <div><input id="reading-search" aria-controls="reading-groups" type="search" autocomplete="off"><button disabled type="button">Clear</button></div>
      <p role="status" aria-atomic="true"></p>
    </div></template>
    <div id="reading-groups">${sections}</div>
  </div>`;
}
