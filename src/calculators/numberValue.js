const numberValue = (form, name, fallback = 0) => {
  const input = form.elements[name];
  const value = input ? Number(input.value) : fallback;
  return Number.isFinite(value) ? value : fallback;
};
