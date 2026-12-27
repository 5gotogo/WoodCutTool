// CFM / fpm gives ft². Keep all clear dimensions in mm until display.
const foot = 304.8;
const squareFoot = foot ** 2;

function sections(diameter, width, height, f) {
  const scale = 186 / Math.max(diameter, width, height);
  const radius = diameter * scale / 2, w = width * scale, h = height * scale;
  return `<circle cx="120" cy="140" r="${radius}" fill="#cce5dc" stroke="#216451" stroke-width="2"/>
    <rect x="${360 - w / 2}" y="${140 - h / 2}" width="${w}" height="${h}" fill="#f5dfbe" stroke="#925121" stroke-width="2"/>
    <path d="M${120 - radius} 140h${2 * radius} M360 ${140 - h / 2}v${h}" stroke="#203e38" stroke-width="2" stroke-dasharray="6 4"/>
    <g text-anchor="middle" font-size="20" font-weight="600">
      <text x="120" y="28">Round</text>
      <text x="360" y="28">Rectangular</text>
      <text x="120" y="265">Ø ${f.len(diameter)}</text>
      <text x="360" y="265">H ${f.len(height)}</text>
    </g>`;
}

const ductSize = {
  slug: "duct-size-calculator",
  name: "HVAC Duct Size Calculator",
  description: "Calculate round duct diameter and rectangular duct height from CFM, target air velocity and width. Check velocity for two available sizes in inches or mm.",
  intro: "Enter airflow and a target average velocity to compare two duct shapes with the same clear area. Use the inside dimensions after lining. The unit switch changes lengths only.",
  action: "Compare duct sizes",
  fields: [
    { id: "cfm", label: "Airflow (CFM)", type: "number", value: 400, min: 1, max: 100000, group: "Target cross section", hint: "Cubic feet per minute" },
    { id: "fpm", label: "Target velocity (fpm)", type: "number", value: 650, min: 1, max: 10000, hint: "Feet per minute" },
    { id: "width", label: "Rectangular width", type: "length", value: 304.8, min: 10, max: 10000, hint: "Use this width for both rectangular openings." },
    { id: "checkDiameter", label: "Round diameter", type: "length", value: 254, min: 10, max: 10000, group: "Check velocity at available sizes" },
    { id: "checkHeight", label: "Rectangular height", type: "length", value: 203.2, min: 10, max: 10000 }
  ],
  solve({ cfm, fpm, width, checkDiameter, checkHeight }, f) {
    const area = cfm / fpm * squareFoot;
    const diameter = 2 * Math.sqrt(area / Math.PI);
    const height = area / width;
    const roundArea = Math.PI * (checkDiameter / 2) ** 2;
    const rectArea = width * checkHeight;
    const roundSpeed = cfm * squareFoot / roundArea;
    const rectSpeed = cfm * squareFoot / rectArea;
    const speed = n => f.num(n) + " fpm";
    const clearArea = n => f.num(n / squareFoot, 6) + " ft²";
    const rectangle = h => f.len(width) + " × " + f.len(h);
    return {
      metrics: [["Round diameter", f.len(diameter)], ["Rectangular height", f.len(height)],
        ["Clear area", clearArea(area)], ["Fixed width", f.len(width)]],
      diagram: sections(diameter, width, height, f),
      caption: `At ${f.num(cfm)} CFM and ${speed(fpm)}, a ${f.len(diameter)} round duct and a ${rectangle(height)} duct have equal clear areas. Both are drawn at the same scale.`,
      note: `If the flow stays at ${f.num(cfm)} CFM, the two sizes you entered give the average velocities below. Change the diameter or height to try another size.`,
      headers: ["Size to check", "Clear area", "Average velocity"],
      rows: [
        ["Ø " + f.len(checkDiameter), clearArea(roundArea), speed(roundSpeed)],
        [rectangle(checkHeight), clearArea(rectArea), speed(rectSpeed)]
      ],
      warning: "Geometry estimate only. Equal areas can have different pressure losses. Have the system designer check airflow, friction, fittings, noise and fan capacity before specifying sizes.",
      raw: { area, diameter, width, height, roundArea, rectArea, roundSpeed, rectSpeed }
    };
  },
  example: "For 400 CFM at 650 fpm, the clear area is 400 ÷ 650 ≈ 0.6154 ft², or 88.62 in². That gives a round diameter of 10.62 in or a height of 7.38 in at 12 in wide. Try a 10 in round duct and a 12 × 8 in rectangle. At the same airflow the first runs at about 733 fpm and the second at 600 fpm. The example velocity is illustrative. Use the target from your project.",
  method: [
    ["Find the open area", "Divide the flow in cubic feet per minute by the target average speed in feet per minute. Multiply this area in ft² by 144 for in² or by 92,903.04 for mm²."],
    ["Compare shapes", "Use one length unit throughout. For area A, the round inside diameter is 2 × √(A ÷ π). Divide A by the clear rectangular width to get the inside height. A liner reduces the opening available to air."],
    ["Check a size you can get", "Use the available inside diameter or height to recalculate area, then divide CFM by that area in ft². At fixed flow, a smaller opening increases average velocity. A change in system resistance may also change the flow a fan delivers."]
  ],
  sources: [
    ["PNNL – Measuring Mechanical Ventilation Airflow", "https://basc.pnnl.gov/resource-guides/measuring-mechanical-ventilation-airflow"],
    ["ASHRAE Handbook – Duct Design", "https://handbook.ashrae.org/Handbooks/F17/SI/F17_Ch21/f17_ch21_si.aspx"]
  ],
  related: [
    ["How to calculate duct size from CFM", "/guides/duct-size-from-cfm/"],
    ["Rectangular duct transition calculator", "/rectangular-duct-transition-calculator/"],
    ["Round reducer flat pattern calculator", "/round-reducer-calculator/"]
  ],
  app: ["DuctLab", "/apps/ductlab-hvac-duct-layout/", "Once the openings are specified, use DuctLab to lay out sheet-metal transitions and elbows, estimate material and export fitting drawings as a PDF."]
};

export const tools = [ductSize];
