import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { academyPages, academySchema, sc300 } from "../src/data/academy.js";
import { createMock, mockFormats, gradeMock, remainingSeconds, parseMockHistory, studyRecommendations } from "../src/data/academyMock.js";
import { questionsFor } from "../src/data/academyProgress.js";
import { MockContent } from "../src/pages/academy/mockContent.js";
import { PracticeContent } from "../src/pages/academy/practiceContent.js";

test("mock formats sample unique questions within official skills-at-a-glance domain ranges", () => {
  for (const f of mockFormats) {
    const q = createMock(f.id, () => 0.42);
    assert.equal(q.length, f.count);
    assert.equal(new Set(q.map(x => x.id)).size, f.count);
    assert.deepEqual(sc300.domains.map(d => q.filter(x => x.domain === d.id).length), f.counts);
    for (const x of q) assert.deepEqual([...x.order].sort(), [0,1,2,3]);
    for (const [i,count] of f.counts.entries()) {
      const [min,max] = sc300.domains[i].weight.match(/\d+/g).map(Number);
      assert.ok(count / f.count * 100 >= min && count / f.count * 100 <= max);
    }
  }
  assert.throws(() => createMock("invalid"));
});
test("grading includes skipped questions in denominator and rejects invalid answer indices", () => {
  const q = createMock("short", () => 0.42);
  const result = gradeMock(q, {[q[0].id]:q[0].correctIndex,[q[1].id]:(q[1].correctIndex+1)%4,[q[2].id]:9});
  assert.equal(result.correct,1); assert.equal(result.answered,2); assert.equal(result.total,20);
  assert.equal(result.domains.reduce((a,x)=>a+x.total,0),20);
  assert.equal(gradeMock(q,{}).correct,0);
  assert.equal(gradeMock(q,Object.fromEntries(q.map(x=>[x.id,x.correctIndex]))).correct,20);
});
test("timer uses deadline rather than number of ticks", () => {
  assert.equal(remainingSeconds(31000,1000),30);
  assert.equal(remainingSeconds(31000,30999),1);
  assert.equal(remainingSeconds(31000,31000),0);
  assert.equal(remainingSeconds(31000,99000),0);
});
test("history validates summaries and caps retention; no old quiz storage migration", () => {
  const q = createMock("short");
  const valid = {...gradeMock(q,{}),date:"2026-12-26T12:00:00Z",format:"short",expired:false};
  assert.deepEqual(parseMockHistory(JSON.stringify([valid,null,{...valid,correct:21},{...valid,domains:[]} ])),[valid]);
  assert.equal(parseMockHistory(JSON.stringify(Array(15).fill(valid))).length,10);
  assert.deepEqual(parseMockHistory("not json"),[]);
});
test("recommendations use missed mock and unattempted practice evidence", () => {
  const q = createMock("short",()=>0.42);
  const answers = Object.fromEntries(q.filter(x=>x.domain!=="governance").map(x=>[x.id,x.correctIndex]));
  assert.equal(studyRecommendations({},gradeMock(q,answers))[0].id,"governance");
  const a=questionsFor("authentication",{})[0];
  assert.equal(studyRecommendations({[a.id]:false},null)[0].id,"authentication");
  assert.equal(questionsFor("authentication",{[a.id]:false},false,true).length,24);
  assert.equal(questionsFor("authentication",{[a.id]:false},true,false).length,1);
});
test("mock route has unique metadata, crawlable educational content and practice links", () => {
  const page=academyPages.find(x=>x.id==="academy-sc300-mock");
  assert.equal(academySchema(page).url,"https://www.secrole.com/academy/sc-300/mock-exam");
  const html=renderToStaticMarkup(createElement(MockContent));
  assert.match(html, /<h1>Free SC-300 timed practice exams<\/h1>/);
  assert.match(html,/Domain distribution/);
  assert.match(html,/30 minutes/);
  assert.ok(html.includes(sc300.studyGuideUrl));
  assert.match(renderToStaticMarkup(createElement(PracticeContent)),/href="\/academy\/sc-300\/mock-exam"/);
});
