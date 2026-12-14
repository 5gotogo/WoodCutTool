function initLumberCalculator() {
  const form = document.getElementById("lumber-form");
  const result = document.getElementById("lumber-result");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const lengthFeet = numberValue(form, "lengthFeet", 8);
    const width = numberValue(form, "width", 6);
    const thickness = numberValue(form, "thickness", 1.5);
    const qty = Math.max(1, Math.floor(numberValue(form, "qty", 8)));
    const wastePercent = Math.max(0, numberValue(form, "wastePercent", 10));
    const price = Math.max(0, numberValue(form, "price", 0));
    const boardFeet = (thickness * width * lengthFeet * qty) / 12;
    const buyBoardFeet = boardFeet * (1 + wastePercent / 100);
    const linearFeet = lengthFeet * qty;
    const cost = buyBoardFeet * price;

    result.innerHTML = `
      <h2>Lumber estimate</h2>
      <div class="metric-grid">
        <div class="metric"><strong>${format(boardFeet)}</strong><span>Net board feet</span></div>
        <div class="metric"><strong>${format(buyBoardFeet)}</strong><span>Buy with waste</span></div>
        <div class="metric"><strong>${format(linearFeet)} ft</strong><span>Linear feet</span></div>
        <div class="metric"><strong>$${format(cost, 2)}</strong><span>Estimated cost</span></div>
      </div>
      ${appCta()}
    `;
    translateElement(result, getActiveLang());
  });
}
