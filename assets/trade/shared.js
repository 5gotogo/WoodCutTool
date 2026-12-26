// Values stay in millimetres between edits. Display rounding must never decide a fit.
export const defaults = tool => Object.fromEntries(tool.fields.map(field => [field.id, field.value]));
export const toDisplay = (mm, unit) => unit === "in" ? mm / 25.4 : mm;
export const fromDisplay = (value, unit) => unit === "in" ? value * 25.4 : value;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatters(unit) {
  if (!["mm", "in"].includes(unit)) throw new Error("Choose millimeters or inches.");
  const num = (n, digits = 2) => {
    if (!Number.isFinite(n)) throw new Error("Check the dimensions and quantities.");
    const value = Number(n.toFixed(digits));
    if (n && !value) return n.toPrecision(2);
    return String(value);
  };
  return {
    unit, num, money: amount => usd.format(amount),
    len: mm => num(toDisplay(mm, unit), unit === "in" ? 4 : 2) + " " + unit,
    area: mm2 => unit === "in" ? num(mm2 / 92903.04, 3) + " ft²" : num(mm2 / 1e6, 3) + " m²"
  };
}

export function solve(tool, values, unit = "mm") {
  const f = formatters(unit);
  for (const field of tool.fields) {
    if (field.active && !field.active(values)) continue;
    const { id, label, min, max, type } = field;
    const n = values[id];
    const fail = message => { throw Object.assign(new Error(label + " — " + message), { field: id }); };
    if (!Number.isFinite(n)) fail("enter a number.");
    if (type === "select") {
      if (!field.options.some(([key]) => key === n)) fail("choose a listed option.");
      continue;
    }
    if (type === "integer" && !Number.isInteger(n)) fail("enter a whole number.");
    if (type === "money" && Math.abs(n * 100 - Math.round(n * 100)) > 1e-7) fail("use whole cents.");
    if (n < min || n > max) {
      const show = value => {
        if (type !== "length") return String(value);
        if (unit === "mm") return f.len(value);
        const round = value === min ? Math.ceil : Math.floor;
        return round(toDisplay(value, unit) * 1e7) / 1e7 + " in";
      };
      fail("enter a value from " + show(min) + " to " + show(max) + ".");
    }
  }
  return tool.solve(values, f);
}

export const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function csv(result, inputs = []) {
  const quote = value => '"' + String(value).replaceAll('"', '""') + '"';
  const rows = [result.headers, ...result.rows, [], ["Summary"], ...result.metrics, ["Notes", result.note], ["Diagram", result.caption]];
  if (result.warning) rows.push(["Check", result.warning]);
  if (inputs.length) rows.push([], ["Inputs"], ...inputs);
  return rows.map(row => row.concat(Array(result.headers.length - row.length).fill("")).map(quote).join(",")).join("\r\n") + "\r\n";
}
