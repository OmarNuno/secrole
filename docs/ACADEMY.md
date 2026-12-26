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

Planned phases: reviewed original question bank, flashcards and practice
assessments, optional local progress tracking, additional certifications
(SC-900 and SC-100), then evaluate accounts and optional paid features.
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
