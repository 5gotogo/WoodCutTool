function initCostEstimator() {
  const form = document.getElementById("cost-estimator-form");
  const result = document.getElementById("cost-estimator-result");
  if (!form || !result) return;

  const sizeLabel = document.getElementById("cost-size-label");
  const materialLabel = document.getElementById("cost-material-label");
  const laborLabel = document.getElementById("cost-labor-label");
  const presetButtons = [...document.querySelectorAll("[data-cost-preset]")];

  const setField = (name, value) => {
    if (form.elements[name]) form.elements[name].value = value;
  };

  const applyPreset = (type) => {
    const preset = costEstimatorPresets[type] || costEstimatorPresets.cabinet;
    setField("projectType", type);
    setField("projectSize", preset.size);
    setField("materialRate", preset.materialRate);
    setField("laborRate", preset.laborRate);
    setField("fixedCost", preset.fixedCost);
    setField("wastePercent", preset.wastePercent);
    setField("contingencyPercent", preset.contingencyPercent);
    setField("taxPercent", preset.taxPercent);
    setField("rangePercent", preset.rangePercent);
    updateLabels(type);
  };

  const updateLabels = (type) => {
    const preset = costEstimatorPresets[type] || costEstimatorPresets.cabinet;
    if (sizeLabel) sizeLabel.textContent = `Project size (${preset.unit})`;
    if (materialLabel) materialLabel.textContent = `Material ($/${preset.unit})`;
    if (laborLabel) laborLabel.textContent = `Labor ($/${preset.unit})`;
    presetButtons.forEach((button) => {
      const active = button.dataset.costPreset === type;
      button.classList.toggle("active", active);
      if (active) {
        button.setAttribute("aria-pressed", "true");
      } else {
        button.setAttribute("aria-pressed", "false");
      }
    });
  };

  const calculate = () => {
    const type = form.elements.projectType?.value || "cabinet";
    const preset = costEstimatorPresets[type] || costEstimatorPresets.cabinet;
    const projectSize = Math.max(0, numberValue(form, "projectSize", preset.size));
    const materialRate = Math.max(0, numberValue(form, "materialRate", preset.materialRate));
    const laborRate = Math.max(0, numberValue(form, "laborRate", preset.laborRate));
    const fixedCost = Math.max(0, numberValue(form, "fixedCost", preset.fixedCost));
    const wastePercent = Math.max(0, numberValue(form, "wastePercent", preset.wastePercent));
    const contingencyPercent = Math.max(0, numberValue(form, "contingencyPercent", preset.contingencyPercent));
    const taxPercent = Math.max(0, numberValue(form, "taxPercent", preset.taxPercent));
    const rangePercent = Math.max(0, numberValue(form, "rangePercent", preset.rangePercent));

    const baseMaterial = projectSize * materialRate;
    const waste = baseMaterial * wastePercent / 100;
    const materialTotal = baseMaterial + waste;
    const labor = projectSize * laborRate;
    const taxable = materialTotal + fixedCost;
    const tax = taxable * taxPercent / 100;
    const contingencyBase = materialTotal + labor + fixedCost;
    const contingency = contingencyBase * contingencyPercent / 100;
    const total = contingencyBase + tax + contingency;
    const low = Math.max(0, total * (1 - rangePercent / 100));
    const high = total * (1 + rangePercent / 100);
    const unitTotal = projectSize > 0 ? total / projectSize : 0;

    result.innerHTML = `
      <div class="cost-result-header">
        <p class="eyebrow">Estimate result</p>
        <h2>${escapeHtml(preset.title)}</h2>
      </div>
      <div class="cost-summary-grid">
        <div class="cost-summary-card primary"><span>Total estimate</span><strong>$${format(total, 2)}</strong></div>
        <div class="cost-summary-card"><span>Planning range</span><strong>$${format(low, 2)} - $${format(high, 2)}</strong></div>
        <div class="cost-summary-card"><span>Material with waste</span><strong>$${format(materialTotal, 2)}</strong></div>
        <div class="cost-summary-card"><span>Labor estimate</span><strong>$${format(labor, 2)}</strong></div>
      </div>
      <dl class="cost-breakdown">
        <div><dt>${t("Unit cost")}</dt><dd>$${format(unitTotal, 2)} ${t("per")} ${escapeHtml(preset.unit)} ${t("for")} ${format(projectSize)} ${escapeHtml(preset.unit)}</dd></div>
        <div><dt>${t("Waste allowance")}</dt><dd>$${format(waste, 2)} ${t("on")} $${format(baseMaterial, 2)} ${t("base material")}</dd></div>
        <div><dt>${t("Fixed costs")}</dt><dd>$${format(fixedCost, 2)} ${t("delivery, setup, permits, small supplies, or minimum charges")}</dd></div>
        <div><dt>${t("Tax and contingency")}</dt><dd>$${format(tax, 2)} ${t("tax plus")} $${format(contingency, 2)} ${t("contingency")}</dd></div>
      </dl>
      <p class="cost-note">${escapeHtml(preset.note)}</p>
    `;
    translateElement(result, getActiveLang());
  };

  form.elements.projectType?.addEventListener("change", () => {
    applyPreset(form.elements.projectType.value);
    calculate();
  });

  presetButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      applyPreset(button.dataset.costPreset);
      calculate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateLabels(form.elements.projectType?.value || "cabinet");
    calculate();
  });

  updateLabels(form.elements.projectType?.value || "cabinet");
}
