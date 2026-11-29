import { calculateLayout, dimensions, formatLength, isDraft, layoutCsv, maxLeaves, sampleProject, storageKey } from "./veneer-layout-core.js";

const planner = document.querySelector("#planner");
const inputs = planner.querySelector("[data-veneer-settings]");
const leafEditor = planner.querySelector("[data-veneer-leaves]");
const review = planner.querySelector("[data-veneer-review]");
const verdict = planner.querySelector("[data-veneer-verdict]");
const seam = inputs.querySelector("[name=seam]");
const add = planner.querySelector("[data-action=add]");
const csv = planner.querySelector("[data-action=export]");
const print = planner.querySelector("[data-action=print]");
const saveStatus = planner.querySelector("[data-veneer-storage]");

let project = sampleProject();
let layout;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (isDraft(saved)) project = saved;
} catch {
  saveStatus.textContent = "A saved draft could not be read. You can still export this layout.";
}

const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const unitScale = () => project.unit === "in" ? 25.4 : 1;
const inUnit = (value) => value === null ? "" : formatLength(value, project.unit);
const measurement = (input) => {
  const value = input.valueAsNumber * unitScale();
  return Number.isFinite(value) ? value : null;
};
const display = (value) => `${inUnit(value)} ${project.unit}`;

function saveDraft() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(project));
    saveStatus.textContent = "Draft saved in this browser.";
  } catch {
    saveStatus.textContent = "Browser storage is unavailable. Export a copy before leaving.";
  }
}

function updateSeams() {
  seam.replaceChildren(new Option("Center the full layup", "0"));
  project.leaves.slice(0, -1).forEach((leaf, index) => {
    const left = leaf.label.trim() || `Leaf ${index + 1}`;
    const right = project.leaves[index + 1].label.trim() || `Leaf ${index + 2}`;
    seam.add(new Option(`Seam ${index + 1} (${left} / ${right})`, String(index + 1)));
  });
  seam.value = project.seam;
}

function renderEditors() {
  inputs.elements.unit.value = project.unit;
  inputs.elements.match.value = project.match;
  for (const field of dimensions) inputs.elements.namedItem(field).value = inUnit(project[field]);

  leafEditor.innerHTML = project.leaves.map((leaf, index) => `<fieldset data-leaf="${index}">
    <legend>Leaf ${index + 1}</legend>
    <div class="vl-leaf-fields">
      <label>Label<input name="label" value="${escape(leaf.label)}" maxlength="48" autocomplete="off"></label>
      <label>Usable width<input type="number" name="width" min="0" step="any" inputmode="decimal" value="${inUnit(leaf.width)}"></label>
      <label>Usable length<input type="number" name="length" min="0" step="any" inputmode="decimal" value="${inUnit(leaf.length)}"></label>
    </div>
    <div class="vl-actions">
      <button type="button" data-action="earlier" aria-label="Move leaf ${index + 1} earlier"${index ? "" : " disabled"}>Earlier</button>
      <button type="button" data-action="later" aria-label="Move leaf ${index + 1} later"${index < project.leaves.length - 1 ? "" : " disabled"}>Later</button>
      <button type="button" data-action="remove" aria-label="Remove leaf ${index + 1}">Remove</button>
    </div>
  </fieldset>`).join("");
  updateSeams();
  add.disabled = project.leaves.length === maxLeaves;
}

function renderDiagram() {
  const start = Math.min(0, layout.left);
  const span = Math.max(layout.totalWidth, layout.right) - start;
  const offset = (value) => ((value - start) / span) * 100;
  const width = (value) => (value / span) * 100;
  return `<div class="vl-diagram" aria-hidden="true">
    ${layout.leaves.map((leaf, index) => `<span class="vl-strip${leaf.face === "Flip" ? " vl-flipped" : ""}"
      style="left:${offset(leaf.start)}%;width:${width(leaf.width)}%">${width(leaf.width) >= 7 ? index + 1 : ""}</span>`).join("")}
    <span class="vl-finished" style="left:${offset(layout.left)}%;width:${width(project.width)}%"></span>
  </div>`;
}

function renderReview() {
  layout = calculateLayout(project);
  csv.disabled = Boolean(layout.error);
  print.disabled = Boolean(layout.error);
  if (layout.error) {
    verdict.dataset.state = "check";
    verdict.textContent = layout.error;
    review.replaceChildren();
    return;
  }
  verdict.dataset.state = layout.fits ? "covered" : "check";
  verdict.textContent = layout.fits ? "All four edges meet the planned trim." : "One or more edges fall short of the planned trim.";
  review.innerHTML = `<p class="vl-tally">Finished panel <strong>${inUnit(project.width)} × ${display(project.length)}</strong> · Measured layup <strong>${inUnit(layout.totalWidth)} × ${display(layout.commonLength)}</strong></p>
    <figure class="vl-figure">
      ${renderDiagram()}
      <figcaption>Dashed outline shows the finished width. Bands follow the leaf order below. End lengths are listed separately.</figcaption>
    </figure>
    <dl class="vl-margins">${layout.margins.map(({ edge, available, surplus, required }) => `<div>
      <dt>${edge}</dt><dd><strong>${display(available)}</strong>
        <span>${surplus < 0 ? `Short by ${display(-surplus)}` : `${display(required)} required`}</span></dd>
    </div>`).join("")}</dl>
    <h3>Face schedule</h3>
    <p class="vl-tally">${project.match === "book" ? "Book match" : "Slip match"} · ${project.seam ? `Centered on seam ${project.seam}` : "Centered on layup"}</p>
    <ol class="vl-schedule">${layout.leaves.map((leaf) => `<li>
      <strong>${escape(leaf.label)}</strong><span>${leaf.face}</span>
      <span>Measured ${inUnit(leaf.width)} × ${display(leaf.length)} · ${display(leaf.visibleWidth)} visible</span>
      <span>${leaf.seam === null ? "Final leaf" : `Next seam ${display(leaf.seam)} from finished left`}</span>
    </li>`).join("")}</ol>`;
}

function update() {
  renderReview();
  saveDraft();
}

inputs.addEventListener("submit", (event) => event.preventDefault());
inputs.addEventListener("input", ({ target }) => {
  if (dimensions.includes(target.name)) project[target.name] = measurement(target);
  else return;
  update();
});
inputs.addEventListener("change", ({ target }) => {
  if (target.name === "unit") {
    project.unit = target.value;
    renderEditors();
  } else if (target.name === "match") {
    project.match = target.value;
  } else if (target.name === "seam") {
    project.seam = Number(target.value);
  } else {
    return;
  }
  update();
});
leafEditor.addEventListener("input", ({ target }) => {
  const row = target.closest("[data-leaf]");
  if (!row || !["label", "width", "length"].includes(target.name)) return;
  const leaf = project.leaves[Number(row.dataset.leaf)];
  leaf[target.name] = target.name === "label" ? target.value : measurement(target);
  if (target.name === "label") updateSeams();
  update();
});

planner.addEventListener("click", ({ target }) => {
  const button = target.closest("button[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "print") {
    window.print();
    return;
  }
  if (action === "export") {
    const url = URL.createObjectURL(new Blob([layoutCsv(project, layout)], { type: "text/csv;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: "veneer-layout.csv" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }

  let focusRow;
  if (action === "sample") {
    project = sampleProject();
  } else if (action === "add") {
    project.leaves.push({ label: "", width: null, length: null });
    focusRow = project.leaves.length - 1;
  } else {
    const index = Number(button.closest("[data-leaf]").dataset.leaf);
    if (action === "remove") {
      project.leaves.splice(index, 1);
      // The centering position is relative to the displayed order.
      project.seam = Math.min(project.seam, Math.max(0, project.leaves.length - 1));
      focusRow = Math.min(index, project.leaves.length - 1);
    } else {
      focusRow = index + (action === "earlier" ? -1 : 1);
      [project.leaves[focusRow], project.leaves[index]] = [project.leaves[index], project.leaves[focusRow]];
    }
  }
  renderEditors();
  update();
  if (focusRow !== undefined) {
    const row = leafEditor.querySelector(`[data-leaf="${focusRow}"]`);
    (row?.querySelector(`[data-action="${action}"]:enabled`) ?? row?.querySelector("input") ?? add).focus();
  }
});

renderEditors();
renderReview();
planner.querySelector("[data-veneer-app]").hidden = false;
