function initQuiltFit() {
  const form = document.getElementById("quiltfit-form");
  const result = document.getElementById("quiltfit-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const quiltWidth = numberValue(form, "quiltWidth", 60);
    const quiltLength = numberValue(form, "quiltLength", 72);
    const blockSize = numberValue(form, "blockSize", 10);
    const seamAllowance = numberValue(form, "seamAllowance", 0.25);
    const borderWidth = numberValue(form, "borderWidth", 2);
    const backingOverage = numberValue(form, "backingOverage", 4);
    const fabricWidth = numberValue(form, "fabricWidth", 42);

    const centerWidth = Math.max(1, quiltWidth - borderWidth * 2);
    const centerLength = Math.max(1, quiltLength - borderWidth * 2);
    const columns = Math.max(1, Math.ceil(centerWidth / blockSize));
    const rows = Math.max(1, Math.ceil(centerLength / blockSize));
    const blocks = columns * rows;
    const actualTopWidth = columns * blockSize + borderWidth * 2;
    const actualTopLength = rows * blockSize + borderWidth * 2;
    const cutBlockSize = blockSize + seamAllowance * 2;
    const backingWidth = actualTopWidth + backingOverage * 2;
    const backingLength = actualTopLength + backingOverage * 2;
    const backingPanels = Math.max(1, Math.ceil(backingWidth / fabricWidth));
    const backingYards = (backingLength * backingPanels) / 36;
    const bindingLength = (actualTopWidth + actualTopLength) * 2 + 12;
    const bindingStrips = Math.max(1, Math.ceil(bindingLength / fabricWidth));

    const gridCells = Array.from({ length: Math.min(blocks, 80) }, (_, index) => {
      const row = Math.floor(index / columns) + 1;
      const col = (index % columns) + 1;
      return `<span title="Block row ${row}, column ${col}">${index + 1}</span>`;
    }).join("");

    result.innerHTML = `
      <h2>Quilt fit result</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${columns} x ${rows}</strong><span>Block layout</span></div>
        <div class="metric"><strong>${blocks}</strong><span>Total blocks</span></div>
        <div class="metric"><strong>${format(actualTopWidth)} x ${format(actualTopLength)} in</strong><span>Finished top</span></div>
        <div class="metric"><strong>${format(cutBlockSize)} in</strong><span>Cut block size</span></div>
      </div>
      <div class="quilt-preview" style="--quilt-cols:${Math.min(columns, 10)}" aria-label="Quilt block layout preview">
        ${gridCells}
      </div>
      <ul class="plan-list">
        <li><strong>${t("Backing size")}</strong>: ${format(backingWidth)} x ${format(backingLength)} ${t("in with")} ${format(backingOverage)} ${t("in overage on each side.")}</li>
        <li><strong>${t("Backing fabric")}</strong>: ${t("about")} ${format(backingYards, 2)} ${t("yards using")} ${backingPanels} ${t(backingPanels === 1 ? "panel" : "panels")} ${t("of")} ${format(fabricWidth)} ${t("in fabric.")}</li>
        <li><strong>${t("Batting size")}</strong>: ${format(backingWidth)} x ${format(backingLength)} ${t("in.")}</li>
        <li><strong>${t("Binding")}</strong>: ${t("about")} ${format(bindingLength)} ${t("in.")} ${bindingStrips} ${t("binding strips across width of fabric.")}</li>
      </ul>
      ${quiltFitCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
