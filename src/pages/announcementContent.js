// Shared, dependency-free-of-browser rendering used by React and the postbuild
// generator so search engines and no-JavaScript readers receive real content.
import { createElement as h } from "react";
import { announcementIndex, announcements } from "../data/announcements.js";
import { getSitePage, publishedPages } from "../data/sitePages.js";

const dateText = (date) => new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(date));
const time = (date) => h("time", { dateTime: date }, dateText(date));
const section = (heading, body, className) => h("section", { className }, h("h2", null, heading), h("p", null, body));
const badges = (article) => h("div", { className: "ann-badges" },
  h("span", { className: "ann-category" }, article.category),
  h("span", { className: "ann-status" }, article.availability));

export function AnnouncementIndexContent({ articles = announcements, controls = null }) {
  return h("div", { className: "ann-wrap" },
    h("header", { className: "ann-hero" },
      h("h1", null, "Security & identity announcements"),
      h("p", null, announcementIndex.description),
      h("p", { className: "ann-muted" }, "For role and permission changes, see ", h("a", { href: "/updates" }, "Updates"), ".")
    ),
    controls,
    h("div", { className: "ann-grid", "aria-live": "polite" },
      articles.length ? articles.map((article) => h("article", { className: "ann-card", key: article.slug },
        badges(article),
        h("h2", null, h("a", { href: article.path }, article.title)),
        h("p", null, article.description),
        h("div", { className: "ann-foot" }, h("span", null, article.announced ? "Announced " : "Reviewed ", time(article.announced || article.lastModified)), h("a", { href: article.path, "aria-label": "Read " + article.title }, "Read analysis →"))
      )) : h("p", null, "No announcements match your search.")
    ),
    h("p", { className: "ann-muted ann-note" }, "Independent SecRole analysis, based on official sources. Availability may vary by tenant, region and licensing.")
  );
}

export function AnnouncementArticleContent({ article }) {
  const relatedArticles = announcements.filter((item) => item.slug !== article.slug && item.category === article.category);
  return h("div", { className: "ann-wrap ann-detail" },
    h("nav", { "aria-label": "Breadcrumb", className: "ann-breadcrumb" }, h("a", { href: "/" }, "SecRole"), " / ", h("a", { href: "/announcements" }, "Announcements")),
    h("article", null,
      h("header", { className: "ann-hero" },
        badges(article), h("h1", null, article.title), h("p", null, article.description),
        h("div", { className: "ann-dates" }, article.announced && h("span", null, "Microsoft announcement: ", time(article.announced)),
          h("span", null, "Published: ", time(article.published)), h("span", null, "Reviewed: ", time(article.lastModified)))
      ),
      section("What was announced", article.what),
      section("Why it matters", article.why),
      section("Availability", article.access),
      section("SecRole Perspective", article.perspective, "ann-perspective"),
      section("What to test", article.test),
      h("section", null, h("h2", null, "Official Microsoft sources"),
        h("ul", null, article.sources.map((source) => h("li", { key: source.url }, h("a", { href: source.url, target: "_blank", rel: "noopener noreferrer" }, source.label))))),
      h("section", null, h("h2", null, "Related SecRole resources"),
        h("ul", null, article.related.map((path) => {
          const page = publishedPages.find((item) => item.path === path);
          return h("li", { key: path }, h("a", { href: path }, getSitePage(page.id).title));
        }), relatedArticles.map((item) => h("li", { key: item.slug }, h("a", { href: item.path }, item.title)))),
        h("a", { href: "/announcements" }, "← All announcements")
      )
    )
  );
}
