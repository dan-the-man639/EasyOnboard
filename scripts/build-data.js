const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const KB_DIR = path.join(__dirname, '..', 'mock file and input', 'knowledge-base');
const OUT_FILE = path.join(__dirname, '..', 'src', 'data', 'knowledgeBase.json');

const CATEGORY_MAP = {
  'ERCT-4821': 'getting-started',
  'ERCT-4403': 'architecture',
  'ERCT-4517': 'business-process',
  'ERCT-4822': 'getting-started',
  'ERCT-4610': 'team-workflow',
  'ERCT-4715': 'team-workflow',
  'ERCT-4830': 'team-workflow',
  'ERCT-4835': 'compliance',
  'ERCT-4290': 'team-workflow',
  'ERCT-4502': 'business-process',
  'ERCT-4840': 'getting-started',
  'SENTINEL-4127': 'getting-started',
  'SENTINEL-4098': 'team-workflow',
  'SENTINEL-4131': 'getting-started',
  'SENTINEL-4134': 'business-process',
  'SENTINEL-4089': 'business-process',
  'sentinel-gateway': 'architecture',
  'sentinel-ingest-svc': 'architecture',
  'sentinel-rules-engine': 'architecture',
  'sentinel-dev-environment': 'getting-started',
  'SENTINEL-TOPOLOGY': 'architecture',
};

const SUMMARIES = {
  'ERCT-4821': [
    'Day 1 checklist covers AD group requests, repo cloning, tool installation, and Slack channels',
    'Week 1 focuses on reading architecture docs, shadowing on-call, and pairing with your buddy',
    'Week 2 targets first Jira ticket pickup and first PR submission',
    'Key contacts: Raj Patel (architecture), Maria Chen (process), Anil Kapoor (SRE)',
  ],
  'ERCT-4403': [
    'SENTINEL processes 12M+ transactions daily through an 8-microservice pipeline',
    'Core flow: Ingest → Velocity → Rules (Drools) → Scorer (ML) → Case Manager',
    'Stack: Java 17/Spring Boot, Kafka, Drools 8.x, Python/FastAPI, Oracle, Redis, MongoDB',
    'Deployed on OpenShift 4.x with Toronto primary and Calgary disaster recovery',
  ],
  'ERCT-4517': [
    '342 active fraud detection rules organized into 6 rule groups in Drools 8.x',
    'Rules evaluate transaction velocity, amount patterns, geo-anomaly, and device fingerprinting',
    'New rules go through sandbox testing before promotion to production',
    'Rule changes require Architecture Review approval for high-risk categories',
  ],
  'ERCT-4822': [
    'Prerequisites: Java 17, Maven 3.9, Docker Desktop, Python 3.11 (for ML scorer only)',
    'Bootstrap script pulls Docker images and starts Kafka, Redis, MongoDB, Oracle XE locally',
    'Services must start in dependency order: infrastructure → ingest → velocity → rules → scorer → gateway',
    'Common issues: Kafka network, Oracle on WSL2, Zscaler certificate errors, Redis timing',
  ],
  'ERCT-4610': [
    'Two-week sprint cadence with releases deployed every other Wednesday',
    'Environment promotion: DEV → SIT → UAT → Production with gates at each stage',
    'CI/CD pipeline: Jenkins + Harness with automated tests, Sonar gate, and image scanning',
    'Rollback procedure documented with step-by-step Harness rollback instructions',
  ],
  'ERCT-4715': [
    'Weekly on-call rotation managed via PagerDuty with 5-minute business-hours acknowledgment SLA',
    'Severity levels: P1 (complete outage) through P4 (cosmetic) with escalation paths',
    'Top 5 common alerts documented with remediation steps for each',
    'On-call engineer is exempt from sprint work and posts a Friday handoff summary',
  ],
  'ERCT-4830': [
    'Async standup via Geekbot daily; weekly SENTINEL Sync on Wednesdays at 10:30 AM ET',
    'PRs require 2 approvals (1 senior), squash-merge with ticket prefix, under 400 lines',
    'Definition of Done includes 80% test coverage, green Sonar gate, and updated API docs',
    'Protected focus time on Tuesday and Thursday afternoons (1:00-5:00 PM ET)',
  ],
  'ERCT-4835': [
    'All access requests go through TD ServiceNow catalog with manager approval',
    '9 AD groups ranging from dev access (24-48h) to production deploy (5 days + 3-month tenure)',
    'Day 1 minimum: DEV, JIRA, CONFLUENCE, KAFKA-CONSUMER groups',
    'Quarterly access recertification on Jan 15, Apr 15, Jul 15, Oct 15',
  ],
  'ERCT-4290': [
    'Step-by-step Jenkins deployment runbook for SENTINEL services',
    'Covers build triggers, pipeline stages, environment variables, and rollback procedures',
    'Includes pre-deployment checklist and post-deployment verification steps',
    'Legacy runbook (2024) — see ERCT-4610 for current deployment process',
  ],
  'ERCT-4502': [
    'sentinel-scorer is a Python/FastAPI service running XGBoost + neural ensemble models',
    'Consumes from sentinel.scoring.requests Kafka topic, publishes to sentinel.scoring.results',
    'Model retraining runs weekly via Airflow pipeline with automated drift detection',
    'Timeout threshold set at 200ms p99 — exceeding this triggers ML bypass fallback in rules engine',
  ],
  'ERCT-4840': [
    'Quick reference card for interns and short-term team members',
    'Covers minimum viable access setup to be productive in one day',
    'Simplified checklist format compared to the full onboarding guide',
    'Links to detailed guides for each setup step',
  ],
  'SENTINEL-4127': [
    'Bug: sentinel-gateway returns 500 instead of 400 on null/empty customerId',
    'Fix: Add @NotBlank annotation to CaseSearchRequest.java DTO field',
    'Good first issue — estimated 2 story points, single-service change',
    'Follow the existing pattern in TransactionSearchController for reference',
  ],
  'SENTINEL-4098': [
    'Story: Increase test coverage for TransactionEnricher.java in sentinel-ingest',
    'Target: Cover happy path, null fields, malformed Avro, Kafka consumer error scenarios',
    'Estimated 5 story points — good for learning the enrichment pipeline',
    'Test fixtures and sample Avro schemas available in src/test/resources/',
  ],
  'SENTINEL-4131': [
    'Task: Update Redis connection pool maxTotal from 50 to 100 in SIT environment',
    'Config-only change in application-sit.yml — no code changes needed',
    'Good first issue — estimated 1 story point',
    'Validate with redis-cli INFO clients after deployment',
  ],
  'SENTINEL-4134': [
    'Story: Add Interac e-Transfer MCC to the enriched transaction payload',
    'Cross-service change touching sentinel-ingest and sentinel-rules',
    'Requires new Avro schema field and corresponding Drools rule updates',
    'High priority — enables fraud detection on Interac e-Transfer transactions',
  ],
  'SENTINEL-4089': [
    'Spike: Investigate 2% of transactions bypassing ML scoring due to scorer timeout',
    'Impact: ~240K transactions/day evaluated with rules-only fallback instead of full ML scoring',
    'Suspected causes: GC pauses in Python scorer, Kafka consumer lag, or network latency',
    'Estimated 8 story points — requires profiling, log analysis, and load testing',
  ],
  'sentinel-gateway': [
    'API gateway and BFF layer serving the Fraud Analyst Dashboard (React SPA)',
    'Key controllers: CaseSearch, CaseDetail, CaseAction, TransactionSearch, AnalystQueue',
    'Tech: Java 17, Spring Boot 3.2, Spring Security with OAuth2/OIDC, WebSocket (STOMP)',
    'CI: Jenkins multibranch pipeline with 75% JaCoCo coverage gate and SonarQube',
  ],
  'sentinel-ingest-svc': [
    'Consumes raw transaction events from core banking Kafka and enriches them',
    'TransactionEnricher.java is the core class — adds customer profile, velocity data, and geo info',
    'Publishes enriched events to sentinel.transactions.enriched topic',
    'Avro-based schema with strict compatibility enforcement via Schema Registry',
  ],
  'sentinel-rules-engine': [
    'Drools 8.x-based fraud detection rule evaluation engine',
    '342 rules across 6 groups: velocity, amount-pattern, geo-anomaly, device, behavioral, composite',
    'DroolsSessionPool manages rule session lifecycle for performance',
    'Rules authored in .drl files under src/main/resources/rules/',
  ],
  'sentinel-dev-environment': [
    'Bootstrap repository for local SENTINEL development environment',
    'Docker Compose stack: Kafka (3 brokers), Redis, MongoDB, Oracle XE, Zookeeper',
    'Seed scripts provide 5,000 synthetic transactions and 200 customer profiles',
    'Network and port configuration documented for all 8 microservices',
  ],
  'SENTINEL-TOPOLOGY': [
    'End-to-end transaction pipeline: Core Banking → Kafka → Ingest → Velocity → Rules → Scorer → Case Mgr',
    'Database schemas: Oracle (transactional), MongoDB (case documents), Redis (velocity counters)',
    'Deployment: OpenShift 4.x with Toronto primary (3 nodes) and Calgary DR (2 nodes)',
    'Capacity: 12M transactions/day, 140 TPS sustained, p99 < 200ms end-to-end',
  ],
};

function getReadingTime(content) {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function walkDir(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkDir(fullPath));
    } else if (entry.name.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results;
}

const mdFiles = walkDir(KB_DIR);
const articles = [];

for (const filePath of mdFiles) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data: frontmatter, content } = matter(raw);

  if (!frontmatter.source_id) continue;

  const id = frontmatter.source_id;
  const sourceDir = path.basename(path.dirname(filePath));

  articles.push({
    id,
    type: frontmatter.type || 'unknown',
    sourceId: id,
    title: frontmatter.title || path.basename(filePath, '.md'),
    author: frontmatter.author || '',
    lastUpdated: frontmatter.last_updated || '',
    labels: frontmatter.labels || [],
    relatedDocs: frontmatter.related_docs || [],
    category: CATEGORY_MAP[id] || 'getting-started',
    sourceDir,
    ticketType: frontmatter.ticket_type || null,
    priority: frontmatter.priority || null,
    storyPoints: frontmatter.story_points || null,
    status: frontmatter.status || null,
    language: frontmatter.language || null,
    framework: frontmatter.framework || null,
    readingTime: getReadingTime(content),
    summary: SUMMARIES[id] || [],
    content: content.trim(),
  });
}

articles.sort((a, b) => a.title.localeCompare(b.title));

fs.writeFileSync(OUT_FILE, JSON.stringify(articles, null, 2), 'utf-8');
console.log(`Built ${articles.length} articles → ${OUT_FILE}`);
