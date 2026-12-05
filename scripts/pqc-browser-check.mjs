// Run against the built SPA; install browser tooling outside the app dependency tree.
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
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 1100, height: 800 }]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base + "/");
    if (viewport.width < 1100) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    }
    await page.getByRole("link", { name: "Post-Quantum", exact: true }).filter({ visible: true }).click();
    await page.getByRole("heading", { name: "Post-Quantum Identity Readiness", exact: true }).waitFor();
    assert.equal(await page.getByRole("link", { name: /AD Kerberos encryption configuration review/ }).getAttribute("href"), "https://www.shellweplay.com/scripts/ad-kerberos-encryption-review");
    assert.equal(await page.getByRole("link", { name: /Entra application public certificate cryptography review/ }).getAttribute("href"), "https://www.shellweplay.com/scripts/entra-app-certificate-crypto-review");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Hub overflow " + viewport.width);
    await page.getByRole("link", { name: /Understand what changed/ }).click();
    await page.getByRole("heading", { name: "The Quantum Challenge", exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Guide overflow " + viewport.width);
    await page.reload();
    await page.getByRole("heading", { name: "The Quantum Challenge", exact: true }).waitFor();
    assert.deepEqual(errors, []);
    await context.close();
    console.log("PQC navigation, guide links, direct reload and layout passed: " + viewport.width);
  }
} finally {
  await browser?.close();
  if (server.pid) { try { process.kill(-server.pid, "SIGTERM"); } catch { /* server already exited */ } }
}
