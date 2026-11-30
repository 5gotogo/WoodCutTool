const controls = document.querySelector("[data-bending-controls]");
const span = controls.querySelector("[data-span]");
const thickness = controls.querySelector("[data-thickness]");
const load = controls.querySelector("#mechanics-load");
const spanLabel = controls.querySelector("[data-span-label]");
const thicknessLabel = controls.querySelector("[data-thickness-label]");
const output = document.querySelector("[data-bending-ratio]");
const referenceBar = document.querySelector("[data-reference-bar]");
const comparisonBar = document.querySelector("[data-comparison-bar]");

function updateComparison() {
  const length = span.valueAsNumber;
  const height = thickness.valueAsNumber;
  // With fixed depth and material, I scales with h³. Holding total force
  // constant replaces the line load w with W/L, reducing the span exponent.
  const exponent = load.value === "4" ? 4 : 3;
  const ratio = (length / 800) ** exponent * (18 / height) ** 3;
  const scale = Math.max(1, ratio);

  spanLabel.textContent = length + " mm";
  thicknessLabel.textContent = height + " mm";
  span.setAttribute("aria-valuetext", length + " millimetres");
  thickness.setAttribute("aria-valuetext", height + " millimetres");
  output.textContent = ratio.toFixed(2) + "×";
  referenceBar.style.width = 100 / scale + "%";
  comparisonBar.style.width = (100 * ratio) / scale + "%";
}

controls.addEventListener("input", updateComparison);
updateComparison();
controls.hidden = false;
