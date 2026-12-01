import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chairs, families } from "../data/furniture-anatomy.mjs";
import { tables, tableFamilies } from "../data/furniture-anatomy-tables.mjs";
import { cabinets, cabinetFamilies } from "../data/furniture-anatomy-cabinets.mjs";
import { beds, bedFamilies } from "../data/furniture-anatomy-beds.mjs";
import { desks, deskFamilies } from "../data/furniture-anatomy-desks.mjs";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";
import { tableDiagram } from "./furniture-anatomy-table-diagrams.mjs";
import { cabinetDiagram, bedDiagram, deskDiagram } from "./furniture-anatomy-room-diagrams.mjs";

const read = (path) => readFile(new URL(".." + path, import.meta.url), "utf8");
const root = "/furniture-anatomy/";
const volumes = [
  { base: root, collection: chairs, types: families, render: diagram, count: 12 },
  { base: root + "tables/", collection: tables, types: tableFamilies, render: tableDiagram, count: 10, mode: "Movement", alternates: 5, movingPart: "top" },
  { base: root + "cabinets/", collection: cabinets, types: cabinetFamilies, render: cabinetDiagram, count: 8, mode: "Access", alternates: 8, movingPart: "opening" },
  { base: root + "beds/", collection: beds, types: bedFamilies, render: bedDiagram, count: 8, mode: "Foundation", alternates: 8, movingPart: "surface" },
  { base: root + "desks/", collection: desks, types: deskFamilies, render: deskDiagram, count: 8, mode: "Travel", alternates: 8, movingPart: "opening" },
];
const all = volumes.flatMap(({ collection }) => collection);
assert.equal(new Set(all.map(({ object }) => object)).size, all.length);
assert.equal(new Set(all.map(({ slug }) => slug)).size, all.length);

for (const { base, collection, types, render, count, mode, alternates = 0, movingPart } of volumes) {
  const index = await read(base + "index.html");
  assert.equal(collection.length, count);
  for (const { base: other } of volumes) {
    assert.ok(index.includes(`href="${other}"`), "Missing atlas collection link for " + other);
  }
  assert.deepEqual(new Set(collection.map(({ family }) => family)), new Set(Object.keys(types)));
  let alternateCount = 0;
  for (const specimen of collection) {
    const route = base + specimen.slug + "/";
    assert.ok(index.includes(`href="${route}"`), "Missing card for " + specimen.slug);
    assert.ok(index.includes(`<template id="fa-model-${specimen.slug}">`), "Missing comparison template for " + specimen.slug);
    const article = await read(route + "index.html");
    assert.ok(article.includes(`href="${base}?left=${specimen.slug}#compare"`), "Missing compare link for " + specimen.slug);
    assert.ok(article.includes(`https://www.metmuseum.org/art/collection/search/${specimen.object}`), "Missing collection record for " + specimen.slug);
    assert.ok(article.includes(objects[specimen.object].accession), "Missing accession ID for " + specimen.slug);
    assert.equal(article.includes('data-note="movement"'), Boolean(mode));
    assert.equal(article.includes('data-fa-mode="movement"'), Boolean(mode));
    if (mode) assert.ok(article.includes(`aria-pressed="false">${mode}</button>`));
    const drawing = render(specimen.model);
    assert.doesNotMatch(drawing, /NaN|undefined/, "Invalid geometry for " + specimen.slug);
    assert.deepEqual(new Set([...drawing.matchAll(/data-fa-piece="([^"]+)"/g)].map(([, id]) => id)), new Set(Object.keys(specimen.parts)));
    if (drawing.includes("data-fa-alternate")) {
      alternateCount++;
      const pattern = new RegExp(`data-fa-piece="${movingPart}"[^>]*>([\\s\\S]*?)</g>`, "g");
      const states = [...drawing.matchAll(pattern)].map(([, markup]) => markup);
      assert.equal(states.length, 2);
      assert.notEqual(states[0], states[1], "Alternate position needs different geometry for " + specimen.slug);
    }
  }
  assert.equal(alternateCount, alternates);
}
console.log("All five Furniture Anatomy Atlas collections, credits and alternate diagram views passed.");
