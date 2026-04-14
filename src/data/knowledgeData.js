export const KB_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'Systems' },
  { id: 'teams', label: 'Teams' },
  { id: 'processes', label: 'Processes' },
];

export const KB_ENTRIES = {
  cos: {
    title: 'Client Onboarding System',
    cat: 'System',
    catKey: 'systems',
    tags: [
      { label: 'Compliance', color: 'green' },
      { label: 'Payments', color: 'blue' },
      { label: 'Internal Tool', color: 'gray' },
      { label: 'KYC', color: 'green' },
    ],
    summary:
      "The Client Onboarding System (COS) is TD Wealth's primary platform for registering new clients. It orchestrates identity verification, risk scoring, document collection, and account activation — reducing manual review time from 5 days to under 24 hours.",
    steps: [
      { n: 1, title: 'Client initiates request', desc: 'Client submits application via digital portal or branch. A unique reference ID is generated.', owner: 'Portal team' },
      { n: 2, title: 'Identity verification (KYC)', desc: 'COS calls the KYC engine to verify identity documents against government databases and sanctions lists.', owner: 'Compliance & Risk' },
      { n: 3, title: 'Risk scoring', desc: 'Risk Management System assigns a risk tier (Low / Medium / High) based on source of funds, geography, and transaction history.', owner: 'Risk team' },
      { n: 4, title: 'Document collection', desc: 'Required documents are requested based on risk tier. High-risk clients require additional AML documentation.', owner: 'Onboarding ops' },
      { n: 5, title: 'Account activation', desc: 'Once all checks pass, COS calls Core Banking to activate the account and sends confirmation to the client.', owner: 'Core banking team' },
    ],
    definitions: [
      { term: 'KYC', desc: 'Know Your Customer — identity verification required before account activation.' },
      { term: 'Risk tier', desc: 'Classification (Low/Med/High) that determines documentation requirements.' },
      { term: 'AML', desc: 'Anti-Money Laundering — checks to detect suspicious financial activity.' },
      { term: 'Core banking', desc: 'Downstream system that holds account data and processes transactions.' },
    ],
    workflows: [
      { name: 'How to onboard a new retail client', meta: '12 steps · ~2 hrs' },
      { name: 'How to escalate a high-risk case', meta: '5 steps · Compliance team' },
      { name: 'How to request a KYC exemption', meta: '4 steps · Manager approval' },
    ],
    people: [
      { initials: 'SA', bg: 'var(--green-dim)', color: 'var(--green)', name: 'Sara Ali', role: 'AVP / Eng Manager', when: 'Escalations & team decisions' },
      { initials: 'ML', bg: 'var(--amber-dim)', color: 'var(--amber)', name: 'Marcus Lee', role: 'Staff Backend Engineer', when: 'Technical architecture' },
      { initials: 'RC', bg: 'var(--red-dim)', color: 'var(--red)', name: 'Rita Chen', role: 'Compliance Lead', when: 'KYC & regulatory questions' },
      { initials: 'PW', bg: 'var(--blue-dim)', color: 'var(--blue)', name: 'Priya Wong', role: 'Backend Engineer', when: 'COS service integrations' },
    ],
    dependencies: [
      { name: 'KYC Engine', desc: 'Identity verification microservice', color: 'var(--green)', type: 'Internal service' },
      { name: 'Risk Management System', desc: 'Risk scoring and tier assignment', color: 'var(--amber)', type: 'Internal system' },
      { name: 'Core Banking', desc: 'Account activation and management', color: 'var(--blue)', type: 'Core system' },
    ],
  },
  pps: {
    title: 'Payment Processing System',
    cat: 'System',
    catKey: 'systems',
    tags: [
      { label: 'Payments', color: 'blue' },
      { label: 'Real-time', color: 'green' },
      { label: 'Core Infrastructure', color: 'gray' },
    ],
    summary:
      "The Payment Processing System handles all transaction flows at TD Wealth, including domestic transfers, international wires, and internal ledger movements. It processes over 2M transactions daily with a 99.99% uptime SLA.",
    steps: [
      { n: 1, title: 'Transaction initiated', desc: 'Client or system submits a payment instruction via API or UI portal.', owner: 'Portal / API' },
      { n: 2, title: 'Fraud check', desc: 'Fraud Detection Service scores the transaction in real time. High-risk transactions are flagged for manual review.', owner: 'Fraud team' },
      { n: 3, title: 'Authorization', desc: 'Payment is authorized against available funds and credit limits in Core Banking.', owner: 'Core banking' },
      { n: 4, title: 'Settlement', desc: 'Funds are moved through the interbank network (SWIFT/LVTS). Settlement confirmation received within 24hrs.', owner: 'Settlement ops' },
    ],
    definitions: [
      { term: 'SWIFT', desc: 'International messaging network for cross-border payment instructions.' },
      { term: 'LVTS', desc: "Large Value Transfer System — Canada's real-time gross settlement system." },
      { term: 'Ledger', desc: 'Internal accounting record tracking debit/credit entries.' },
      { term: 'SLA', desc: 'Service Level Agreement — 99.99% uptime commitment.' },
    ],
    workflows: [
      { name: 'How to initiate a domestic wire transfer', meta: '6 steps · Self-serve' },
      { name: 'How to investigate a failed payment', meta: '8 steps · Ops team' },
      { name: 'How to request a payment reversal', meta: '5 steps · Manager approval' },
    ],
    people: [
      { initials: 'RK', bg: 'var(--green-dim)', color: 'var(--green)', name: 'Raj Kumar', role: 'VP, Payments Engineering', when: 'Escalations & strategy' },
      { initials: 'ML', bg: 'var(--amber-dim)', color: 'var(--amber)', name: 'Marcus Lee', role: 'Staff Backend Engineer', when: 'Architecture & incidents' },
    ],
    dependencies: [
      { name: 'Fraud Detection Service', desc: 'Real-time transaction scoring', color: 'var(--red)', type: 'Internal service' },
      { name: 'Core Banking', desc: 'Balance checks & account management', color: 'var(--blue)', type: 'Core system' },
      { name: 'SWIFT Network', desc: 'International payment routing', color: 'var(--text-faint)', type: 'External' },
    ],
  },
  rms: {
    title: 'Risk Management System',
    cat: 'System',
    catKey: 'systems',
    tags: [
      { label: 'Risk', color: 'amber' },
      { label: 'Compliance', color: 'green' },
      { label: 'AML', color: 'gray' },
    ],
    summary:
      "The Risk Management System (RMS) is the central platform for assessing, scoring, and monitoring client risk across all TD Wealth products. It feeds risk signals to the Client Onboarding System, fraud engines, and compliance dashboards.",
    steps: [
      { n: 1, title: 'Risk signal ingestion', desc: 'RMS receives signals from COS, payment systems, and third-party data providers.', owner: 'Risk engineering' },
      { n: 2, title: 'Rule evaluation', desc: 'Business rules are evaluated against the client profile and transaction history.', owner: 'Compliance & Risk' },
      { n: 3, title: 'Risk score output', desc: 'A composite risk score and tier (Low/Med/High) are returned to the calling system.', owner: 'Risk team' },
      { n: 4, title: 'Ongoing monitoring', desc: 'Clients are re-scored monthly or when triggered by suspicious activity alerts.', owner: 'AML team' },
    ],
    definitions: [
      { term: 'Risk score', desc: "Composite numeric score (0–100) representing a client's overall risk level." },
      { term: 'Trigger event', desc: 'An activity that causes an immediate risk re-assessment.' },
      { term: 'PEP', desc: 'Politically Exposed Person — requires enhanced due diligence.' },
      { term: 'SAR', desc: 'Suspicious Activity Report — regulatory filing for suspicious transactions.' },
    ],
    workflows: [
      { name: 'How to review a high-risk client flag', meta: '7 steps · Compliance team' },
      { name: 'How to file a SAR', meta: '10 steps · AML officer required' },
    ],
    people: [
      { initials: 'RC', bg: 'var(--red-dim)', color: 'var(--red)', name: 'Rita Chen', role: 'Compliance Lead', when: 'Risk policy & regulatory' },
      { initials: 'TC', bg: 'var(--amber-dim)', color: 'var(--amber)', name: 'Tom Chen', role: 'Data Engineer', when: 'Risk data pipelines' },
    ],
    dependencies: [
      { name: 'Client Onboarding System', desc: 'Provides client profile data', color: 'var(--green)', type: 'Internal system' },
      { name: 'Payment Processing', desc: 'Provides transaction signals', color: 'var(--blue)', type: 'Internal system' },
      { name: 'FINTRAC API', desc: 'Regulatory reporting gateway', color: 'var(--text-faint)', type: 'External' },
    ],
  },
  'pay-team': {
    title: 'Payments Engineering Team',
    cat: 'Team',
    catKey: 'teams',
    tags: [
      { label: 'Engineering', color: 'blue' },
      { label: 'Payments', color: 'green' },
      { label: 'Backend', color: 'gray' },
    ],
    summary:
      "The Payments Engineering team owns and operates the core payment processing infrastructure at TD Wealth. The team is responsible for the Payment Processing System, Client Onboarding System integrations, and real-time fraud detection services.",
    steps: [
      { n: 1, title: 'How to reach the team', desc: 'Slack channel: #payments-engineering. For incidents, page via PagerDuty.', owner: 'All team members' },
      { n: 2, title: 'How to get code reviewed', desc: 'Open a PR in the payment-service repo. Tag @payments-eng-reviewers. SLA: 1 business day.', owner: 'Any team engineer' },
      { n: 3, title: 'How to report a production incident', desc: 'Page on-call via PagerDuty. Post in #payments-incidents. Incident commander is the on-call lead.', owner: 'On-call engineer' },
    ],
    definitions: [
      { term: 'On-call rotation', desc: 'Weekly rotation — one engineer responds to production alerts 24/7.' },
      { term: 'PagerDuty', desc: 'Incident management platform for production alerts.' },
      { term: 'SLA', desc: 'PR review commitment: 1 business day.' },
      { term: 'payment-service', desc: 'Primary repo containing the core payment processing logic.' },
    ],
    workflows: [
      { name: 'How to join the on-call rotation', meta: '3 steps · Manager approval' },
      { name: 'How to submit a feature request', meta: '4 steps · Product + engineering' },
    ],
    people: [
      { initials: 'RK', bg: 'var(--green-dim)', color: 'var(--green)', name: 'Raj Kumar', role: 'VP, Payments Engineering', when: 'Strategy & escalations' },
      { initials: 'SA', bg: 'var(--green-dim)', color: 'var(--green)', name: 'Sara Ali', role: 'AVP / Eng Manager', when: 'Day-to-day questions' },
      { initials: 'ML', bg: 'var(--amber-dim)', color: 'var(--amber)', name: 'Marcus Lee', role: 'Staff Backend Engineer', when: 'Architecture & technical design' },
      { initials: 'PW', bg: 'var(--blue-dim)', color: 'var(--blue)', name: 'Priya Wong', role: 'Backend Engineer', when: 'COS integrations' },
    ],
    dependencies: [
      { name: 'Payment Processing System', desc: 'Primary system owned by this team', color: 'var(--green)', type: 'Owned system' },
      { name: 'Client Onboarding System', desc: 'Integration partner — shared ownership', color: 'var(--blue)', type: 'Shared system' },
      { name: 'Compliance & Risk Team', desc: 'Key stakeholder for fraud rules', color: 'var(--amber)', type: 'Partner team' },
    ],
  },
  'comp-team': {
    title: 'Compliance & Risk Team',
    cat: 'Team',
    catKey: 'teams',
    tags: [
      { label: 'Compliance', color: 'green' },
      { label: 'Risk', color: 'amber' },
      { label: 'Regulatory', color: 'gray' },
    ],
    summary:
      "The Compliance & Risk team sets and enforces regulatory policy across all TD Wealth products. They own the Risk Management System, define KYC/AML requirements, and act as the primary interface with OSFI and FINTRAC.",
    steps: [
      { n: 1, title: 'How to raise a compliance question', desc: 'Email compliance@td.wealth or post in #compliance-questions. Response SLA: 2 business days.', owner: 'All employees' },
      { n: 2, title: 'How to request a policy exception', desc: 'Submit via ServiceNow under Compliance Exceptions with business justification and risk assessment.', owner: 'Manager + Compliance lead' },
      { n: 3, title: 'How to report a potential AML issue', desc: 'Contact the AML officer via Slack (@aml-team) or page via PagerDuty for urgent cases.', owner: 'AML team' },
    ],
    definitions: [
      { term: 'OSFI', desc: "Office of the Superintendent of Financial Institutions — Canada's banking regulator." },
      { term: 'FINTRAC', desc: "Financial Transactions and Reports Analysis Centre — Canada's AML regulator." },
      { term: 'EDD', desc: 'Enhanced Due Diligence — additional checks for high-risk or PEP clients.' },
      { term: 'TPRM', desc: 'Third-Party Risk Management — vendor and partner risk assessment.' },
    ],
    workflows: [
      { name: 'How to complete annual compliance training', meta: '1 step · Self-serve on LMS' },
      { name: 'How to escalate a compliance breach', meta: '6 steps · Urgent — same day' },
    ],
    people: [
      { initials: 'RC', bg: 'var(--red-dim)', color: 'var(--red)', name: 'Rita Chen', role: 'Compliance Lead', when: 'Policy & KYC questions' },
      { initials: 'JM', bg: 'var(--green-dim)', color: 'var(--green)', name: 'James Morris', role: 'AML Officer', when: 'Suspicious activity & AML filings' },
    ],
    dependencies: [
      { name: 'Risk Management System', desc: 'Primary system owned by this team', color: 'var(--green)', type: 'Owned system' },
      { name: 'Payments Engineering', desc: 'Consumer of compliance rules', color: 'var(--blue)', type: 'Partner team' },
      { name: 'FINTRAC Reporting API', desc: 'External regulatory gateway', color: 'var(--text-faint)', type: 'External' },
    ],
  },
  kyc: {
    title: 'KYC Verification Process',
    cat: 'Process',
    catKey: 'processes',
    tags: [
      { label: 'Compliance', color: 'green' },
      { label: 'Identity', color: 'blue' },
      { label: 'Mandatory', color: 'gray' },
    ],
    summary:
      "KYC (Know Your Customer) is a mandatory regulatory process that verifies the identity of every client before account activation. At TD Wealth, KYC is automated for low-risk clients and manually reviewed for high-risk or PEP cases.",
    steps: [
      { n: 1, title: 'Document submission', desc: 'Client submits government-issued photo ID and proof of address via the digital portal.', owner: 'Client / Onboarding ops' },
      { n: 2, title: 'Automated identity check', desc: 'The KYC engine cross-references documents against Equifax, credit bureaus, and sanctions databases.', owner: 'KYC engine (automated)' },
      { n: 3, title: 'Risk scoring', desc: 'RMS assigns a preliminary risk tier based on KYC results, jurisdiction, and source of funds.', owner: 'Risk Management System' },
      { n: 4, title: 'Manual review (if required)', desc: 'High-risk or PEP cases are routed to a Compliance analyst for enhanced due diligence (EDD).', owner: 'Compliance & Risk team' },
      { n: 5, title: 'Approval or rejection', desc: 'Client is approved, requested to provide additional documents, or rejected with a formal notice.', owner: 'Compliance Lead' },
    ],
    definitions: [
      { term: 'PEP', desc: 'Politically Exposed Person — requires enhanced due diligence regardless of other factors.' },
      { term: 'EDD', desc: 'Enhanced Due Diligence — additional verification for high-risk clients.' },
      { term: 'Sanctions screening', desc: 'Check against OFAC, UN, and OSFI sanctions lists.' },
      { term: 'Source of funds', desc: 'Documentation proving the legitimate origin of client wealth.' },
    ],
    workflows: [
      { name: 'How to submit KYC documents on behalf of a client', meta: '5 steps · Onboarding ops' },
      { name: 'How to request EDD for a new client', meta: '4 steps · Compliance team' },
      { name: 'How to appeal a KYC rejection', meta: '6 steps · Legal team involvement' },
    ],
    people: [
      { initials: 'RC', bg: 'var(--red-dim)', color: 'var(--red)', name: 'Rita Chen', role: 'Compliance Lead', when: 'KYC policy & escalations' },
      { initials: 'JM', bg: 'var(--green-dim)', color: 'var(--green)', name: 'James Morris', role: 'AML Officer', when: 'High-risk & PEP reviews' },
    ],
    dependencies: [
      { name: 'Client Onboarding System', desc: 'Initiates & tracks KYC process', color: 'var(--green)', type: 'Internal system' },
      { name: 'Risk Management System', desc: 'Provides risk scoring from KYC data', color: 'var(--amber)', type: 'Internal system' },
      { name: 'Equifax API', desc: 'Third-party identity verification', color: 'var(--text-faint)', type: 'External' },
    ],
  },
  deploy: {
    title: 'Release & Deployment Process',
    cat: 'Process',
    catKey: 'processes',
    tags: [
      { label: 'Engineering', color: 'blue' },
      { label: 'DevOps', color: 'green' },
      { label: 'CI/CD', color: 'gray' },
    ],
    summary:
      "The Release & Deployment process governs how code changes are promoted from development to production at TD Wealth. All production deployments require automated test passes, peer code review, and Change Advisory Board (CAB) approval for high-risk changes.",
    steps: [
      { n: 1, title: 'Branch & pull request', desc: 'Create a feature branch. Open a PR against main. Tag reviewers. All PRs require at least one approval.', owner: 'Developer' },
      { n: 2, title: 'CI pipeline', desc: 'GitHub Actions runs unit tests, integration tests, and security scans automatically on every PR.', owner: 'CI/CD system' },
      { n: 3, title: 'Staging deployment', desc: 'Merged code is automatically deployed to staging. QA team runs regression tests.', owner: 'QA team' },
      { n: 4, title: 'CAB review (high-risk changes)', desc: 'Changes affecting core payment flows or compliance systems require Change Advisory Board sign-off.', owner: 'Engineering leads + CAB' },
      { n: 5, title: 'Production deployment', desc: 'Deployment is executed via the internal deployment tool during the approved maintenance window.', owner: 'DevOps / on-call engineer' },
    ],
    definitions: [
      { term: 'CAB', desc: 'Change Advisory Board — reviews and approves high-risk production changes.' },
      { term: 'CI/CD', desc: 'Continuous Integration / Deployment — automated pipeline for building, testing, and deploying.' },
      { term: 'Rollback', desc: 'Automated process to revert a production deployment if a critical error is detected.' },
      { term: 'Maintenance window', desc: 'Saturday 2–4 AM EST — preferred window for high-risk deployments.' },
    ],
    workflows: [
      { name: 'How to create a deployment request', meta: '5 steps · Self-serve' },
      { name: 'How to roll back a failed deployment', meta: '3 steps · On-call engineer' },
      { name: 'How to get CAB approval', meta: '4 steps · 48hr lead time required' },
    ],
    people: [
      { initials: 'ML', bg: 'var(--amber-dim)', color: 'var(--amber)', name: 'Marcus Lee', role: 'Staff Backend Engineer', when: 'Deployment architecture & incidents' },
      { initials: 'SA', bg: 'var(--green-dim)', color: 'var(--green)', name: 'Sara Ali', role: 'AVP / Eng Manager', when: 'CAB approval & escalations' },
    ],
    dependencies: [
      { name: 'GitHub Actions', desc: 'CI/CD automation platform', color: 'var(--text-faint)', type: 'External tool' },
      { name: 'Internal Deploy Tool', desc: 'TD internal deployment orchestration', color: 'var(--green)', type: 'Internal tool' },
      { name: 'PagerDuty', desc: 'Incident alerting for failed deployments', color: 'var(--amber)', type: 'External tool' },
    ],
  },
};

export const KB_NAV_ITEMS = [
  { section: 'Systems', items: [
    { id: 'cos', label: 'Client Onboarding System' },
    { id: 'pps', label: 'Payment Processing System' },
    { id: 'rms', label: 'Risk Management System' },
  ]},
  { section: 'Teams', items: [
    { id: 'pay-team', label: 'Payments Engineering' },
    { id: 'comp-team', label: 'Compliance & Risk' },
  ]},
  { section: 'Processes', items: [
    { id: 'kyc', label: 'KYC Verification' },
    { id: 'deploy', label: 'Release & Deployment' },
  ]},
];

export const KB_RECENT = [
  { id: 'pps', label: 'Payment Processing System' },
  { id: 'kyc', label: 'KYC Verification' },
  { id: 'pay-team', label: 'Payments Engineering' },
];
