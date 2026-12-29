import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");

const digest = data => createHash("sha256").update(data).digest("hex").slice(0, 12);
const versionedAsset = name => `/assets/${name}?v=${digest(readFileSync(resolve(root, "assets", name)))}`;

export const homeLayoutUrl = versionedAsset("home-layout.js");
export const workflowUrl = versionedAsset("plywood-workflow.js");

export function homeRuntimeSource() {
  return '// Generated from scripts/home-planner-runtime.js.\n' + readFileSync(resolve(root, 'scripts/home-planner-runtime.js'), 'utf8')
    .replace("'/assets/home-layout.js'", `'${homeLayoutUrl}'`);
}

// Refresh the runtime when a new template needs matching controls.
export const homeRuntimeUrl = "/assets/home.js?v=" + digest(homeRuntimeSource());

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const source = homeRuntimeSource();
  writeFileSync(resolve(root, "assets/home.js"), source);
  console.log(`Built home runtime: ${Buffer.byteLength(source)} bytes.`);
}
