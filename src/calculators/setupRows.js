function setupRows(containerId, addButtonId, template) {
  const container = document.getElementById(containerId);
  const addButton = document.getElementById(addButtonId);
  if (!container || !addButton) return;

  const refreshRemoveButtons = () => {
    container.querySelectorAll(".remove-row").forEach((button) => {
      button.disabled = container.children.length <= 1;
    });
  };

  addButton.addEventListener("click", () => {
    container.insertAdjacentHTML("beforeend", template());
    refreshRemoveButtons();
  });

  container.addEventListener("click", (event) => {
    if (!event.target.matches(".remove-row")) return;
    const row = event.target.closest(".piece-row");
    if (row && container.children.length > 1) row.remove();
    refreshRemoveButtons();
  });

  refreshRemoveButtons();
}
