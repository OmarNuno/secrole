import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { announcements, announcementIndex, announcementSchema, filterAnnouncements } from "../src/data/announcements.js";
import { publishedPages } from "../src/data/sitePages.js";
import { AnnouncementIndexContent, AnnouncementArticleContent } from "../src/pages/announcementContent.js";

test("announcements have unique stable routes, complete original editorial sections and official sources", () => {
  assert.ok(announcements.length >= 5);
  assert.equal(new Set(announcements.map((a) => a.slug)).size, announcements.length);
  assert.equal(new Set(publishedPages.map((p) => p.path)).size, publishedPages.length);
  for (const a of announcements) {
    assert.match(a.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const field of ["title", "category", "availability", "description", "what", "why", "access", "perspective", "test"]) assert.ok(a[field]?.trim(), field);
    for (const date of [a.published, a.lastModified, ...(a.announced ? [a.announced] : [])]) {
      assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
    }
    assert.ok(a.published <= a.lastModified);
    if (a.announced) assert.ok(a.announced <= a.lastModified);
    assert.ok(a.sources.length);
    for (const source of a.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, "https:");
      assert.ok(["www.microsoft.com", "learn.microsoft.com", "techcommunity.microsoft.com"].includes(url.hostname));
    }
    assert.ok(a.related.every((path) => publishedPages.some((page) => page.path === path)));
    assert.ok(publishedPages.includes(a));
    const schema = announcementSchema(a);
    assert.equal(schema["@type"], "Article");
    assert.equal(schema.datePublished, a.published);
    assert.equal(schema.mainEntityOfPage, "https://www.secrole.com" + a.path);
  }
  assert.equal(announcementSchema(announcementIndex)["@type"], "CollectionPage");
});

test("search and category filters can combine and return empty results", () => {
  assert.equal(filterAnnouncements().length, announcements.length);
  assert.equal(filterAnnouncements("INCIDENT remediation").length, 1);
  assert.ok(filterAnnouncements("", "Identity governance").every((a) => a.category === "Identity governance"));
  assert.equal(filterAnnouncements("incident", "Identity governance").length, 0);
  assert.equal(filterAnnouncements("nonexistent-topic").length, 0);
});

test("HTML without JavaScript contains discovery links, full articles and official sources", () => {
  const index = renderToStaticMarkup(createElement(AnnouncementIndexContent));
  assert.match(index, /<h1>Security &amp; identity announcements<\/h1>/);
  for (const a of announcements) {
    assert.ok(index.includes('href="' + a.path + '"'));
    const html = renderToStaticMarkup(createElement(AnnouncementArticleContent, { article: a }));
    assert.match(html, /<h2>SecRole Perspective<\/h2>/);
    assert.match(html, /<h2>What to test<\/h2>/);
    assert.match(html, /<h2>Availability<\/h2>/);
    for (const source of a.sources) assert.ok(html.includes(source.url));
  }
});

// New articles must not overwrite the publication dates of the launch articles.
test("announcement dates are preserved across editorial batches", () => {
  const launch = announcements.find((a) => a.slug === "microsoft-entra-agent-id");
  const newArticle = announcements.find((a) => a.slug === "microsoft-exposure-graph-ai-business-roles");
  assert.equal(launch.published, "2026-12-22");
  assert.equal(newArticle.published, "2026-12-23");
  assert.ok(newArticle.lastModified >= newArticle.published);
  assert.ok(announcementIndex.lastModified >= newArticle.lastModified);
});
