// Reuse the CI browser tooling; no tenant or third-party authentication.
import assert from "node:assert/strict";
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
    assert.deepEqual(errors, []);
    await context.close();
    console.log("Academy navigation, roadmap, canonical, anchors, reload and layout passed: " + width);
  }
} finally {
  await browser?.close();
  if (server.pid) { try { process.kill(-server.pid, "SIGTERM"); } catch { /* server already exited */ } }
}
