# SecRole repository instructions

Read [docs/ROADMAP.md](docs/ROADMAP.md), [docs/KNOWLEDGE_ARCHITECTURE.md](docs/KNOWLEDGE_ARCHITECTURE.md) and any feature-specific guidance before changing published content. Preserve established routes and independent review; do not merge or publish on behalf of Omar without explicit authorization for the specific work.

## SEO and AI discoverability: definition of done

For every new or substantially updated public content page:

- Define its distinct search intent and useful reader outcome; do not create thin keyword variations or duplicate existing guides.
- Provide a descriptive H1, unique title and description, stable canonical URL, appropriate social metadata and truthful page-level structured data through existing page metadata and route registry conventions.
- Ensure meaningful content is present in public HTML, and use accessible, descriptive standard links from relevant hubs and sibling guides, tools and role pages. Preserve existing direct routes and avoid broken links.
- Include original, practical content; cite current primary Microsoft documentation for platform facts, show truthful publication/review dates, licensing and visibility limits, and distinguish tested evidence from proposed scenarios.
- Include only finished published routes in generated sitemap and public indexes; preserve robots/indexing policy. Regenerate robots, sitemap, llms.txt and static entrypoints via the existing build. Treat llms.txt as supplemental discovery, not a guarantee of inclusion or rankings.
- Run the relevant regression tests, route/metadata checks, build, and mobile/desktop browser checks; verify direct loading, crawlable content, canonical, structured data and relevant links. Review Vercel preview for site changes before merge.
- After publication check production URL and deployment, sitemap and Google Search Console URL inspection/indexing where access exists. Record actual pass/fail/pending status; do not claim indexing, citations or ranking from code alone.
- Maintain accessibility, performance and clear content over SEO filler. Review Search Console trends weekly when access is available; do not create a new recurring automation without instruction.

For Academy labs follow the safety, real evidence, licensing and privacy requirements in the roadmap. No employer or production directory access; no provisioning, subscription purchases, DNS changes or administrative actions merely because a lab is planned. Never publish real credentials, secrets, tokens or unredacted sensitive screenshots. Preserve the normal approval workflow.
