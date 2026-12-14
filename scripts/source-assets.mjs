import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Script } from "node:vm";
import { transform } from "lightningcss";

const root = resolve(import.meta.dirname, "..");
const read = path => readFileSync(resolve(root, path), "utf8");
const names = [
  "format",
  "numberValue",
  "escapeHtml",
  "cutColors",
  "appCta",
  "kerfCta",
  "quiltFitCta",
  "stringerCta",
  "stairPreviewSvg",
  "getRows",
  "setupRows",
  "summarizeParts",
  "optimizeLinearCuts",
  "renderLinearPlan",
  "initCutList",
  "packSheets",
  "drawSheet",
  "initStairs",
  "initBoardFoot",
  "initKerf",
  "initFractionCalculator",
  "initInchMmConverter",
  "initConversionCalculators",
  "initLumberCalculator",
  "initSheetCalculator",
  "initMaterialCostCalculator",
  "costEstimatorPresets",
  "initCostEstimator",
  "initWoodWeightCalculator",
  "nearestDrillSize",
  "initScrewSizeFinder",
  "initDrillBitFinder",
  "initMaterialListGenerator",
  "initWaste",
  "initQuiltFit",
  "initTileCalculator"
];
const styles = [
  "base",
  "navigation",
  "home-planner",
  "wood",
  "tools",
  "editorial",
  "footer-responsive",
  "charts",
  "resources",
  "conversion",
  "mobile",
  "app-home"
];
const runtime = name => read("src/runtime/" + name + ".js").trimEnd();
export const blocks = new Map(names.map(name => [name, read("src/calculators/" + name + ".js").trimEnd()]));
for (const line of runtime("links").split("\n")) {
  const [, name] = line.match(/^const (\w+) =/) || [];
  if (!name) throw Error("Invalid application link declaration");
  blocks.set(name, line);
}
export const dictionarySource = runtime("links") + "\n\n" + runtime("dictionaries");
export const languageSource = runtime("language") + "\n\n";
export const woodLanguage = languageSource + runtime("initLanguage");
export function calculator(...keys) {
  return keys.map(key => {
    if (!blocks.has(key)) throw Error("Unknown calculator source " + key);
    // Preserve the legacy blank line in both byte-stable sheet bundles.
    return blocks.get(key) + (key === "packSheets" ? "\n" : "");
  }).join("\n\n");
}

export function assemble(check = false) {
  const app = [dictionarySource, woodLanguage, runtime("hero"),
    ...names.flatMap(name => name === "drawSheet" ? [calculator(name), runtime("registerPlywood")] : [calculator(name)]),
    runtime("directory")].join("\n\n") + "\n";
  const css = styles.map(name => read("src/styles/" + name + ".css").trimEnd()).join("\n\n") + "\n";
  new Script(app);
  transform({code: Buffer.from(css), filename: "styles.css"});
  for (const [file, value] of [["assets/app.js", app], ["assets/styles.css", css]]) {
    if (read(file) === value) continue;
    if (check) throw Error(file + " is stale. Run npm run generate:sources");
    writeFileSync(resolve(root, file), value);
  }
}
if (resolve(process.argv[1] || "") === import.meta.filename) assemble(process.argv.includes("--check"));
