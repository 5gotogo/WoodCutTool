// No remote search, URL parameters or saved query history.
export function normalizeReadingTerm(text) {
  return text.normalize("NFKD").toLowerCase()
    .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function init(index) {
  const template = index.querySelector("[data-reading-controls]");
  const controls = template.content.querySelector(".ri-search").cloneNode(true);
  const input = controls.querySelector("input");
  const clear = controls.querySelector("button");
  const status = controls.querySelector('[role="status"]');
  const groups = [...index.querySelectorAll("details")].map(section => {
    const title = section.querySelector("summary span").textContent;
    const entries = [...section.querySelectorAll("a")].map(link => ({
      link, text: normalizeReadingTerm(title + " " + link.textContent),
    }));
    return { section, count: section.querySelector("summary small"), entries };
  });

  let filtering = false;
  function filter() {
    const words = normalizeReadingTerm(input.value).split(" ").filter(Boolean);
    const active = words.length > 0;
    let total = 0;
    for (const group of groups) {
      if (!filtering && active) group.wasOpen = group.section.open;
      let count = 0;
      for (const { link, text } of group.entries) {
        const match = words.every(word => text.includes(word));
        link.hidden = !match;
        if (match) count++;
      }
      total += count;
      group.count.textContent = count;
      group.section.hidden = !count;
      if (active) group.section.open = count > 0;
      else if (filtering) group.section.open = group.wasOpen;
    }
    filtering = active;
    clear.disabled = input.value === "";
    status.textContent = !active ? `${total.toLocaleString("en")} entries in ${groups.length} groups. Open a group to browse.`
      : total ? `${total} ${total === 1 ? "match" : "matches"}`
        : "No matches. Try a shorter term or clear the search.";
  }

  function reset() {
    input.value = "";
    filter();
    input.focus();
  }
  input.addEventListener("input", filter);
  input.addEventListener("keydown", event => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      reset();
    }
  });
  clear.addEventListener("click", reset);
  template.before(controls);
  filter();
  function showTopic() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !index.contains(target) || !target.matches("details[id^='topic-']")) return;
    if (input.value) {
      input.value = "";
      filter();
    }
    target.open = true;
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }
  window.addEventListener("hashchange", showTopic);
  showTopic();
}

if (typeof document !== "undefined") {
  const root = document.querySelector("[data-reading-index]");
  if (root) init(root);
}
