// Phase 1: original study roadmap mapped to Microsoft's English SC-300 outline.
// Keep dates and weights in sync with the official study guide, not exam dumps.
export const sc300 = {
  code: "SC-300",
  credential: "Identity and Access Administrator Associate",
  outlineDate: "2026-10-28",
  reviewed: "2026-12-25",
  certificationUrl: "https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/",
  studyGuideUrl: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300",
  domains: [
    {
      id: "user-identities", title: "User identity administration", weight: "20–25%",
      summary: "Understand the tenant and who can administer which identities, then follow users through their lifecycle.",
      topics: ["Tenant settings, built-in and custom roles, administrative units", "Users, groups, licensing and external identities", "Hybrid identity and synchronization"],
      exercise: "In a fictional mylab.dev tenant, map a help desk task to a narrowly scoped role. Explain why a directory role is not the same as an Azure resource role.",
      links: [
        { label: "Entra role governance", path: "/role-governance" },
        { label: "Custom roles and scope", path: "/role-governance/custom-roles-and-scope" },
        { label: "Role library", path: "/" },
      ],
    },
    {
      id: "authentication", title: "Authentication and access", weight: "25–30%",
      summary: "Separate proof of identity from authorization and learn how access decisions respond to risk and policy.",
      topics: ["Authentication methods, MFA, passkeys and password reset", "Conditional Access design and evaluation", "Identity Protection, risk and sign-in troubleshooting"],
      exercise: "Sketch a policy for a fictional finance app: who is targeted, what conditions apply, what grant controls are needed and how you would test safely before enforcement.",
      links: [
        { label: "Compare role permissions", path: "/analyzer" },
        { label: "MFA and automation migration", path: "/service-principals/mfa-service-account-migration" },
      ],
    },
    {
      id: "workload-identities", title: "Workload identities", weight: "20–25%",
      summary: "Know how applications authenticate, obtain permissions and access resources without relying on a human account.",
      topics: ["Application registrations, service principals and enterprise apps", "Delegated versus application permissions and consent", "Managed identities and application access"],
      exercise: "Draw the application object, tenant-local service principal and API authorization for a fictional reporting app. Identify which credentials and permissions are actually needed.",
      links: [
        { label: "Service principals", path: "/service-principals" },
        { label: "Permissions and consent", path: "/service-principals/permissions-and-consent" },
        { label: "Managed identities", path: "/service-principals/managed-identities" },
        { label: "Credential lifecycle", path: "/service-principals/credential-lifecycle" },
      ],
    },
    {
      id: "governance", title: "Identity governance", weight: "20–25%",
      summary: "Govern access throughout its lifecycle and collect evidence that controls actually work.",
      topics: ["Entitlement management and access reviews", "Privileged Identity Management (PIM)", "Identity monitoring, logs and reporting"],
      exercise: "Design a time-limited administrator assignment for a fictional engineer. Describe eligibility versus activation, approval, expiration and what evidence proves the intended outcome.",
      links: [
        { label: "PIM role settings", path: "/role-governance/privileged-identity-management" },
        { label: "Role-assignable groups", path: "/role-governance/role-assignable-groups" },
        { label: "Role governance", path: "/role-governance" },
      ],
    },
  ],
};

export const academyPages = [
  {
    id: "academy", path: "/academy", status: "published", kind: "academy-index",
    title: "SecRole Academy – Identity Certification Study Paths",
    description: "Prepare for Microsoft identity and access certifications through practical scenarios, official study objectives and SecRole's identity resources.",
    lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.85,
  },
  {
    id: "academy-sc300", parentId: "academy", path: "/academy/sc-300", status: "published", kind: "academy-guide",
    title: "SC-300 Study Roadmap – Microsoft Identity and Access Administrator",
    description: "Plan your SC-300 preparation across four exam domains with a practical four-week study plan, identity scenarios and official Microsoft resources.",
    lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9,
  },
  {
    id: "academy-sc300-practice", parentId: "academy-sc300", path: "/academy/sc-300/practice", status: "published", kind: "academy-practice",
    title: "SC-300 Practice Center – 100 Original Identity Questions",
    description: "Practice 100 original SC-300 identity questions and flashcards across four exam domains, with explanations, Microsoft Learn links and private browser progress.",
    lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9,
  },
  {
    id: "academy-sc300-mock", parentId: "academy-sc300", path: "/academy/sc-300/mock-exam", status: "published", kind: "academy-mock",
    title: "Free SC-300 Practice Exams – Timed Mock Tests and Study Readiness",
    description: "Take free timed SC-300 mock exams with 20 or 40 original practice questions, exam-domain results, answer explanations and a private study readiness dashboard.",
    searchIntent: "Free timed SC-300 practice exam and domain-specific study readiness",
    lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9,
  },
];

export function academySchema(page) {
  return {
    "@context": "https://schema.org",
    "@type": page.kind === "academy-index" ? "CollectionPage" : "WebPage",
    name: page.title,
    description: page.description,
    url: "https://www.secrole.com" + page.path,
    dateModified: page.lastModified,
    isPartOf: { "@type": "WebSite", name: "SecRole", url: "https://www.secrole.com/" },
  };
}
