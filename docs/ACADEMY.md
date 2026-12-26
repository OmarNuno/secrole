# SecRole Academy — phase 1 (December 25, 2026)

The free certification hub at /academy and first roadmap at /academy/sc-300
connect the current official English SC-300 outline (effective October 28,
2026) to practical independent scenarios and existing SecRole resources.
The four domains and weights were checked against the Microsoft study guide
and the certification page on December 25, 2026.

- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300
- https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/

Published content is maintained in src/data/academy.js and the shared static
and React rendering components under src/pages/academy/. The central route
registry generates discovery files and canonical metadata; the build also
pre-renders the Academy pages so the full roadmap is visible without JavaScript.
No Microsoft affiliation or pass guarantee is implied. Practice scenarios are
original and fictional, not actual exam questions.

The [product roadmap](ROADMAP.md) tracks subsequent phases, including the
interactive practice center (phase 2, shipped), timed mock exams and the
planned hands-on Entra lab series, followed by additional certifications.
No login, payment, database, live tenant access or automatic publishing is
introduced in phase 1. Update official objectives, review date and content
together when Microsoft changes the outline.

Validation: run npm test, npm run lint:role-drift, npm run build and the
PQC and Academy browser checks in Validate SecRole. Review the Vercel
preview before merging; no live tenant testing is required or claimed.

Local validation: 94/94 regression tests, role catalog validation (230 roles),
role-drift lint, changed JavaScript/JSX lint and production build passed. Full
repository lint still reports eight unrelated pre-existing errors in
api/chat.js, scripts/fetch-updates.js, scripts/validate-role-data.js and
ServicePrincipalsRoute.jsx; these are unchanged. Local Chromium launch was
blocked by the execution environment's socket restriction, so hosted
desktop/mobile smoke tests and Vercel preview are required before merge.

## Phase 2 — interactive SC-300 study (December 25, 2026)

Week labels and topic titles now link to their corresponding study sections;
each week has its own objectives, scenario link and domain-specific practice link.
The practice center at /academy/sc-300/practice includes 100 independently
written questions (25 per domain), shuffled questions and answers, selectable
session lengths, immediate explanations and Microsoft Learn references, and
flashcards. Equal question counts are for study balance, not the official exam
weighting. This is not an official practice assessment or coverage guarantee.

The latest graded outcome per question is saved in browser localStorage only,
with a missed-question filter and explicit reset. Flashcards do not change quiz
scores. No account, database, tracking API, tenant access or payment is added.
Progress does not sync across devices; storage loss removes it. Questions are
fictional and original, not exam dumps. Update references and answer explanations
when official Microsoft guidance changes.

Validation: 98 regression tests, role catalog validation, role-drift lint,
changed JavaScript/JSX lint, production build and local Chromium checks at
1440, 1100 and 390 pixels passed. Browser coverage includes week links, quiz
grading, explanations, reload persistence, missed-only flashcards, reset and
layout. Hosted CI and authenticated Vercel preview remain review gates.
