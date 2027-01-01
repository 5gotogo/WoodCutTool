function initWoodWeightCalculator() {
  const form = document.getElementById("wood-weight-form");
  const result = document.getElementById("wood-weight-result");
  if (!form || !result) return;

  const length = form.elements.namedItem("length");
  const { width, thickness, density, areaWeight, basis, preset, units, qty } = form.elements;
  const kgPerLb = 0.45359237;
  const factors = new Map([
    [length, 25.4], [width, 25.4], [thickness, 25.4],
    [density, kgPerLb / 0.3048 ** 3], [areaWeight, kgPerLb / 0.3048 ** 2]
  ]);
  // Keep values in inches and pounds across round trips. The displayed
  // decimal conversion should not become the source for the next switch.
  const originals = new Map();
  let metric = units.value === "mm";
  function parse(input) {
    const text = input.value.trim();
    if (input.type === "number") return input.valueAsNumber;
    if (/^(?:\d+\.?\d*|\.\d+)$/.test(text)) return Number(text);
    const match = text.match(/^(?:(\d+)(?:\s+|-))?(\d+)\s*\/\s*(\d+)$/);
    if (!match || !Number(match[3]) || (match[1] && Number(match[2]) >= Number(match[3]))) return NaN;
    return Number(match[1] || 0) + Number(match[2]) / Number(match[3]);
  }
  function value(input) {
    const original = originals.get(input);
    if (original && original.display === input.value) return original.base;
    return parse(input) / (metric ? factors.get(input) : 1);
  }
  function show(input, base, asMetric) {
    const converted = base * (asMetric ? factors.get(input) : 1);
    input.value = format(converted, 8);
    originals.set(input, { base, display: input.value });
  }
  function syncFields() {
    for (const input of [thickness, density, areaWeight]) {
      const hide = (basis.value === "area") !== (input === areaWeight);
      input.disabled = input.closest("label").hidden = hide;
    }
    for (const el of form.querySelectorAll("[data-dimension]")) {
      el.textContent = el.dataset.dimension + (metric ? " (mm)" : " (in)");
    }
    form.querySelector("#density-unit").textContent = metric ? "Density (kg/m³)" : "Density (lb/ft³)";
    form.querySelector("#area-unit").textContent = metric ? "Weight (kg/m²)" : "Weight (lb/ft²)";
  }
  function invalid(input, message) {
    result.textContent = message;
    input.focus();
    input.setCustomValidity(message);
    input.reportValidity();
    input.setCustomValidity("");
  }
  function calculate() {
    const byArea = basis.value === "area";
    const needed = byArea ? [length, width, areaWeight] : [length, width, thickness, density];
    for (const input of needed) {
      const n = value(input);
      if (!Number.isFinite(n) || n <= 0) {
        invalid(input, input.type === "number" ? "Enter a positive weight value." : "Use a positive dimension such as 0.75, 15/32 or 1 1/8.");
        return;
      }
    }
    const count = qty.valueAsNumber;
    if (!Number.isSafeInteger(count) || count < 1) return invalid(qty, "Enter a whole number of pieces.");
    const area = value(length) * value(width) / 144;
    const amount = byArea ? area : area * value(thickness) / 12;
    const each = amount * value(byArea ? areaWeight : density);
    const total = count * each;
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(amount * count)) {
      result.textContent = "Check the dimensions and material value. This weight is out of range.";
      return;
    }
    const weight = n => n < 0.001 ? "&lt;0.001" : format(n, n < 1 ? 3 : 1);
    const quantity = amount * count * (metric ? 0.3048 ** (byArea ? 2 : 3) : 1);
    const unit = (metric ? "m" : "ft") + (byArea ? "²" : "³");
    const material = preset.value ? escapeHtml(preset.selectedOptions[0].textContent) + " · " : "";
    result.innerHTML = `
      <h2>Wood weight estimate</h2>
      <p>${material}${count} piece${count === 1 ? "" : "s"} · ${byArea ? "total area" : "total volume"} ${format(quantity, 5)} ${unit}</p>
      <div class="metric-grid">
        <div class="metric"><strong>${weight(total)} lb</strong><span>Total weight</span></div>
        <div class="metric"><strong>${weight(total * kgPerLb)} kg</strong><span>Total weight</span></div>
        <div class="metric"><strong>${weight(each)} lb</strong><span>Per piece</span></div>
        <div class="metric"><strong>${weight(each * kgPerLb)} kg</strong><span>Per piece</span></div>
      </div>
      <p class="notice">${preset.value ? "Approximate plywood weight from APA Table 13. " : ""}Check the specific product and moisture condition with your supplier. Packaging and hardware are extra.</p>
    `;
    translateElement(result, getActiveLang());
  }

  function choosePanel() {
    if (!preset.value) return;
    basis.value = "area";
    show(areaWeight, Number(preset.value), metric);
    syncFields();
    if (form.checkValidity()) calculate();
  }
  form.addEventListener("input", ({ target }) => {
    originals.delete(target);
    if (target === basis || target === areaWeight) preset.value = "";
    result.textContent = "Calculate again to update the weight.";
  });
  units.addEventListener("change", () => {
    const next = units.value === "mm";
    for (const input of factors.keys()) {
      if (input.value && !Number.isFinite(value(input))) {
        if (input.disabled) { input.value = ""; continue; }
        units.value = metric ? "mm" : "in";
        invalid(input, "Correct this value before changing units.");
        return;
      }
    }
    for (const input of factors.keys()) {
      if (input.value) show(input, value(input), next);
    }
    metric = next;
    syncFields();
    if (form.checkValidity()) calculate();
  });
  basis.addEventListener("change", syncFields);
  preset.addEventListener("change", choosePanel);
  form.addEventListener("submit", event => {
    event.preventDefault();
    calculate();
  });
  // Only accept a known option. Fragment links never contain user inputs.
  function openExample() {
    const option = [...preset.options].find(item => item.id && "#" + item.id === location.hash);
    if (!option) return;
    form.reset();
    originals.clear();
    metric = false;
    preset.value = option.value;
    choosePanel();
  }
  syncFields();
  window.addEventListener("hashchange", openExample);
  openExample();
}
