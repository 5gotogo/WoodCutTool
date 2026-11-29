const centimetersPerInch = 2.54;

export const targetKeys = ["width", "length", "widthAllowance", "lengthAllowance"];
export const defaultTarget = Object.freeze({ width: 30, length: 60, widthAllowance: 1, lengthAllowance: 2 });

export function sampleBoards() {
  const widths = [6, 6.25, 6, 6.5, 6.5];
  const lengths = [64, 63, 62.5, 64, 63.5];
  return widths.map((width, i) => ({ label: `Board ${i + 1}`, width, length: lengths[i] }));
}

export function fromInches(value, unit) {
  return unit === "cm" ? value * centimetersPerInch : value;
}

export function toInches(value, unit) {
  return unit === "cm" ? value / centimetersPerInch : value;
}

const isPositive = (value) => Number.isFinite(value) && value > 0;
const isAllowance = (value) => Number.isFinite(value) && value >= 0;

export function boardError(board) {
  if (typeof board.label !== "string" || !board.label.trim() || board.label.length > 80) {
    return "Enter a board label from 1 to 80 characters.";
  }
  if (!isPositive(board.width)) return "Enter a ready-to-glue width greater than zero.";
  if (!isPositive(board.length)) return "Enter a usable length greater than zero.";
  return "";
}

function difference(stock, target) {
  const margin = stock - target;
  // Avoid a false shortfall when unit conversion changes the last floating-point digit.
  return Math.abs(margin) <= 8 * Number.EPSILON * Math.max(stock, target) ? 0 : margin;
}

export function planTabletop(target, boards) {
  const { width, length, widthAllowance, lengthAllowance } = target;
  if (!isPositive(width) || !isPositive(length)) {
    return { error: "Enter a finished width and length greater than zero." };
  }
  if (!isAllowance(widthAllowance) || !isAllowance(lengthAllowance)) {
    return { error: "Enter a nonnegative total trim allowance for each dimension. Enter zero where you need no reserve." };
  }

  const blank = { width: width + widthAllowance, length: length + lengthAllowance };
  if (!Number.isFinite(blank.width) || !Number.isFinite(blank.length)) {
    return { error: "The blank dimensions exceed the supported numeric range." };
  }
  if (!boards.length) return { blank };

  const invalid = boards.find((board) => boardError(board));
  if (invalid) return { error: boardError(invalid) };

  const stock = boards.reduce((result, board) => ({
    width: result.width + board.width,
    length: Math.min(result.length, board.length),
  }), { width: 0, length: Infinity });
  if (!Number.isFinite(stock.width)) return { error: "The combined board width exceeds the supported numeric range." };

  return {
    blank,
    stock,
    shortest: boards.filter((board) => difference(board.length, stock.length) === 0),
    margin: {
      width: difference(stock.width, blank.width),
      length: difference(stock.length, blank.length),
    },
    roomToTrim: {
      width: difference(stock.width, width),
      length: difference(stock.length, length),
    },
  };
}
