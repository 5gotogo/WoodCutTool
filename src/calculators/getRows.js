function getRows(container) {
  return [...container.querySelectorAll(".piece-row")].map((row) => {
    const data = {};
    row.querySelectorAll("input").forEach((input) => {
      data[input.name] = input.name === "label" ? input.value.trim() : Number(input.value);
    });
    return data;
  });
}
