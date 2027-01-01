// Editorial content is deliberately separate from the automated Updates feed.
// Dates distinguish Microsoft's announcement from SecRole's publication/review.
export const announcementIndex = {
  id: "announcements", path: "/announcements", kind: "announcement-index",
  status: "published", title: "Microsoft Security & Identity Announcements",
  description: "Understand major Microsoft security, identity and AI releases, their enterprise impact, availability and practical governance considerations.",
  lastModified: "2026-12-31", priority: 0.9, changeFrequency: "weekly",
};

const articles = [
  {
    "slug": "microsoft-perception-vulnerability-shielding-nodejs",
    "title": "Microsoft Perception: vulnerability shielding for Node.js exposure",
    "category": "Security operations",
    "availability": "Public preview; eligible Perception customers",
    "announced": "2026-12-30",
    "published": "2026-12-31",
    "lastModified": "2026-12-31",
    "description": "Microsoft announces December 31 preview coverage for a critical Node.js vulnerability, using the Risk Reduction Agent to propose temporary, approval-controlled protections on eligible Windows Server devices.",
    "what": "On December 30, Microsoft announced that vulnerability shielding for CVE-2026-143945, a Node.js vulnerability, would become available starting December 31. This expands a previously documented preview scenario, rather than launching the Risk Reduction Agent itself. The agent evaluates device and workload telemetry to propose temporary restrictions while administrators prepare a permanent fix. Depending on the exposure, it can recommend network restrictions or limits on child-process creation. Enforcement requires approval.",
    "why": "Enterprise patching often requires application testing, owner coordination and a maintenance window. Temporary protections may reduce exposure during that interval without taking an entire workload offline. They do not eliminate the underlying vulnerability, and existing business traffic can still be affected.",
    "access": "Microsoft describes routine-time shielding as public preview at no additional feature charge for Perception customers. Access to Perception, the configured Risk Reduction Agent and eligible Defender for Endpoint-onboarded Windows Server devices is required; the preview caps shielding at 100 devices per tenant. Device telemetry and scenario eligibility determine coverage. Security Reader is required to run sessions; Security Administrator sets up the agent and Defender unified RBAC Approve hard actions permission is needed for approval. Tenant activation of the new scenario has not been independently verified.",
    "perspective": "SecRole recommends treating shielding as a time-limited compensating control with a named application owner, documented approval, validation and an explicit patch deadline. Review the agent identity's assigned permissions and device scope. Track excluded devices separately; a successful plan does not demonstrate complete coverage.",
    "test": "In an eligible non-production tenant, select an already detected eligible exposure under Perception > Playbooks > Reduce exposure risk. Review the proposed controls, excluded devices, permissions and potential service impact before any approval. If authorized, use only a disposable server to validate connectivity and rollback. Patch promptly and verify the temporary controls are removed. Do not introduce a vulnerability or attempt exploitation just to test this workflow.",
    "sources": [
      {
        "label": "Microsoft Security Blog: December 30 threat intelligence and shielding availability",
        "url": "https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/"
      },
      {
        "label": "Microsoft Learn: Routine-time vulnerability shielding (preview)",
        "url": "https://learn.microsoft.com/en-us/security/agentic-security/routine-time-vulnerability-shielding"
      },
      {
        "label": "Microsoft Learn: Risk Reduction Agent permissions and prerequisites",
        "url": "https://learn.microsoft.com/security/agentic-security/risk-reduction-agent"
      }
    ],
    "related": [
      "/announcements/microsoft-perception-agentic-security",
      "/announcements/microsoft-defender-sochealth-automation-monitoring",
      "/role-governance/custom-roles-and-scope"
    ]
  },
  {
    "slug": "microsoft-defender-sochealth-automation-monitoring",
    "title": "Microsoft Defender SOCHealth: monitoring security automation and agent actions",
    "category": "Security operations",
    "availability": "Preview",
    "announced": "2026-12-24",
    "published": "2026-12-24",
    "lastModified": "2026-12-24",
    "description": "Microsoft Defender introduces a health telemetry table for tracking automation outcomes, approval delays and integration failures, including supported agent-triggered actions.",
    "what": "Microsoft documented the new SOCHealth advanced hunting table in December 2026, with supporting guidance dated December 24. Its initial coverage is actions and playbooks executed as Defender actions, including those initiated by security agents, detection rules and automatic attack disruption. Records share an OperationId for each execution and describe progress, outcomes and reasons for failures.",
    "why": "When a security agent requests containment or a playbook calls an identity integration, an approval delay or authentication failure can leave a response unfinished. The new telemetry helps operations teams investigate those gaps and correlate the action with its recorded outcome rather than assuming that a requested action succeeded.",
    "access": "The table is in preview; an exact tenant rollout date and feature-specific licensing are not confirmed. It requires advanced hunting access, covers the entire eligible tenant, and retains records for 90 days without historical backfill. Government and sovereign clouds are excluded. Sentinel connector playbooks are tracked separately in SentinelHealth. Schema and behavior may change.",
    "perspective": "SecRole recommends assigning ownership for automation failures and reviewing who can access tenant-wide telemetry. An action result is not proof that the intended security state was achieved. Verify the target system independently, especially before retrying a timed-out identity action. Missing records do not establish that automation is healthy.",
    "test": "In an eligible non-production tenant, use a harmless Defender action against a disposable resource. Query SOCHealth by ResourceType DefenderAction and OperationId, compare the observed status with the target system, and inspect approval and failure records. Begin with read-only hunting and separately validate permissions before configuring custom detections.",
    "sources": [
      {
        "label": "Microsoft Learn: Defender XDR release notes",
        "url": "https://learn.microsoft.com/en-us/defender-xdr/whats-new"
      },
      {
        "label": "Microsoft Learn: SOCHealth overview",
        "url": "https://learn.microsoft.com/en-us/defender-xdr/sochealth-overview"
      },
      {
        "label": "Microsoft Learn: Monitor automation health",
        "url": "https://learn.microsoft.com/en-us/defender-xdr/sochealth-monitor-automation"
      },
      {
        "label": "Microsoft Learn: SOCHealth schema",
        "url": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-sochealth-table"
      }
    ],
    "related": [
      "/announcements/microsoft-perception-incident-remediation-agent",
      "/service-principals/security-review",
      "/service-principals/troubleshooting"
    ]
  },
  {
    slug: "microsoft-perception-incident-remediation-agent",
    title: "Microsoft Perception Incident Remediation Agent: from alert to action",
    category: "Security operations", availability: "Preview announced",
    announced: "2026-12-21",
    description: "Microsoft is introducing an agent that helps security teams investigate and respond to compromised identities, starting with service principals.",
    what: "The Incident Remediation Agent uses incident context to help security teams identify appropriate containment and remediation actions. Microsoft's initial preview scenario focuses on compromised service principals—the application identities that often have access to critical systems. It can help move a response from investigation toward supported, approved actions.",
    why: "A compromised application identity can affect multiple applications and business processes. Incident response is often slowed by coordination between the security operations center, application owners and identity teams. A guided response could reduce that handoff time, but an inappropriate containment action can also interrupt business services.",
    access: "Microsoft announced preview availability beginning December 22, 2026. Confirm tenant eligibility, supported actions and approval settings before relying on it.",
    perspective: "Treat this as a change-management capability, not just another detection tool. Identity teams should define who can approve containment, how to identify dependencies, and how to recover if a critical application stops working. The agent should complement, not replace, that ownership model.",
    test: "Use a non-production tenant and a disposable test application. Review the proposed response, approval trail and recovery procedure before permitting any change. Record what the agent recommends versus what it actually executes.",
    sources: [{ label: "Microsoft Security Blog: new agentic defenses", url: "https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/" }],
    related: ["/service-principals/security-review", "/service-principals/credential-lifecycle"],
  },
  {
    slug: "microsoft-perception-mcp-server",
    title: "Microsoft Perception MCP server brings security workflows to AI tools",
    category: "AI security", availability: "Generally available",
    announced: "2026-12-16",
    description: "Microsoft's Perception MCP server connects agentic security capabilities to supported development and AI workflows.",
    what: "Model Context Protocol, or MCP, is a way for AI applications to connect to external tools and data. Microsoft's Perception MCP server brings supported security workflows into compatible clients, including GitHub Copilot CLI, VS Code and Microsoft Foundry.",
    why: "Teams could investigate or work with security context from familiar tools rather than repeatedly moving between consoles. For leaders, this creates an opportunity to streamline workflows and an obligation to govern who can access sensitive security information and invoke actions.",
    access: "Microsoft announced general availability of the MCP server on December 16, 2026. Availability of individual Perception capabilities, client configuration and permissions may differ.",
    perspective: "An AI client should not inherit broad administrative power simply because it is convenient. Treat an MCP connection as another privileged integration: review its identity, scope, tool authorization and logging. Keep high-impact actions behind explicit approval.",
    test: "Connect an approved test client in a lab with narrowly scoped credentials. Start with a read-only workflow and check what data reaches the client and what activity is recorded.",
    sources: [{ label: "Microsoft Perception Blog: MCP server announcement", url: "https://techcommunity.microsoft.com/blog/perception-blog/extend-agentic-security-into-your-workflows-with-the-new-microsoft-perception-mc/4582081" }],
    related: ["/service-principals/permissions-and-consent", "/role-governance/custom-roles-and-scope"],
  },
  {
    slug: "microsoft-perception-agentic-security",
    title: "Microsoft Perception: what agentic security means for enterprise teams",
    category: "AI security", availability: "Product overview",
    announced: "2026-11-17",
    description: "Explore Microsoft's coordinated approach to AI-assisted security testing, defense and improvement, and what it means for enterprise governance.",
    what: "Microsoft Perception brings together agents that help security teams assess exposure, respond to threats and improve defenses. Microsoft describes coordinated red, blue and green teams, with workflows that can include human approval for critical actions and records of agent activity.",
    why: "Security teams often use separate tools and processes for finding weaknesses, addressing incidents and validating controls. Coordinating these functions may help teams work faster and prioritize issues with greater context.",
    access: "Microsoft highlighted Perception at Ignite 2026. Availability varies by individual capability and tenant; the product overview should not be read as confirmation that every agent or playbook is available.",
    perspective: "The important question is not whether security agents can act, but under whose authority they act. Establish responsibility for approving changes, reviewing agent access, preserving evidence and deciding when automation must stop. This is an identity governance challenge as much as a security operations opportunity.",
    test: "Map one existing security workflow into discovery, recommendation, approval and execution stages. Identify which stages could benefit from automation and which require explicit human review.",
    sources: [
      { label: "Microsoft Perception product overview", url: "https://www.microsoft.com/en-us/security/business/microsoft-perception-agentic-system" },
      { label: "Microsoft Perception Blog: Ignite 2026", url: "https://techcommunity.microsoft.com/blog/perception-blog/whats-new-with-microsoft-perception-at-ignite-2026/4571834" },
    ],
    related: ["/role-governance", "/service-principals"],
  },
  {
    slug: "microsoft-identity-risk-reduction-agent",
    title: "Identity Risk Reduction Agent: using AI to reduce identity exposure",
    category: "Identity governance", availability: "Limited preview",
    description: "Microsoft's Identity Risk Reduction Agent helps identify opportunities to reduce human identity risk through stronger authentication and access policies.",
    what: "Microsoft's Identity Risk Reduction Agent examines identity-related risk and recommends improvements to Microsoft Entra controls, including stronger authentication and Conditional Access. Its documented focus includes human users and exposure to phishing-related attack paths.",
    why: "Identity teams may already have risk signals and policy reports, yet it takes time to translate them into prioritized changes. An agent that helps organize those findings could make remediation planning easier to explain and assign.",
    access: "Microsoft Learn describes this capability as a limited preview. Verify eligibility and current scope before planning a rollout. Recommendations should not be treated as automatically implemented policy changes.",
    perspective: "A useful recommendation is not necessarily a safe production change. Identity architects should review affected populations, legitimate exceptions and application compatibility, and establish a staged deployment plan. Do not assume the agent covers service principals or all workload identities.",
    test: "Review recommendations in an eligible lab tenant. Compare suggested controls with your existing authentication and Conditional Access baseline, document exceptions and validate impact before approving any production policy change.",
    sources: [{ label: "Microsoft Learn: Identity Risk Reduction Agent", url: "https://learn.microsoft.com/en-us/security/agentic-security/identity-risk-reduction-agent" }],
    related: ["/role-governance", "/service-principals/mfa-service-account-migration"],
  },
  {
    slug: "microsoft-entra-agent-id",
    title: "Microsoft Entra Agent ID: governing AI agents as identities",
    category: "Identity governance", availability: "Generally available; some features in preview",
    description: "Microsoft Entra Agent ID introduces dedicated identity capabilities for AI agents and a new governance challenge for enterprise identity teams.",
    what: "Entra Agent ID provides identity capabilities designed for AI agents. Rather than treating every agent solely as a conventional application, organizations can use dedicated agent identity constructs and assign accountable people such as sponsors and owners.",
    why: "As AI agents operate across business applications, identity teams need to understand which agent is performing an action, what access it has and who is accountable. These are familiar concerns from service account and application governance, applied to a new type of actor.",
    access: "Microsoft documents general availability of core Agent ID capabilities, with certain capabilities such as dynamic risk and local agent authentication in preview. Confirm feature-specific availability and tenant requirements in Microsoft Learn.",
    perspective: "Apply the lessons learned from service account governance early: inventory, accountable ownership, purpose, least privilege, review and retirement. Agent-specific identity features are valuable only if they are part of an enforceable lifecycle.",
    test: "Register a test agent in an eligible development environment, assign accountable ownership, grant only necessary access, and verify how its activity and lifecycle can be reviewed.",
    sources: [{ label: "Microsoft Learn: What's new in Microsoft Entra Agent ID", url: "https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id" }],
    related: ["/service-principals", "/role-governance/privileged-identity-management"],
  },
];

export const announcements = articles.map((article) => ({
  ...article, id: article.slug, path: `/announcements/${article.slug}`,
  parentId: announcementIndex.id, kind: "announcement-article", status: "published",
  published: article.published || "2026-12-22", lastModified: article.lastModified || "2026-12-22", changeFrequency: "monthly", priority: 0.8,
})).sort((a, b) => (b.announced || "").localeCompare(a.announced || "") || a.title.localeCompare(b.title));

export const announcementPages = [announcementIndex, ...announcements];
export const announcementCategories = [...new Set(announcements.map((a) => a.category))].sort();

export function filterAnnouncements(query = "", category = "") {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return announcements.filter((a) => (!category || a.category === category) &&
    terms.every((term) => [a.title, a.description, a.category, a.availability].join(" ").toLowerCase().includes(term)));
}

export function announcementSchema(page) {
  const url = "https://www.secrole.com" + page.path;
  const common = { "@context": "https://schema.org", description: page.description, url, inLanguage: "en-US", dateModified: page.lastModified };
  if (page.kind === "announcement-index") return { ...common, "@type": "CollectionPage", name: page.title };
  const organization = { "@type": "Organization", name: "SecRole", url: "https://www.secrole.com" };
  return { ...common, "@type": "Article", headline: page.title, datePublished: page.published,
    author: organization, publisher: organization, mainEntityOfPage: url, citation: page.sources.map((source) => source.url) };
}
