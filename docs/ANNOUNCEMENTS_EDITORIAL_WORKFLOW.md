# SecRole security and identity announcements

Established December 22, 2026. This is independent editorial analysis, not a replacement for the automated /updates feed.

## Scope and audience

Major Microsoft Entra, Perception, Defender, Purview, AI agent identity and security workflow changes with a meaningful enterprise identity or security impact. Write for a mid-technical professional, PM, architect or IT director. Avoid daily noise and vendor marketing restatements.

## Intake and publication

1. Use the existing feature monitoring process as a discovery input (six-hour cadence). Verify the announcement against primary Microsoft sources before drafting.
2. Check `src/data/announcements.js` for duplicates by product, release and source. Update an existing article when availability changes; create another only if the development merits a distinct analysis. Preserve its slug and original publication date.
3. Confirm release date, preview/GA status, scope and caveats. Omit unknown release dates rather than assuming them; the reviewed date is not the announcement date.
4. Add a short original article (roughly 200–350 words): what was announced, why it matters, availability, SecRole Perspective, safe testing ideas, official links, related SecRole resources. Distinguish opinion from documented behavior. Do not claim hands-on testing unless performed. No confidential tenant or employer information.
5. Add the entry to the data module. Set publication and reviewed dates to the actual dates, and update the index lastModified on content changes. The route registry, sitemap, llms.txt and generated HTML derive from that data.
6. Run `npm run test`, `npm run lint`, `npm run build`; verify the full article renders at its direct URL and its metadata, canonical and source links are correct. Review desktop/mobile and light/dark in the preview where available.
7. Open a PR with source links, verification and availability notes. Request editorial review before merge. Do not publish an unreviewed article automatically.

## Future workflow

After the initial foundation is approved, consider a separate editorial intake queue that proposes draft PRs when monitoring detects an important release. Do not change the existing updates feed or feature-drop alert cadence; do not automatically merge without explicit authorization. Track meaningful releases rather than a page-count quota.
