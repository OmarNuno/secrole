import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { sc300Questions, questionSources } from "../src/data/sc300Questions.js";
import { sc300 } from "../src/data/academy.js";
import { parseProgress, progressSummary, questionsFor, shuffled } from "../src/data/academyProgress.js";
import { Sc300Content } from "../src/pages/academy/academyContent.js";
import { PracticeContent } from "../src/pages/academy/practiceContent.js";

test("100 original question records have four unique answers, explanations, domain and Microsoft sources", () => {
  assert.equal(sc300Questions.length, 100);
  assert.equal(new Set(sc300Questions.map(q => q.id)).size, 100);
  assert.equal(new Set(sc300Questions.map(q => q.prompt)).size, 100);
  for (const d of sc300.domains) {
    assert.equal(questionsFor(d.id, {}).length, 25);
    const positions = new Set(questionsFor(d.id, {}).map(q => q.correctIndex));
    assert.equal(positions.size, 4);
  }
  for (const q of sc300Questions) {
    assert.equal(q.choices.length, 4);
    assert.equal(new Set(q.choices).size, 4);
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.prompt.trim().length > 20 && q.explanation.trim().length > 40);
    assert.ok(Object.values(questionSources).some(s => q.source.url === "https://learn.microsoft.com/en-us" + s[1]));
  }
});
test("progress records latest quiz answers only and supports missed questions", () => {
  const [a, b] = sc300Questions;
  const normalized = parseProgress(JSON.stringify({ [a.id]: true, [b.id]: false, missing: true, [sc300Questions[2].id]: "true" }));
  assert.deepEqual(normalized, { [a.id]: true, [b.id]: false });
  assert.deepEqual(progressSummary(normalized), { attempted: 2, correct: 1, total: 100 });
  assert.deepEqual(questionsFor("all", normalized, true).map(q => q.id), [b.id]);
  for (const invalid of ["not-json", "null", "[]", "true"]) assert.deepEqual(parseProgress(invalid), {});
  const changed = { ...normalized, [b.id]: true };
  assert.deepEqual(progressSummary(changed), { attempted: 2, correct: 2, total: 100 });
  assert.equal(questionsFor("all", changed, true).length, 0);
});
test("shuffling preserves choices without mutating the bank", () => {
  const input = [1, 2, 3, 4];
  assert.deepEqual(shuffled(input, () => 0).sort(), input);
  assert.deepEqual(input, [1, 2, 3, 4]);
});
test("each week has working study anchors and domain-specific practice URLs in pre-rendered HTML", () => {
  const html = renderToStaticMarkup(createElement(Sc300Content));
  for (const d of sc300.domains) {
    assert.ok(html.includes('href="#' + d.id + '"'));
    assert.ok(html.includes('id="' + d.id + '"'));
    assert.ok(html.includes('href="/academy/sc-300/practice?domain=' + d.id + '"'));
  }
  const practice = renderToStaticMarkup(createElement(PracticeContent));
  assert.match(practice, /<h1>SC-300 practice center<\/h1>/);
  assert.match(practice, /100 original questions/);
  assert.match(practice, /not real Microsoft exam questions/);
});
