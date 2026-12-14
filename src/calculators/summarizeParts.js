function summarizeParts(parts) {
  const expanded = [];
  parts.forEach((part, index) => {
    const quantity = Math.max(0, Math.floor(part.qty || 0));
    for (let i = 0; i < quantity; i += 1) {
      expanded.push({
        ...part,
        id: `${part.label || `Piece ${index + 1}`} ${i + 1}`,
        label: part.label || `Piece ${index + 1}`,
        length: Number(part.length),
        width: Number(part.width || 0),
        qty: 1
      });
    }
  });
  return expanded.filter((part) => part.length > 0);
}
