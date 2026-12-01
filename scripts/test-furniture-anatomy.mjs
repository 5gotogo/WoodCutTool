import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chairs, families } from "../data/furniture-anatomy.mjs";
import { tables, tableFamilies } from "../data/furniture-anatomy-tables.mjs";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";
import { tableDiagram } from "./furniture-anatomy-table-diagrams.mjs";

const read = (path) => readFile(new URL(".." + path, import.meta.url), "utf8");
const root = "/furniture-anatomy/";
const tablesRoute = root + "tables/";
const all = [...chairs, ...tables];

assert.equal(chairs.length, 12);
assert.equal(tables.length, 10);
assert.equal(new Set(all.map(({ object }) => object)).size, all.length);

for (const [base, collection, types, render] of [[root, chairs, families, diagram], [tablesRoute, tables, tableFamilies, tableDiagram]]) {
  const index = await read(base + "index.html");
  assert.ok(index.includes(`href="${base === root ? tablesRoute : root}"`), "Missing other atlas collection");
  assert.deepEqual(new Set(collection.map(({ family }) => family)), new Set(Object.keys(types)));
  for (const specimen of collection) {
    const route = base + specimen.slug + "/";
    assert.ok(index.includes(`href="${route}"`), "Missing card for " + specimen.slug);
    assert.ok(index.includes(`<template id="fa-model-${specimen.slug}">`), "Missing comparison template for " + specimen.slug);
    const article = await read(route + "index.html");
    assert.ok(article.includes(`href="${base}?left=${specimen.slug}#compare"`), "Missing compare link for " + specimen.slug);
    assert.ok(article.includes(`https://www.metmuseum.org/art/collection/search/${specimen.object}`), "Missing collection record for " + specimen.slug);
    assert.ok(article.includes(objects[specimen.object].accession), "Missing accession ID for " + specimen.slug);
    assert.equal(article.includes('data-fa-mode="movement"'), base === tablesRoute);
    assert.equal(article.includes('data-note="movement"'), base === tablesRoute);
    const drawing = render(specimen.model);
    assert.doesNotMatch(drawing, /NaN|undefined/, "Invalid geometry for " + specimen.slug);
    assert.deepEqual(new Set([...drawing.matchAll(/data-fa-piece="([^"]+)"/g)].map(([, id]) => id)), new Set(Object.keys(specimen.parts)));
    if (drawing.includes("data-fa-alternate")) {
      const topStates = [...drawing.matchAll(/data-fa-piece="top"[^>]*>([\s\S]*?)<\/g>/g)].map(([, markup]) => markup);
      assert.equal(topStates.length, 2);
      assert.notEqual(topStates[0], topStates[1], "Motion must change the top geometry");
    }
  }
}
assert.equal(tables.filter(({ model }) => tableDiagram(model).includes("data-fa-alternate")).length, 5);
console.log("Furniture Anatomy Atlas collection routes, object credits, drawing parts and motion views passed.");
