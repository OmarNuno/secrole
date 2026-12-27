// Reuse the CI browser tooling; no tenant or third-party authentication.
import assert from "node:assert/strict";
import { sc300Questions } from "../src/data/sc300Questions.js";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const base = "http://127.0.0.1:4173";
const server = spawn("npm", ["run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], { stdio: "inherit", detached: true });
let browser;
try {
  for (let attempt = 0; ; attempt++) {
    if (await fetch(base).then(r => r.ok).catch(() => false)) break;
    if (attempt >= 50) throw new Error("Preview did not become available");
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  browser = await chromium.launch();
  for (const width of [1440, 1100, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base);
    if (width < 1100) await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("link", { name: "Academy", exact: true }).filter({ visible: true }).click();
    await page.getByRole("heading", { name: "SecRole Academy", exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Academy overflow " + width);
    await page.getByRole("link", { name: /Explore the SC-300 roadmap/ }).click();
    await page.getByRole("heading", { name: "SC-300 study roadmap", exact: true }).waitFor();
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.secrole.com/academy/sc-300");
    assert.equal(await page.locator(".academy-domain").count(), 4);
    await page.getByRole("link", { name: /Start the four-week plan/ }).click();
    assert.ok(page.url().endsWith("#study-plan"));
    await page.reload();
    await page.getByRole("heading", { name: "SC-300 study roadmap", exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "SC-300 overflow " + width);
    await page.getByRole("link", { name: "Week 1: User identity administration study material", exact: true }).click();
    assert.ok(page.url().endsWith("#user-identities"));
    const week = page.locator(".academy-plan li").first();
    await week.getByRole("link", { name: "25 practice questions →" }).click();
    await page.getByRole("heading", { name: "SC-300 practice center", exact: true }).waitFor();
    assert.equal(await page.getByLabel("Exam domain").inputValue(), "user-identities");
    await page.getByLabel("Session length").selectOption("5");
    await page.getByRole("button", { name: "Start practice", exact: true }).click();
    for (let i = 0; i < 5; i++) {
      const prompt = await page.locator(".academy-question h2").innerText();
      const question = sc300Questions.find(q => q.prompt === prompt);
      assert.ok(question && question.domain === "user-identities");
      const choice = question.choices[i === 0 ? (question.correctIndex + 1) % 4 : question.correctIndex];
      await page.getByRole("radio", { name: choice, exact: true }).check();
      await page.getByRole("button", { name: "Check answer" }).click();
      await page.getByRole("heading", { name: i === 0 ? "Not quite" : "Correct!", exact: true }).waitFor();
      assert.equal(await page.locator(".academy-feedback a").getAttribute("href"), question.source.url);
      await page.getByRole("button", { name: i === 4 ? "Finish session" : "Next question" }).click();
    }
    await page.getByRole("heading", { name: "Session complete" }).waitFor();
    assert.match(await page.locator(".academy-result").innerText(), /4 \/ 5 correct/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Practice overflow " + width);
    await page.reload();
    await page.getByRole("heading", { name: "Your study session" }).waitFor();
    assert.match(await page.locator(".academy-progress-stats").innerText(), /5 \/ 100/);
    await page.getByLabel("Review previously missed questions only").check();
    await page.getByLabel("Study mode").selectOption("flashcards");
    await page.getByRole("button", { name: "Start flashcards" }).click();
    await page.getByRole("button", { name: "Reveal answer" }).click();
    await page.getByRole("heading", { name: "Answer", exact: true }).waitFor();
    await page.getByRole("button", { name: "Finish session" }).click();
    assert.match(await page.locator(".academy-progress-stats").innerText(), /5 \/ 100/);
    await page.getByRole("button", { name: "Reset progress" }).click();
    await page.getByRole("button", { name: "Clear saved progress" }).click();
    assert.match(await page.locator(".academy-progress-stats").innerText(), /0 \/ 100/);
    // Phase 3: timed mock, navigation, flagging, submission, persisted results, expiry.
    await page.getByRole("link", {name:"Timed mock exams & study readiness →"}).click();
    await page.getByRole("heading", {name:"Free SC-300 timed practice exams"}).waitFor();
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.secrole.com/academy/sc-300/mock-exam");
    await page.clock.install();
    await page.getByRole("button", {name:"Start timed mock"}).click();
    const firstPrompt = await page.locator(".academy-question h2").innerText();
    const q1 = sc300Questions.find(q => q.prompt === firstPrompt);
    assert.ok(q1);
    await page.getByRole("radio", {name:q1.choices[q1.correctIndex], exact:true}).check();
    await page.getByLabel("Flag for review").check();
    await page.getByRole("button", {name:"Next question"}).click();
    const secondPrompt = await page.locator(".academy-question h2").innerText();
    const q2 = sc300Questions.find(q => q.prompt === secondPrompt);
    assert.ok(q2 && q1.id !== q2.id);
    await page.getByRole("radio", {name:q2.choices[(q2.correctIndex+1)%4], exact:true}).check();
    await page.getByRole("button", {name:"Question 1, answered, flagged", exact:true}).click();
    assert.equal(await page.getByRole("radio", {name:q1.choices[q1.correctIndex], exact:true}).isChecked(),true);
    await page.getByRole("button", {name:"Submit mock", exact:true}).click();
    await page.getByRole("button", {name:"Keep working"}).click();
    await page.getByRole("button", {name:"Submit mock", exact:true}).click();
    await page.getByRole("button", {name:"Confirm submission"}).click();
    await page.getByRole("heading", {name:"Mock exam complete"}).waitFor();
    assert.match(await page.locator(".academy-result").innerText(),/1 \/ 20 correct/);
    assert.equal(await page.locator(".academy-mock-review").count(),19);
    await page.getByLabel("Show incorrect or unanswered only").uncheck();
    assert.equal(await page.locator(".academy-mock-review").count(),20);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Mock result overflow " + width);
    await page.reload();
    await page.getByRole("heading", {name:"Study readiness dashboard"}).waitFor();
    assert.match(await page.locator(".academy-history").innerText(),/1\/20 correct/);
    assert.match(await page.locator(".academy-progress-stats").innerText(),/0 \/ 100/);
    await page.getByRole("button", {name:"Start timed mock"}).click();
    await page.clock.fastForward(31*60*1000);
    await page.getByRole("heading", {name:"Time expired — mock submitted"}).waitFor();
    assert.match(await page.locator(".academy-result").innerText(),/0 \/ 20 correct/);
    assert.equal(await page.locator(".academy-history li").count(),2);
    await page.getByRole("button", {name:"Reset mock history"}).click();
    await page.getByRole("button", {name:"Clear mock history"}).click();
    assert.equal(await page.locator(".academy-history li").count(),0);
    assert.deepEqual(errors, []);
    await context.close();
    console.log("Academy navigation, roadmap, quiz, flashcards, mock exams, progress, reload and layout passed: " + width);
  }
} finally {
  await browser?.close();
  if (server.pid) { try { process.kill(-server.pid, "SIGTERM"); } catch { /* server already exited */ } }
}
