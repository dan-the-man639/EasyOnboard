export const PHASES = [
  {
    id: 'access',
    title: 'Access & Permissions',
    icon: 'Shield',
    description: 'Get the keys to the kingdom',
  },
  {
    id: 'environment',
    title: 'Environment Setup',
    icon: 'Monitor',
    description: 'Build your local workspace',
  },
  {
    id: 'learn',
    title: 'Learn the Stack',
    icon: 'BookOpen',
    description: 'Understand the COS platform',
  },
  {
    id: 'compliance',
    title: 'Compliance & Policy',
    icon: 'FileCheck',
    description: 'Complete mandatory training',
  },
  {
    id: 'contribute',
    title: 'Ready to Contribute',
    icon: 'Rocket',
    description: 'Ship your first code',
  },
];

export const TASKS = [
  // Phase 1: Access & Permissions
  {
    id: 'hr-paperwork',
    phaseId: 'access',
    title: 'Complete HR Paperwork in Workday',
    description: 'Submit all onboarding forms, tax documents, and emergency contacts through the Workday HR portal.',
    assistType: 'link-track',
    assistLabel: 'External Link',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '30 min',
    details: {
      whyItMatters: 'HR paperwork must be completed before you can be provisioned for any internal systems.',
      link: 'https://workday.td.com/onboarding',
      linkLabel: 'Open Workday Portal',
    },
  },
  {
    id: 'slack-channels',
    phaseId: 'access',
    title: 'Join Slack Channels & Team Comms',
    description: 'Join #payments-engineering, #payments-incidents, and #td-wealth-general on Slack.',
    assistType: 'ai-assist',
    assistLabel: 'AI Can Help',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '5 min',
    details: {
      whyItMatters: 'These are the primary communication channels for your team. Missing announcements could block your onboarding.',
      aiAction: 'We will generate Slack channel join links and notify your team that you have joined.',
      formFields: [
        { label: 'Channel', value: '#payments-engineering', description: 'Main engineering team channel' },
        { label: 'Channel', value: '#payments-incidents', description: 'Production incident alerts' },
        { label: 'Channel', value: '#td-wealth-general', description: 'Division-wide announcements' },
        { label: 'Channel', value: '#cos-dev', description: 'COS development discussions' },
      ],
    },
  },
  {
    id: 'vpn-setup',
    phaseId: 'access',
    title: 'Setup VPN & Network Access',
    description: 'Install TD GlobalProtect VPN and configure your network profile for remote access to internal systems.',
    assistType: 'guided',
    assistLabel: 'Step-by-Step Guide',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '15 min',
    details: {
      whyItMatters: 'All TD Wealth internal resources require VPN access. Without it, you cannot reach any development or documentation systems.',
      steps: [
        'Download TD GlobalProtect VPN from the IT Self-Service portal',
        'Install and connect to vpn.td.com using your TD credentials',
        'Request the "Payments Engineering" network profile through ServiceNow',
        'Verify you can reach internal domains (*.td.com) before proceeding',
      ],
    },
  },
  {
    id: 'jira-confluence',
    phaseId: 'access',
    title: 'Request Jira + Confluence Access',
    description: 'Submit ServiceNow request for Jira project board and Confluence documentation space access.',
    assistType: 'ai-assist',
    assistLabel: 'AI Can Help',
    relatedArticle: null,
    dependencies: ['hr-paperwork'],
    estimatedTime: '5 min',
    details: {
      whyItMatters: 'Jira tracks all sprint work and Confluence holds team documentation. You need both to participate in sprints.',
      aiAction: 'We will pre-fill your ServiceNow access request with the correct project keys and approver.',
      formFields: [
        { label: 'System', value: 'Jira — Payments Project Board', description: 'Sprint tracking, story assignment, backlog' },
        { label: 'System', value: 'Confluence — Payments Eng Space', description: 'Architecture docs, runbooks, onboarding guides' },
      ],
    },
  },
  {
    id: 'github-access',
    phaseId: 'access',
    title: 'Request GitHub Enterprise Access',
    description: 'Get access to the payment-service and cos-integration repos on GitHub Enterprise.',
    assistType: 'ai-assist',
    assistLabel: 'AI Can Help',
    relatedArticle: null,
    dependencies: ['hr-paperwork'],
    estimatedTime: '3 min',
    details: {
      whyItMatters: 'Repository access lets you clone, read, and contribute code to all Payments Engineering services.',
      aiAction: 'We will generate a GitHub Enterprise access request for the repos you need.',
      formFields: [
        { label: 'Repository', value: 'payment-service', description: 'Core payment processing logic' },
        { label: 'Repository', value: 'cos-integration', description: 'Client Onboarding System APIs' },
        { label: 'Repository', value: 'fraud-detection-service', description: 'Real-time transaction fraud scoring' },
        { label: 'Repository', value: 'payments-infra', description: 'Infrastructure and deployment configs' },
      ],
    },
  },
  // Phase 2: Environment Setup
  {
    id: 'laptop-setup',
    phaseId: 'environment',
    title: 'Order Laptop & Hardware Setup',
    description: 'Configure your MacBook/ThinkPad with required software, security policies, and device encryption.',
    assistType: 'guided',
    assistLabel: 'Step-by-Step Guide',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '60 min',
    details: {
      whyItMatters: 'Your development machine needs to meet TD security standards before connecting to internal networks.',
      steps: [
        'Collect hardware from IT desk (12F, TD Centre)',
        'Enable FileVault / BitLocker disk encryption',
        'Install CrowdStrike endpoint protection from Software Center',
        'Configure MFA via Microsoft Authenticator',
        'Verify device appears in Intune management portal',
      ],
    },
  },
  {
    id: 'download-software',
    phaseId: 'environment',
    title: 'Download Required Software',
    description: 'Install Java 17, Maven, Docker Desktop, and IntelliJ IDEA for Payments Engineering development.',
    assistType: 'ai-assist',
    assistLabel: 'AI Can Help',
    relatedArticle: null,
    dependencies: ['vpn-setup', 'laptop-setup'],
    estimatedTime: '30 min',
    details: {
      whyItMatters: 'These are the core tools every Payments engineer uses daily for development and testing.',
      aiAction: 'We will provide install commands for each tool and verify your system meets the minimum requirements.',
      formFields: [
        { label: 'Tool', value: 'Java 17 (Amazon Corretto)', description: 'Primary runtime for payment-service' },
        { label: 'Tool', value: 'Maven 3.9.x', description: 'Build and dependency management' },
        { label: 'Tool', value: 'Docker Desktop 4.28+', description: 'Container runtime for local services' },
        { label: 'Tool', value: 'IntelliJ IDEA Ultimate', description: 'Primary IDE — install from TD Software Center' },
      ],
    },
  },
  {
    id: 'dev-setup',
    phaseId: 'environment',
    title: 'Setup Local Dev Environment',
    description: 'Clone the payments-infra repo, run the bootstrap script, and verify the full Docker Compose stack.',
    assistType: 'ai-guided',
    assistLabel: 'AI Guided',
    relatedArticle: null,
    dependencies: ['download-software', 'github-access'],
    estimatedTime: '45 min',
    details: {
      whyItMatters: 'A working local environment lets you build, test, and debug services without depending on shared environments.',
      steps: [
        'Clone: git clone https://github.td.com/payments/payments-infra',
        'Run bootstrap: cd payments-infra && ./scripts/bootstrap-local.sh',
        'Verify Docker containers running: docker ps (should show 5 services)',
        'Build payment-service: cd payment-service && mvn clean install -DskipTests',
        'Start service: mvn spring-boot:run -Dspring-boot.run.profiles=dev',
        'Test: Open http://localhost:8080/swagger-ui.html in browser',
        'Run integration tests: mvn verify -Pintegration',
      ],
    },
  },
  // Phase 3: Learn the Stack
  {
    id: 'meet-lead',
    phaseId: 'learn',
    title: 'Meet Your Team Lead (Sara Ali)',
    description: 'Introductory call with Sara Ali, AVP / Engineering Manager, to discuss team structure and your onboarding plan.',
    assistType: 'manual',
    assistLabel: 'Manual Task',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '30 min',
    details: {
      whyItMatters: 'Sara is your direct manager and will be your primary point of contact for onboarding questions and career development.',
      steps: [
        'Confirm your 1:1 time on Outlook calendar',
        'Prepare 3-5 questions about team process and expectations',
        'Ask about: onboarding buddy assignment, first sprint ticket, team norms',
        'Take notes on action items and follow up on Slack',
      ],
    },
  },
  {
    id: 'read-architecture',
    phaseId: 'learn',
    title: 'Read COS Architecture Doc',
    description: 'Study the Client Onboarding System architecture covering the service pipeline, data flows, and deployment topology.',
    assistType: 'ai-summary',
    assistLabel: 'AI Summary',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '25 min',
    details: {
      whyItMatters: 'Understanding the COS architecture is essential before contributing code. You have a 1:1 with Marcus Lee to discuss it.',
      aiAction: 'We will highlight the key sections and provide an AI-generated summary of the architecture.',
    },
  },
  {
    id: 'review-onboarding',
    phaseId: 'learn',
    title: 'Review Confluence Onboarding Guide',
    description: 'Read the full Payments Engineering onboarding guide on Confluence before your 1:1 with your manager.',
    assistType: 'ai-summary',
    assistLabel: 'AI Summary',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '15 min',
    details: {
      whyItMatters: 'The onboarding guide is the team\'s official roadmap for new engineers — your manager will reference it in your first 1:1.',
      aiAction: 'We will provide a summarized view with the most important sections highlighted.',
    },
  },
  // Phase 4: Compliance & Policy
  {
    id: 'aml-training',
    phaseId: 'compliance',
    title: 'Complete Annual AML Training',
    description: 'Complete the annual Anti-Money Laundering training course on the TD LMS portal (mandatory for all employees).',
    assistType: 'link-track',
    assistLabel: 'External Link',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '60 min',
    details: {
      whyItMatters: 'AML training is a regulatory requirement for all TD Bank employees, especially those working with payment systems.',
      link: 'https://lms.td.com/course/AML-2025',
      linkLabel: 'Open TD LMS Portal',
    },
  },
  {
    id: 'privacy-training',
    phaseId: 'compliance',
    title: 'Complete Data Privacy Training',
    description: 'Complete the annual data privacy and information security training on the TD LMS portal.',
    assistType: 'link-track',
    assistLabel: 'External Link',
    relatedArticle: null,
    dependencies: [],
    estimatedTime: '45 min',
    details: {
      whyItMatters: 'You will be handling sensitive financial transaction data — understanding privacy obligations is non-negotiable.',
      link: 'https://lms.td.com/course/DATA-PRIVACY-2025',
      linkLabel: 'Open TD LMS Portal',
    },
  },
  // Phase 5: Ready to Contribute
  {
    id: 'shadow-sprint',
    phaseId: 'contribute',
    title: 'Shadow a Sprint Planning Session',
    description: 'Observe the Payments Engineering Jira sprint planning with Marcus and Priya to understand team workflow.',
    assistType: 'manual',
    assistLabel: 'Manual Task',
    relatedArticle: null,
    dependencies: ['meet-lead'],
    estimatedTime: '60 min',
    details: {
      whyItMatters: 'Understanding sprint rituals before your first ticket ensures you follow team conventions from day one.',
      steps: [
        'Join the sprint planning meeting (check Outlook for invite)',
        'Observe how stories are estimated and assigned',
        'Note the Definition of Done and PR review process',
        'Ask Marcus about the on-call rotation schedule',
      ],
    },
  },
];

export function getTasksByPhase(phaseId) {
  return TASKS.filter((t) => t.phaseId === phaseId);
}

export function getPhaseCompletion(phaseId, completedTaskIds) {
  const phaseTasks = getTasksByPhase(phaseId);
  if (phaseTasks.length === 0) return 0;
  const done = phaseTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  return done / phaseTasks.length;
}

export function isTaskUnlocked(task, completedTaskIds) {
  return task.dependencies.every((dep) => completedTaskIds.includes(dep));
}

export function getNextTask(completedTaskIds) {
  for (const phase of PHASES) {
    const tasks = getTasksByPhase(phase.id);
    for (const task of tasks) {
      if (!completedTaskIds.includes(task.id) && isTaskUnlocked(task, completedTaskIds)) {
        return task;
      }
    }
  }
  return null;
}
