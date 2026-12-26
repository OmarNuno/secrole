import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { academyPages, academySchema, sc300 } from "../src/data/academy.js";
import { publishedPages } from "../src/data/sitePages.js";
import { AcademyIndexContent, Sc300Content } from "../src/pages/academy/academyContent.js";

test("SC-300 roadmap maps four current domains and links only to published SecRole resources", () => {
  assert.equal(sc300.outlineDate, "2026-10-28");
  assert.deepEqual(sc300.domains.map(d => d.weight), ["20–25%", "25–30%", "20–25%", "20–25%"]);
  assert.equal(new Set(sc300.domains.map(d => d.id)).size, 4);
  for (const d of sc300.domains) {
    assert.ok(d.topics.length >= 3 && d.exercise.length > 50);
    for (const l of d.links) assert.ok(publishedPages.some(p => p.path === l.path), l.path);
  }
  for (const url of [sc300.certificationUrl, sc300.studyGuideUrl]) assert.equal(new URL(url).hostname, "learn.microsoft.com");
});

test("Academy publishes only real pages, with shared registry and server-rendered content", async () => {
  const index = renderToStaticMarkup(createElement(AcademyIndexContent));
  const roadmap = renderToStaticMarkup(createElement(Sc300Content));
  assert.match(index, /<h1>SecRole Academy<\/h1>/);
  assert.match(index, /href="\/academy\/sc-300"/);
  assert.doesNotMatch(index, /href="\/academy\/sc-(900|100)"/);
  assert.match(roadmap, /<h1>SC-300 study roadmap<\/h1>/);
  assert.match(roadmap, /Independent study resource/);
  assert.ok(roadmap.includes(sc300.studyGuideUrl));
  for (const d of sc300.domains) assert.ok(roadmap.includes('id="' + d.id + '"'));
  const app = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  for (const page of academyPages) {
    assert.ok(publishedPages.includes(page));
    assert.ok(app.includes('path="' + page.path + '"'));
    assert.equal(academySchema(page).url, "https://www.secrole.com" + page.path);
  }
});
