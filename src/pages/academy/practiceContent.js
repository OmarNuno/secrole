import { createElement as h } from "react";
import { sc300 } from "../../data/academy.js";
import { sc300Questions } from "../../data/sc300Questions.js";

// Shared prerenderable intro; the client supplies interactive controls.
export function PracticeContent({ controls = null }) {
  return h("div", { className: "academy-wrap academy-practice" },
    h("nav", { className: "academy-crumb", "aria-label": "Breadcrumb" },
      h("a", { href: "/academy" }, "SecRole Academy"), " / ",
      h("a", { href: "/academy/sc-300" }, "SC-300"), " / Practice"),
    h("header", { className: "academy-hero" },
      h("span", { className: "academy-chip" }, "SC-300 · Practice center"),
      h("h1", null, "SC-300 practice center"),
      h("p", null, sc300Questions.length + " original questions across the four exam domains. Practice at your own pace, explore answer explanations and review the Microsoft sources."),
      h("div", { className: "academy-actions" }, h("a", { href: "/academy/sc-300/mock-exam", className: "academy-secondary" }, "Timed mock exams & study readiness →")),
      h("p", { className: "academy-note" }, "Independent study material, not real Microsoft exam questions or an official exam simulator. No pass guarantee.")),
    controls || h("section", { className: "academy-panel" },
      h("h2", null, "Choose your study domain"),
      h("ul", { className: "academy-resource-list" }, ...sc300.domains.map(d =>
        h("li", { key: d.id }, h("a", { href: "/academy/sc-300#" + d.id }, d.title + " — 25 practice questions")))),
      h("p", null, "Enable JavaScript to practice, review flashcards and save progress on this browser. The study roadmap is available without JavaScript.")),
    h("footer", null, h("p", { className: "academy-note" },
      "Built against the English exam outline effective October 28, 2026. Original educational material; Microsoft may update its objectives. "),
      h("a", { href: sc300.studyGuideUrl }, "Official exam outline"), " · ",
      h("a", { href: "/academy/sc-300#study-plan" }, "Back to the four-week plan")));
}
