import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getSitePage, getPublishedChildPages } from "../src/data/sitePages.js";
test("PQC hub and threat guide are published, registered and routed", () => {
  const hub = getSitePage("post-quantum");
  const children = getPublishedChildPages(hub.id);
  assert.equal(hub.status, "published");
  assert.equal(children.length, 1);
  assert.equal(children[0].path, "/post-quantum/understanding-the-threat");
  const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
  for (const page of [hub, ...children]) assert.ok(app.includes('path="' + page.path + '"'));
});
test("PQC preserves evidence boundaries and links to the original guides", () => {
  const content = readFileSync(new URL("../src/pages/PostQuantum.jsx", import.meta.url), "utf8");
  for (const phrase of ["Inventory is not compliance.", "live lab validation remains pending", "ad-kerberos-encryption-review", "entra-app-certificate-crypto-review", "Unknown", "FIPS 203", "FIPS 204", "FIPS 205"]) assert.ok(content.includes(phrase), phrase);
});
