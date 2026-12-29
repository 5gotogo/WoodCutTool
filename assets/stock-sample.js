// Every dimension in a calculation uses the same unit. Weight is proportional
// to volume only when the sample represents the batch at the same moisture.
export function sampleEstimate({ sample, mass, part, quantity, metric }) {
  if (![sample, part].every(row => Array.isArray(row) && row.length === 3 &&
    row.every(v => Number.isFinite(v) && v > 0)) ||
    !Number.isFinite(mass) || mass <= 0 || !Number.isSafeInteger(quantity) || quantity < 1) return null;
  const volume = ([l, w, t]) => l * w * t;
  const sampleVolume = volume(sample);
  const partVolume = volume(part) * quantity;
  const result = mass * partVolume / sampleVolume;
  const kgM3 = mass * (metric ? 1e6 : 1728 * 16.01846337) / sampleVolume;
  const lbFt3 = kgM3 / 16.01846337;
  if (![sampleVolume, partVolume, result, kgM3, lbFt3].every(x => Number.isFinite(x) && x > 0)) return null;
  return { sampleVolume, partVolume, result, kgM3, lbFt3 };
}

function setup(container) {
  const units = container.querySelector("select");
  const inputs = [...container.querySelectorAll("input")];
  const output = container.querySelector("output");
  const format = value => value.toLocaleString("en-US", { maximumSignificantDigits: 5 });
  const drafts = new Map();
  let mode = units.value;
  function update() {
    const metric = mode === "metric";
    const values = inputs.map(field => field.valueAsNumber);
    const estimate = sampleEstimate({
      sample: values.slice(0, 3), mass: values[3], part: values.slice(4, 7), quantity: values[7], metric,
    });
    if (inputs.some(field => field.validity.badInput || field.validity.stepMismatch ||
        (field.value && field.valueAsNumber <= 0))) {
      output.textContent = "Use positive measurements and a whole number of parts.";
    } else if (!estimate) {
      output.textContent = "Enter the sample dimensions, sample weight and part size to see the estimate.";
    } else {
      const { result, kgM3, lbFt3, sampleVolume, partVolume } = estimate;
      const massUnit = metric ? "g" : "lb";
      const volumeUnit = metric ? "mm³" : "in³";
      output.textContent = `Sample density ≈ ${format(lbFt3)} lb/ft³ (${format(kgM3)} kg/m³). ${values[7]} ${values[7] === 1 ? "part" : "parts"} ≈ ${format(result)} ${massUnit}. ${format(values[3])} ${massUnit} × ${format(partVolume)} ${volumeUnit} ÷ ${format(sampleVolume)} ${volumeUnit}.`;
    }
  }

  function showMode() {
    const metric = mode === "metric";
    for (const label of container.querySelectorAll("[data-length]")) label.textContent = metric ? "mm" : "in";
    container.querySelector("[data-mass]").textContent = metric ? "g" : "lb";
    update();
  }
  units.addEventListener("change", () => {
    // Never silently reinterpret an inch draft as millimetres.
    drafts.set(mode, inputs.map(field => field.value));
    mode = units.value;
    const saved = drafts.get(mode);
    inputs.forEach((field, i) => { field.value = saved?.[i] ?? field.defaultValue; });
    showMode();
  });
  for (const field of inputs) field.addEventListener("input", update);
  showMode();
  container.hidden = false;
}

if (typeof document !== "undefined") {
  const container = document.querySelector("[data-stock-sample]");
  if (container) setup(container);
}
