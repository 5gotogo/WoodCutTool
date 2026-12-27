import { createHash, randomUUID } from "node:crypto";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { initialDependencies } from "./loading-hints.mjs";

const root = resolve(import.meta.dirname, "..");
const hash = value => createHash("sha256").update(value).digest("hex");
// A module can change its static imports without changing the script tag.
const pageHash = html => hash(html + initialDependencies(html).join("\n"));

// Only skip HTML normalization. Style extraction always sees the complete
// current site, so changing a single card can still update its entire family.
// Store digests only, outside the published tree. CI builds start clean.
export function postprocessCache(token) {
  const key = createHash("sha256").update(token);
  for (const path of ["scripts/apply-nav-cta.mjs", "scripts/maker-workflows.mjs", "data/app-store-apps.json", "scripts/loading-hints.mjs",
    "scripts/site-performance-profile.mjs", "scripts/build-fast-assets.mjs",
    "scripts/build-wood-runtime.mjs", "assets/site-chrome.js", "assets/app.js",
    "scripts/image-delivery.mjs", "scripts/nearby-images.js"]) {
    key.update(readFileSync(join(root, path)));
  }
  const version = key.digest("hex");
  const path = join(tmpdir(), "woodcuttool-pages-" + hash(root).slice(0, 20) + ".json");
  let previous = {}, hits = 0;
  if (!process.env.CI && !process.argv.includes("--full")) {
    try {
      const saved = JSON.parse(readFileSync(path, "utf8"));
      if (saved.version === version && saved.pages) previous = saved.pages;
    } catch { /* No cache or interrupted previous write. */ }
  }
  const pages = Object.create(null);
  return {
    hit(file, html) {
      if (previous[file] !== pageHash(html)) return false;
      hits++;
      return true;
    },
    record(file, html) { pages[file] = pageHash(html); },
    save() {
      if (!process.env.CI) {
        try {
          const temp = path + "." + randomUUID();
          writeFileSync(temp, JSON.stringify({version, pages}), {mode:0o600, flag:"wx"});
          renameSync(temp, path);
        } catch (error) { console.warn("Page cache unavailable:", error.message); }
      }
      console.log("Reused normalization for " + hits + " pages.");
    },
  };
}
