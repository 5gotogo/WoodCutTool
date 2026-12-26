import { solve, defaults, csv, toDisplay, fromDisplay, formatters } from "./shared.js";
import { resultHtml } from "./result.js";

const form = document.getElementById("trade-form");
const { tools } = await import("./" + form.dataset.family + ".js");
const tool = tools.find(item => item.slug === form.dataset.tool);
const units = document.getElementById("trade-unit");
const output = document.getElementById("trade-output");
const summary = document.getElementById("trade-summary");
const error = document.getElementById("trade-error");
const download = document.getElementById("trade-download");
const status = document.getElementById("trade-status");
const fieldFor = field => form.elements.namedItem(field.id);
let unit = "mm", values = defaults(tool), result;

function paintFields() {
  units.value = unit;
  for (const field of tool.fields) {
    const input = fieldFor(field);
    let n = values[field.id];
    if (field.type === "length") {
      input.min = toDisplay(field.min, unit);
      input.max = toDisplay(field.max, unit);
      input.closest("label").querySelector("small").textContent = unit;
      n = Number(toDisplay(n, unit).toFixed(7));
    }
    input.value = Number.isFinite(n) ? n : "";
  }
}

// Preserve each unedited value across unit switches, including exact-fit boundaries.
function update(submitted = false) {
  for (const el of form.querySelectorAll("[aria-invalid]")) el.removeAttribute("aria-invalid");
  for (const field of tool.fields) {
    if (!field.active) continue;
    const input = fieldFor(field);
    input.disabled = !field.active(values);
    input.closest("label").hidden = input.disabled;
  }
  try {
    result = solve(tool, values, unit);
    output.innerHTML = resultHtml(result);
    status.textContent = result.metrics[0].join(" ");
    summary.hidden = false;
    error.hidden = true;
    download.disabled = false;
    if (submitted) {
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ behavior: "instant", block: "start" });
    }
  } catch (reason) {
    result = null;
    summary.hidden = download.disabled = true;
    output.replaceChildren();
    status.textContent = "";
    error.hidden = false;
    error.textContent = reason.message;
    const input = reason.field && form.elements.namedItem(reason.field);
    if (input) input.setAttribute("aria-invalid", "true");
    if (submitted) (input || error).focus();
  }
}

form.addEventListener("input", event => {
  const input = event.target;
  const field = tool.fields.find(item => item.id === input.name);
  if (!field) return;
  const value = input.value === "" ? NaN : Number(input.value);
  values[field.id] = field.type === "length" ? fromDisplay(value, unit) : value;
  update();
});
units.addEventListener("change", () => {
  unit = units.value;
  paintFields();
  update();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  update(true);
});
document.getElementById("trade-reset").addEventListener("click", () => {
  values = defaults(tool);
  paintFields();
  update();
});
download.addEventListener("click", () => {
  if (!result) return;
  const f = formatters(unit);
  const inputs = tool.fields.filter(field => !fieldFor(field).disabled).map(field => {
    const n = values[field.id];
    const label = field.type === "select" ? field.options.find(([id]) => id === n)[1]
      : field.type === "length" ? f.len(n) : field.type === "money" ? f.money(n) : field.type === "percent" ? n + "%" : n;
    return [field.label, label];
  });
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv(result, inputs)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = tool.slug + "-" + unit + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
});
paintFields();
update();
form.querySelector("fieldset").disabled = false;
units.disabled = false;
form.dataset.ready = "true";
performance.mark("wct-calculator-ready");
