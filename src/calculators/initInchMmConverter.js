function initInchMmConverter() {
  const form = document.getElementById("inch-mm-form");
  const result = document.getElementById("inch-mm-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inches = numberValue(form, "inches", 1);
    const millimeters = numberValue(form, "millimeters", 25.4);
    const source = form.elements.source?.value || "inches";
    const convertedInches = source === "mm" ? millimeters / 25.4 : inches;
    const convertedMillimeters = source === "mm" ? millimeters : inches * 25.4;
    const feet = convertedInches / 12;

    result.innerHTML = `
      <h2>Conversion result</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(convertedInches, 4)} in</strong><span>Inches</span></div>
        <div class="metric"><strong>${format(convertedMillimeters, 2)} mm</strong><span>Millimeters</span></div>
        <div class="metric"><strong>${format(feet, 4)} ft</strong><span>Feet</span></div>
        <div class="metric"><strong>${format(convertedInches * 64, 1)}/64</strong><span>64ths</span></div>
      </div>
    `;
    translateElement(result, getActiveLang());
  });
}
