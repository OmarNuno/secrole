import { createElement as h } from "react";
import { sc300 } from "../../data/academy.js";
import { mockFormats } from "../../data/academyMock.js";

export function MockContent({ controls = null }) {
  return h("div", { className: "academy-wrap academy-practice" },
    h("nav", { className: "academy-crumb", "aria-label": "Breadcrumb" },
      h("a", { href: "/academy" }, "SecRole Academy"), " / ",
      h("a", { href: "/academy/sc-300" }, "SC-300"), " / Mock exams"),
    h("header", { className: "academy-hero" },
      h("h1", null, "Free SC-300 timed practice exams"),
      h("p", null, "Test your Microsoft Entra identity knowledge with timed, randomized practice sessions. Review your answers after submission and plan your next study session from domain-level results."),
      h("p", { className: "academy-note" }, "Independent practice using the same 100 original questions as the practice center, not an official Microsoft exam or a prediction of passing.")),
    controls || h("section", { className: "academy-panel" },
      h("h2", null, "Choose a mock exam"),
      ...mockFormats.map(f => h("p", { key: f.id }, f.label + ": " + f.count + " questions in " + f.minutes + " minutes.")),
      h("p", null, "Enable JavaScript to start the timer, answer questions and see your results.")),
    h("section", { className: "academy-panel" },
      h("h2", null, "How the mock exams work"),
      h("p", null, "Questions are selected without duplicates across the four domains. Navigate between questions, change your answers before submission and review explanations afterward. Unanswered questions count as incorrect. The timer is a wall-clock deadline, even when the tab is in the background."),
      h("h3", null, "Domain distribution"),
      h("div", { className: "academy-mock-table" },
        h("table", null,
          h("thead", null, h("tr", null, h("th", {scope:"col"}, "Domain"), h("th", {scope:"col"}, "Official range"), ...mockFormats.map(f => h("th", {scope:"col", key:f.id}, f.count + " Q")))),
          h("tbody", null, ...sc300.domains.map((d,i) => h("tr", {key:d.id}, h("th", {scope:"row"}, d.title), h("td", null,d.weight), ...mockFormats.map(f => h("td", {key:f.id}, f.counts[i]))))))),
      h("p", null, "These practice formats and raw scores are SecRole's own, not Microsoft's exam length, scaled score or passing threshold. Repeated questions can inflate accuracy; review official objectives and use hands-on practice."),
      h("p", null, "Completed mock summaries are saved only in this browser, separately from practice answers. Reloading or leaving during an unfinished attempt discards it. No account is required."),
      h("div", {className:"academy-actions"},
        h("a", {href:"/academy/sc-300/practice",className:"academy-secondary"}, "Untimed questions and flashcards"),
        h("a", {href:"/academy/sc-300#study-plan",className:"academy-secondary"}, "Four-week study roadmap"),
        h("a", {href:sc300.studyGuideUrl,className:"academy-secondary"}, "Official Microsoft exam outline"))),
    h("footer", null, h("p", {className:"academy-note"}, "English exam outline effective October 28, 2026; reviewed December 26, 2026. Independent educational material.")));
}
