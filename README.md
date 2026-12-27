# SecRole

**Microsoft Entra ID and Microsoft Purview role, identity, permission, and least-privilege intelligence for IT administrators and security engineers.**

Live site: [secrole.com](https://www.secrole.com)

## What SecRole provides

- Searchable Microsoft Entra and Microsoft Purview role reference
- Risk, permission, and least-privilege guidance
- Role overlap analysis
- AI-assisted role investigation
- Microsoft identity and security updates sourced from official Microsoft material
- Practical knowledge references for workload identities, permissions, governance, and troubleshooting

## Current routes

| Route | Purpose |
|---|---|
| `/` | Entra and Purview role library |
| `/analyzer` | Role overlap analyzer |
| `/advisor` | AI role advisor |
| `/service-principals` | Application object and service principal reference |
| `/updates` | Entra and Purview update feed |
| `/academy` | SecRole Academy certification hub |
| `/academy/sc-300` | SC-300 exam study roadmap and practical scenarios |
| `/academy/sc-300/practice` | 100 original questions, quizzes, flashcards and local progress |
| `/academy/sc-300/mock-exam` | Timed practice exams, domain results and study recommendations |

## Technology

- React 19
- Vite 8
- React Router
- Plain JavaScript and JSX
- CSS custom properties with light and dark themes
- Vercel deployment
- GitHub Actions for Microsoft update collection and role-drift review

## Local development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` also:

1. Validates the published route registry.
2. Generates `robots.txt`, `sitemap.xml`, and `llms.txt`.
3. Creates route-specific HTML entrypoints for published knowledge pages so their title, description, canonical URL, social metadata, and article schema are present before React loads.

## Knowledge and SEO architecture

Published and planned pages are registered in `src/data/sitePages.js`. Planned routes are intentionally excluded from generated discovery files until the content is complete.

Knowledge content follows a hub-and-spoke model: a complete hub answers the core question, while dedicated child guides expand procedures, decision trees, screenshots, and reusable scripts. See [`docs/KNOWLEDGE_ARCHITECTURE.md`](docs/KNOWLEDGE_ARCHITECTURE.md).

## Product roadmap

See [the SecRole roadmap](docs/ROADMAP.md) for Academy milestones, the hands-on Entra lab series, cost and security planning, and other program tracks. New public content follows the [SEO and AI discoverability definition of done](AGENTS.md).

## Source policy

Platform facts and API behavior should be grounded in primary Microsoft documentation. SecRole content should clearly distinguish:

- application objects from service principals
- stable application IDs from tenant-local object IDs
- requested permissions from granted permissions
- configuration from runtime evidence
- read-only investigation from state-changing remediation

Microsoft Learn and Microsoft Graph documentation remain the source of truth when platform behavior changes.

### Security and identity announcements

`/announcements` is an independent editorial hub for major Microsoft security, identity and AI releases. Articles have stable URLs, official source links, availability, a SecRole Perspective, safe test suggestions and searchable, pre-rendered content. It complements the existing `/updates` feed. See [the editorial workflow](docs/ANNOUNCEMENTS_EDITORIAL_WORKFLOW.md).
