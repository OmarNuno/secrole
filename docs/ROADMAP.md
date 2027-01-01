# SecRole product roadmap

Last updated: 2026-12-31 (America/Los_Angeles). This is the internal planning source of truth, not a public launch commitment. Status changes require evidence; planned URLs must not enter the sitemap until their content is complete.

## Product direction

Build an independent identity governance, security intelligence and learning platform for IT administrators, engineers and architects. Keep the existing role reference, analyzer, advisor, knowledge library, announcements and updates useful. Prioritize practical tasks, original explanations, and primary Microsoft documentation rather than volume or exam dumps.

## Academy milestones

| Phase | Status | Deliverable |
| --- | --- | --- |
| 1 | Shipped (PR #34) | SC-300 roadmap and certification hub |
| 2 | Shipped (PR #35) | Weekly links, 100 original questions, quizzes, flashcards, local progress |
| 3 | Implemented in review branch; validation pending | Timed representative mock exams, missed/unattempted practice, personalized recommendations, readiness dashboard with transparent limitations; daily challenges and streaks remain future |
| Labs foundation | Planned, approved direction | Isolated Entra workforce tenant, fictional organization and documented setup; obtain Omar's approval before paid subscriptions or administrative changes |
| Hands-on labs | Planned | Numbered reproducible tutorials with real, redacted lab screenshots and evidence, appropriate licensing and SC-300 mapping |
| Expansion | Planned | SC-900 and SC-100 once SC-300 learning experience is stable; evaluate optional account sync, accessibility and clean monetization separately |

Practice and mock scores are not official Microsoft scaled scores or guarantees of passing. Keep current questions and browser-local progress compatible. Do not use actual exam questions or leaked exam content.

## SecRole Academy — Hands-On Labs

### Environment and cost decision

- Proposed fictional organization: MyLab Technologies; proposed domain: `entra.mylab.dev` or another owned, isolated domain approved by Omar. Confirm domain control, current verification and separation before adding DNS records; no mail routing or production DNS changes.
- Use a dedicated personal-project Microsoft Entra workforce tenant, never an employer tenant or any production directory. All users, groups, guests, apps and documents are fictional. Define repeatable seed and reset procedures with explicit confirmation for destructive actions; no real identities, data, passwords, tokens, secret values, private keys, MFA QR codes or sensitive identifiers in published screenshots or repositories.
- Start with Entra ID Free if eligible. Microsoft restricts creation of additional workforce tenants in free/trial accounts; verify current signup and tenant-creation path. Basic directory tasks and domain verification do not require premium licenses. No Azure compute or paid resources are needed for the cloud-only baseline.
- Planning budget: $0 incremental for free directory and an already-owned domain where eligible; P1 $7/user/month and P2 $10/user/month at the Microsoft US annual advertised rates reviewed December 25, 2026. Three P2 users would be $30/month equivalent ($360/year before taxes), scoped only to users required to be licensed. This is a planning estimate, not purchase authorization or a cap on all future labs. Verify current pricing, annual commitment, license scope, tenant availability, and any additional Governance, workload, Azure or hybrid costs before purchase. Licenses are required for all in-scope beneficiaries as applicable; do not assume one license unlocks lawful tenant-wide use.
- Developer sandbox is conditional on eligibility and permitted development use; avoid relying on its renewal for long-lived educational content. Consider it only after terms and intended use are confirmed.
- Secure from day one: separate daily and administrative identities, phishing-resistant MFA where applicable, two secured cloud-only emergency access accounts with independent recovery paths, least privilege, log review and tested recovery. Avoid dangerous tenant-wide policy changes before testing recovery; use narrow test scopes and report-only Conditional Access when appropriate.
- Later hybrid track: separate Active Directory guest VMs on VELOTEK-SRV01/Proxmox, with distinct lab network, controlled DNS, and no employer or production connectivity. Verify Windows Server licensing/evaluation terms, VM capacity, synchronization prerequisites, and any costs before use. No infrastructure setup is authorized by this roadmap.

### Ordered lab backlog

| Lab | Topic / learning objective | Initial license planning |
| --- | --- | --- |
| 001 | Create the isolated Entra workforce tenant | Free if eligible; confirm signup |
| 002 | Add and verify a custom domain using DNS TXT | Free |
| 003 | Create cloud-only users and UPNs | Free |
| 004 | Create security groups and membership | Free for basic groups |
| 005 | Assign least-privileged built-in administrative roles | Free for basic assignments |
| 006 | Configure authentication methods and MFA | Free/basic security defaults; premium policy features separate |
| 007 | Invite and manage B2B guest users | Verify External ID limits and applicable licenses |
| 008 | Create an application registration and inspect identifiers | Free for basic registration |
| 009 | Understand enterprise applications and service principals | Free for basic objects; verify feature scope |
| 010 | Connect to Microsoft Graph PowerShell with least read permissions | Free/basic reads; verify each permission |
| 011 | Configure and test scoped Conditional Access | P1 or qualifying equivalent |
| 012 | Configure and test PIM eligibility, activation and expiry | P2 or appropriate Governance |
| 013 | Perform access reviews | P2 or Governance depending on scenario |
| 014 | Investigate sign-ins and audit records | Verify retention and feature-specific licensing |
| 015 | Isolated hybrid AD/Entra identity scenario | Confirm OS/evaluation, hardware and sync licensing |

All lab numbers are planned, not yet executed. First publish only the complete lab foundation and independently verified Labs 001–002. Then build and review one task at a time. Secure recovery baseline is a prerequisite to even the early labs, not deferred until Lab 006.

### Lesson quality and evidence

Each lab includes purpose, prerequisite configuration, licensing and permissions, time estimate if tested, step-by-step original instructions, annotated real lab screenshots with accessible text, expected outcome, confirmation of actual validation, cleanup/rollback and common problems. Clearly distinguish changes from read-only commands, prerequisites from optional features, and lab evidence from general platform claims. Include official Microsoft references and reviewed date, related SecRole role/guide links and relevant SC-300 objectives. Store only sanitized evidence. Do not publish a placeholder, fabricate a screenshot, or claim lab validation before Omar confirms the actual results.

Proposed stable public routes are `/academy/labs`, `/academy/labs/create-entra-tenant` and `/academy/labs/add-custom-domain`, followed by task-specific slugs when ready. Keep them internal/planned until fully reviewed and tested.

A lab can seed a ShellWePlay read-only companion report, an IT Backroom discussion, an original video walkthrough and an X post. Keep these as separate project deliverables; no cross-repository changes or automatic publishing are authorized by this roadmap.

### Interactive Entra lab exercises — planned, approved direction (2026-12-31)

Complement the real-tenant walkthroughs with guided, browser-based exercises that learners can actually perform. Static screenshots and documentation remain useful reference material, but should not be the only way to learn a task.

- Begin with a clearly labeled simulated sandbox using fictional identities and locally resettable data. Use an original SecRole interface with realistic concepts, not a pixel-for-pixel reproduction of Microsoft Entra. No live tenant credentials, API calls, or administrative permissions are required for the simulated track.
- Provide a short objective, scenario, interactive steps, meaningful feedback, hints, and a completion check. Let learners retry or reset without affecting a real tenant. Distinguish simulated outcomes from actual Microsoft behavior and link to official documentation and the corresponding verified real-tenant lab.
- Suggested first pilot: create a fictional user, add the user to a security group, then identify or assign the appropriate least-privileged role in the simulation. Later candidates: application registration versus service principal, authentication methods, scoped Conditional Access, and PIM workflows; model licensing and scope limits accurately.
- Pair interactive practice with real, sanitized screenshots and optional short video walkthroughs. Reuse the same research for SecRole in 180 Seconds, The Identity Room, The IT Backroom and X posts where appropriate; keep media deliverables and approvals separate.
- Evaluate the simplest reusable implementation first. A future isolated live-tenant track may validate real behavior, but is a separate gated phase requiring the existing tenant, licensing, security and explicit administrative approval requirements above.
- Pilot acceptance: mobile and desktop usability, keyboard accessibility, no live Microsoft requests or sensitive data, accurate task-state validation, working reset/retry, clear simulated-versus-real labeling, and mapping to SC-300 objectives. Keep the experience concise and practical.

Status: roadmap only. No implementation, tenant provisioning, paid service, public route or automated publishing is approved by this note.

## Permanent SEO and AI discoverability

Apply the root [AGENTS.md](../AGENTS.md) content definition of done to every public content PR: choose a real search intent, use unique canonical metadata and crawlable meaningful links, render useful HTML, maintain sitemap/discovery files and structured data, and verify mobile usability and production/indexing status. Keep topics distinct, not thin duplicates. Link Academy, knowledge, role catalog, tools and announcements where genuinely useful. Maintain truthful dates, primary references, accessibility, and original enterprise context. `llms.txt` is supplemental; it is not a ranking or AI citation guarantee. Keep indexing checks explicit when Search Console is unavailable. Review Search Console impressions, clicks, indexed pages and emerging queries weekly when access is available; no automation is created by this document.

## Other existing program tracks

- Role catalog and drift: maintain accurate Entra/Purview permissions and comparison tools; review proposed changes before merge.
- Editorial: maintain /announcements and the separate /updates feed; use [editorial workflow](ANNOUNCEMENTS_EDITORIAL_WORKFLOW.md).
- Knowledge: extend task-specific clusters using [knowledge architecture](KNOWLEDGE_ARCHITECTURE.md).
- Post-quantum identity readiness: continue the evidence-driven Discover–Assess–Prepare track; coordinate with ShellWePlay without duplication.

## Primary references

- Tenant creation: https://learn.microsoft.com/en-us/entra/fundamentals/create-new-tenant
- Domain verification: https://learn.microsoft.com/en-us/entra/fundamentals/add-custom-domain
- Entra licensing: https://learn.microsoft.com/en-us/entra/fundamentals/licensing
- Entra pricing: https://www.microsoft.com/en-us/security/microsoft-entra-pricing
- Emergency access: https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- Developer eligibility: https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program-faq
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google generative search guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Next action: review the roadmap PR, then collaborate on the tenant signup and security baseline with Omar. No tenant, subscription, DNS, code routes, automation or deployment configuration has been created by this planning change.
