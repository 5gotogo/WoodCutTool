import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chairs, families } from "../data/furniture-anatomy.mjs";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";

const read = (path) => readFile(new URL(".." + path, import.meta.url), "utf8");
const base = "/furniture-anatomy/";
const index = await read(base + "index.html");

assert.equal(chairs.length, 12);
assert.equal(new Set(chairs.map(({ object }) => object)).size, chairs.length);
assert.deepEqual(new Set(chairs.map(({ family }) => family)), new Set(Object.keys(families)));
for (const chair of chairs) {
  const route = base + chair.slug + "/";
  assert.ok(index.includes(`href="${route}"`), "Missing card for " + chair.slug);
  assert.ok(index.includes(`<template id="fa-model-${chair.slug}">`), "Missing comparison template for " + chair.slug);
  const article = await read(route + "index.html");
  assert.ok(article.includes(`href="${base}?left=${chair.slug}#compare"`), "Missing compare link for " + chair.slug);
  assert.ok(article.includes(`https://www.metmuseum.org/art/collection/search/${chair.object}`), "Missing collection record for " + chair.slug);
  assert.ok(article.includes(objects[chair.object].accession), "Missing accession ID for " + chair.slug);
  const drawing = diagram(chair.model);
  assert.doesNotMatch(drawing, /NaN|undefined/, "Invalid geometry for " + chair.slug);
  assert.deepEqual(new Set([...drawing.matchAll(/data-fa-piece="([^"]+)"/g)].map(([, id]) => id)), new Set(Object.keys(chair.parts)));
}
console.log("Furniture Anatomy Atlas specimen routes, object credits and diagram parts passed.");
