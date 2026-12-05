import { Link } from "react-router-dom";
import "./PostQuantum.css";

// These pages explain evidence, not a compliance score or product-support assertion.
const sources = [
  ["NIST — first three final PQC standards (August 13, 2024)", "https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/"],
  ["NIST — PQC program and current publications", "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography"],
  ["CISA, NSA, NIST — joint migration guidance (August 17, 2023)", "https://www.cisa.gov/sites/default/files/2023-08/Quantum-Readiness%20-%20Migration%20to%20Post-Quantum%20Cryptography_508c.pdf"],
  ["NSA — CNSA suite (national security systems context)", "https://www.nsa.gov/Resources/CNSA-Suite/"],
  ["Microsoft — phased quantum-safe program (August 20, 2025)", "https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/"],
  ["Microsoft — audit and remediate Kerberos RC4", "https://learn.microsoft.com/en-us/windows-server/security/kerberos/detect-remediate-rc4-kerberos"],
  ["Microsoft Graph — application reads", "https://learn.microsoft.com/en-us/graph/api/application-get?view=graph-rest-1.0"],
  ["Microsoft Graph — keyCredential evidence", "https://learn.microsoft.com/en-us/graph/api/resources/keycredential?view=graph-rest-1.0"],
];
function Sources() {
  return <section className="pqc-panel"><h2>Primary sources</h2><ul>{sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul><p>Last reviewed: December 4, 2026. Recheck product, protocol, version and applicable regulatory requirements before changes.</p></section>;
}
function Header({ threat = false }) {
  return <header className="pqc-hero"><nav aria-label="Breadcrumb"><Link to="/knowledge">Knowledge</Link> / {threat ? <Link to="/post-quantum">Post-Quantum</Link> : <span>Post-Quantum</span>}</nav><p className="pqc-eyebrow">Enterprise identity security · Evidence first</p><h1>{threat ? "The Quantum Challenge" : "Post-Quantum Identity Readiness"}</h1><p>{threat ? "What changed. What it means. What administrators can do." : "Discover. Assess. Prepare. A practical migration framework for Active Directory and Microsoft Entra ID."}</p></header>;
}
export default function PostQuantum() {
  return <article className="pqc-page"><Header />
    <section className="pqc-panel"><h2>Start with the threat model</h2><p>Future cryptographically relevant quantum computers threaten classical public-key systems. Standards exist today, but algorithm availability is not proof of end-to-end identity support.</p><Link to="/post-quantum/understanding-the-threat">Understand what changed and what to do →</Link></section>
    <div className="pqc-grid">
      <section className="pqc-panel"><h2>Active Directory</h2><p>Inventory configured Kerberos encryption flags and SPN presence on visible user objects within the authorized scope. The report is aggregate, not a ticket audit or full service-account inventory. Compare actual ticket events, domain controller policy and key availability separately. Certificate mappings, smart-card logon and trust dependencies need separate evidence.</p><a href="https://www.shellweplay.com/scripts/ad-kerberos-encryption-review">AD Kerberos encryption configuration review →</a></section>
      <section className="pqc-panel"><h2>Microsoft Entra ID</h2><p>Review public certificate algorithms and key sizes for selected application registrations, using single-object Graph reads. Certificate issuer signature and subject public key are distinct. Missing bytes are unknown, not proof of no credentials. This is not an inventory of enterprise application signing, token issuance, federation, secrets or all workload identities.</p><a href="https://www.shellweplay.com/scripts/entra-app-certificate-crypto-review">Entra application public certificate cryptography review →</a></section>
    </div>
    <section className="pqc-panel"><h2>Evidence classifications</h2><dl className="pqc-evidence">
      <dt>Legacy / deprecated</dt><dd>DES or RC4 flags warrant separate hardening review; configuration is not runtime evidence.</dd>
      <dt>Conventional symmetric</dt><dd>AES flags show configuration, not effective policy, available keys, negotiated encryption or PQC.</dd>
      <dt>Classical public-key dependency</dt><dd>Parsed RSA or EC keys indicate possible future migration work, not present compromise.</dd>
      <dt>Verified PQC / verified hybrid</dt><dd>Require algorithm, product, version, protocol and end-to-end evidence. Neither initial report establishes either category.</dd>
      <dt>Unknown</dt><dd>Missing, unsupported or unrecognized evidence must stay unknown. Record visibility limitations and failures.</dd>
    </dl></section>
    <section className="pqc-panel"><h2>Readiness checklist</h2><ol>
      <li>Define authorized scope, directory and application owners, and collection boundaries.</li>
      <li>Run read-only tools locally in an approved lab first. Protect CSVs; do not upload directory data, keys or secrets.</li>
      <li>Record dependency, algorithm, purpose, source, observation date, scope, confidence, criticality, confidentiality lifetime and responsible owner.</li>
      <li>Separate legacy hardening from PQC migration; resolve unknowns and compare runtime evidence.</li>
      <li>Ask vendors for version-specific interoperable support, timelines, certificate formats and rollback paths.</li>
      <li>Prioritize long-lived confidential data and critical identity trust paths; test compatibility, failover and recovery before phased deployment.</li>
      <li>Track exceptions, evidence gaps and review dates. Checklist completion is not quantum resistance or compliance.</li>
    </ol><p><strong>Inventory is not compliance.</strong> Both ShellWePlay reports are read-only directory queries with local CSV output; live lab validation remains pending. No website directory connection or upload.</p></section>
    <section className="pqc-panel"><h2>Roadmap — planned, not shipped</h2><p>Next: certificate logon mappings, smart-card dependencies, SAML signing and workload credential types. Later: consolidated local reporting and a local-only dashboard for evidence coverage, unknowns, scope and migration dependencies, without a readiness score. General TLS and AD CS infrastructure assessments require separate scope approval.</p><a href="https://www.shellweplay.com/post-quantum">Browse ShellWePlay assessment tools →</a></section>
    <Sources />
  </article>;
}
export function QuantumChallenge() {
  return <article className="pqc-page"><Header threat />
    <section className="pqc-panel"><h2>What happened?</h2><p>On August 13, 2024, NIST published its first three final PQC standards. Earlier joint guidance from CISA, NSA and NIST on August 17, 2023 advised organizations to prepare inventories and migration plans. Microsoft outlined a phased quantum-safe program on August 20, 2025. These are verified milestones, not evidence that deployed RSA or ECC has already been broadly broken. No specific recent breakthrough claim is asserted here.</p></section>
    <section className="pqc-panel"><h2>What is post-quantum cryptography?</h2><p>PQC uses algorithms designed to resist both classical and quantum attacks, running on conventional computers. A sufficiently capable fault-tolerant quantum computer could use Shor’s algorithm against RSA and elliptic-curve public-key systems. Grover-style search gives a theoretical advantage against symmetric keys, but does not break AES in the same way; AES-256 provides a larger margin than AES-128. DES and RC4 already have classical security problems.</p><ul><li>FIPS 203 / ML-KEM: establishes shared secret key material; not a signature scheme or standalone bulk cipher.</li><li>FIPS 204 / ML-DSA: lattice-based digital signatures.</li><li>FIPS 205 / SLH-DSA: stateless hash-based digital signatures.</li></ul><p>Hybrid deployment combines classical and post-quantum mechanisms within a specified protocol. Merely installing two algorithms is not verification of hybrid protection.</p></section>
    <section className="pqc-panel"><h2>Why act before a quantum attack?</h2><p>Encrypted traffic can be retained for possible future decryption when its key establishment becomes vulnerable. Long-lived sensitive data merits early attention. Future signature forgery is a distinct concern for identity tokens, certificate chains and software trust; a stored signature is not encrypted data waiting to be decrypted.</p></section>
    <section className="pqc-panel"><h2>Identity-specific implications</h2><p>AD Kerberos commonly uses symmetric cryptography; AES ticket settings are not an automatic PQC migration. PKINIT, smart cards, certificate authorities and TLS introduce public-key dependencies that need separate investigation. In Entra, distinguish application credentials from service principal SAML signing keys, federation, platform token signing and transport. Microsoft library or OS support does not establish support in every identity flow.</p><p>Never replace certificates, disable Kerberos encryption types or change tenant authentication based solely on an inventory. Confirm supported configurations, validate actual behavior, test dependent systems and maintain recovery paths. NSA CNSA 2.0 requirements concern national security systems; do not apply their dates as blanket enterprise deadlines.</p><Link to="/post-quantum">Open the administrator checklist and assessment tools →</Link></section>
    <Sources />
  </article>;
}
