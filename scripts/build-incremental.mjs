import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { scripts } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url)));
const requested = new Set(process.argv.slice(2));
if (requested.has("templates") || requested.has("examples")) requested.add("handoffs");
if (requested.has("trade")) requested.add("tools");
if (requested.has("apps")) requested.add("app-compare");
const run = name => execFileSync(process.execPath, [process.env.npm_execpath, "run", name], {stdio:"inherit"});

// Use only generators present in the full build, in its original order.
// Meta, links, shared styles and indexes always run after content generators.
const stages = scripts.build.split(" && ");
const families = Object.keys(scripts).filter(key => key.startsWith("generate:"))
  .map(key => ({ key, order: stages.findIndex(stage => stage === scripts[key] || stage === "npm run " + key) }))
  .filter(item => item.order >= 0).sort((a, b) => a.order - b.order);
for (const name of requested) {
  if (!families.some(item => item.key === "generate:" + name)) {
    throw new Error("Choose from " + families.map(item => item.key.slice(9)).join(", "));
  }
}
run("generate:sources");
for (const {key} of families) if (requested.has(key.slice(9))) run(key);
run(requested.size ? "build:finalize" : "apply:nav-cta");
