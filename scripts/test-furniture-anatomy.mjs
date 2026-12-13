import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chairs, families } from "../data/furniture-anatomy.mjs";
import { tables, tableFamilies } from "../data/furniture-anatomy-tables.mjs";
import { cabinets, cabinetFamilies } from "../data/furniture-anatomy-cabinets.mjs";
import { beds, bedFamilies } from "../data/furniture-anatomy-beds.mjs";
import { desks, deskFamilies } from "../data/furniture-anatomy-desks.mjs";
import { screens, screenFamilies } from "../data/furniture-anatomy-screens.mjs";
import { screenFootprint } from "../assets/furniture-anatomy-screen-core.js";
import { screenDiagram } from "./furniture-anatomy-screen-diagrams.mjs";
import { objects } from "../data/furniture-anatomy-objects.mjs";
import { diagram } from "./furniture-anatomy-diagrams.mjs";
import { tableDiagram } from "./furniture-anatomy-table-diagrams.mjs";
import { cabinetDiagram, bedDiagram, deskDiagram } from "./furniture-anatomy-room-diagrams.mjs";
import { benches, benchFamilies } from "../data/furniture-anatomy-benches.mjs";
import { shelves, shelfFamilies } from "../data/furniture-anatomy-shelves.mjs";
import { mirrors, mirrorFamilies } from "../data/furniture-anatomy-mirrors.mjs";
import { stands, standFamilies } from "../data/furniture-anatomy-stands.mjs";
import { benchDiagram, shelfDiagram, mirrorDiagram, standDiagram } from "./furniture-anatomy-support-diagrams.mjs";

import { objectVolumes } from "./furniture-anatomy-object-volumes.mjs";

const read = (path) => readFile(new URL(".." + path, import.meta.url), "utf8");
function checkPhotoPriority(html, route) {
  const hint = html.split("<style")[0].match(/<link rel="preload" as="image"[^>]+>/)?.[0];
  const [hero, ...cards] = html.match(/<img [^>]+>/g);
  assert.ok(hint?.includes('fetchpriority="high"') && hero.includes('fetchpriority="high"'), route);
  for (const attr of ["srcset", "sizes"]) {
    const value = hero.match(new RegExp(' ' + attr + '="([^"]+)"'))?.[1];
    assert.ok(value && hint.includes(`image${attr}="${value}"`), route);
  }
  assert.ok(cards.length && cards.every(img => img.includes('loading="lazy" fetchpriority="low"')), route);
}

const root = "/furniture-anatomy/";
const volumes = [
  { base: root, collection: chairs, types: families, render: diagram, count: 12 },
  { base: root + "tables/", collection: tables, types: tableFamilies, render: tableDiagram, count: 10, mode: "Movement", alternates: 5, movingPart: "top" },
  { base: root + "cabinets/", collection: cabinets, types: cabinetFamilies, render: cabinetDiagram, count: 8, mode: "Access", alternates: 8, movingPart: "opening" },
  { base: root + "beds/", collection: beds, types: bedFamilies, render: bedDiagram, count: 8, mode: "Foundation", alternates: 8, movingPart: "surface" },
  { base: root + "desks/", collection: desks, types: deskFamilies, render: deskDiagram, count: 8, mode: "Travel", alternates: 8, movingPart: "opening" },
  { base: root + "screens/", collection: screens, types: screenFamilies, render: screenDiagram, count: 8, mode: "Footprint" },
  { base: root + "benches/", collection: benches, types: benchFamilies, render: benchDiagram, count: 8, mode: "Bearings", alternates: 8, movingPart: "surface" },
  { base: root + "shelves/", collection: shelves, types: shelfFamilies, render: shelfDiagram, count: 8, mode: "Section", alternates: 8, movingPart: "surface" },
  { base: root + "mirrors/", collection: mirrors, types: mirrorFamilies, render: mirrorDiagram, count: 8, mode: "Mounting", alternates: 8, movingPart: "surface" },
  { base: root + "stands/", collection: stands, types: standFamilies, render: standDiagram, count: 8, mode: "Working view", alternates: 8, movingPart: "surface" },
  ...objectVolumes.map((volume) => ({
    base: volume.route, collection: volume.specimens, types: volume.families, render: volume.draw,
    count: 6, mode: volume.movementLabel, alternates: 6, movingPart: "surface", series: "objects",
  })),
];
assert.equal(volumes.length, 21);
const all = volumes.flatMap(({ collection }) => collection);
assert.equal(new Set(all.map(({ object }) => object)).size, all.length);
assert.equal(new Set(all.map(({ slug }) => slug)).size, all.length);

for (const { base, collection, types, render, count, mode, alternates = 0, movingPart, series } of volumes) {
  const index = await read(base + "index.html");
  checkPhotoPriority(index, base);
  assert.equal(collection.length, count);
  assert.ok(index.includes('href="/furniture-anatomy/"'));
  assert.ok(index.includes('href="/furniture-anatomy/boxes/"'));
  for (const { base: other } of volumes.filter((entry) => entry.series === series)) {
    assert.ok(index.includes(`href="${other}"`), "Missing atlas collection link for " + other);
  }
  assert.deepEqual(new Set(collection.map(({ family }) => family)), new Set(Object.keys(types)));
  let alternateCount = 0;
  for (const specimen of collection) {
    const route = base + specimen.slug + "/";
    assert.ok(index.includes(`href="${route}"`), "Missing card for " + specimen.slug);
    assert.ok(index.includes(`<template id="fa-model-${specimen.slug}">`), "Missing comparison template for " + specimen.slug);
    const article = await read(route + "index.html");
    checkPhotoPriority(article, route);
    assert.ok(article.includes(`href="${base}?left=${specimen.slug}#compare"`), "Missing compare link for " + specimen.slug);
    assert.ok(article.includes(`https://www.metmuseum.org/art/collection/search/${specimen.object}`), "Missing collection record for " + specimen.slug);
    assert.ok(article.includes(objects[specimen.object].accession), "Missing accession ID for " + specimen.slug);
    assert.equal(article.includes('data-note="movement"'), Boolean(mode));
    assert.equal(article.includes('data-fa-mode="movement"'), Boolean(mode));
    if (mode) assert.ok(article.includes(`aria-pressed="false">${mode}</button>`));
    const drawing = render(specimen.model);
    if (mode === "Footprint") {
      assert.ok(drawing.includes("data-fa-screen-plan"), "Missing plan for " + specimen.slug);
      assert.equal(article.includes("data-fa-angle>"), specimen.model.panels > 1);
    }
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
const short = screens.find(({ model }) => model.panels === 2).model;
const long = screens.find(({ model }) => model.panels === 12).model;
assert.deepEqual([0, 30, 60].map((angle) => {
  const { span, depth } = screenFootprint(short, angle);
  return [span, depth];
}), [[100, 0], [87, 25], [50, 43]]);
assert.equal(screenFootprint(long, 30).depth, 4);
assert.equal(screenFootprint(long, 30).points.length, 13);
for (const { model } of screens.filter(({ model }) => model.panels === 1)) {
  assert.deepEqual(screenFootprint(model, 0), screenFootprint(model, 60));
  assert.equal(screenFootprint(model, 0).feet.length, model.style === "pole" ? 3 : model.baseDepth ? 2 : 0);
}
console.log(`All ${volumes.length} Furniture Anatomy Atlas collections, credits, alternate views and screen projections passed.`);
