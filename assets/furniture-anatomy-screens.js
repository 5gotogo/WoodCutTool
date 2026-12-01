import { describeFootprint, projectPlan, screenFootprint } from "./furniture-anatomy-screen-core.js";

for (const workbench of document.querySelectorAll("[data-fa-workbench]")) {
  const input = workbench.querySelector("[data-fa-angle]");
  if (!input) continue;
  const angleOutput = workbench.querySelector("[data-fa-angle-value]");
  const fixedHint = workbench.querySelector("[data-fa-fixed-hint]");

  function updatePlans() {
    const angle = Number(input.value);
    let hasFoldingScreen = false;
    for (const figure of workbench.querySelectorAll("[data-fa-screen-plan]")) {
      const model = {
        width: Number(figure.dataset.width),
        panels: Number(figure.dataset.panels),
        baseDepth: Number(figure.dataset.baseDepth),
        style: figure.dataset.style,
      };
      const footprint = screenFootprint(model, angle);
      figure.querySelector("[data-fa-plan-line]").setAttribute("points", projectPlan(footprint.points));
      figure.querySelector("[data-fa-plan-caption]").textContent = describeFootprint(model, footprint);
      hasFoldingScreen ||= model.panels > 1;
    }
    input.disabled = !hasFoldingScreen;
    fixedHint.hidden = hasFoldingScreen;
    angleOutput.textContent = `${angle}°`;
    input.setAttribute("aria-valuetext", `${angle} degree${angle === 1 ? "" : "s"} from straight`);
  }

  input.addEventListener("input", updatePlans);
  workbench.addEventListener("change", (event) => {
    if (event.target.matches("[data-fa-picker]")) updatePlans();
  });
  updatePlans();
}
