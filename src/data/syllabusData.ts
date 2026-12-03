export type SyllabusPhase =
  | 'DISCOVER AND DESIGN'
  | 'BUILD AND INTEGRATE'
  | 'DEPLOY AND HAND OVER';

export interface SyllabusModule {
  number: string;
  phase: SyllabusPhase;
  title: string;
  summary: string;
  topics: string[];
  lab: string;
  deliverable: string;
  tools: string[];
}

export const SYLLABUS_PHASES: Array<{ id: 'ALL' | SyllabusPhase; label: string }> = [
  { id: 'ALL', label: 'All Phases (12)' },
  { id: 'DISCOVER AND DESIGN', label: 'Discover & Design (01–04)' },
  { id: 'BUILD AND INTEGRATE', label: 'Build & Integrate (05–08)' },
  { id: 'DEPLOY AND HAND OVER', label: 'Deploy & Hand Over (09–12)' },
];

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    number: '01',
    phase: 'DISCOVER AND DESIGN',
    title: 'Forward Deployed Engineering and the EdTech Business',
    summary:
      'Understand the learner journey, admissions operations, stakeholder ownership, and business drivers behind an EdTech deployment.',
    topics: [
      'How Forward Deployed Engineers bridge product engineering and customer operations',
      'End-to-end EdTech learner journey from web inquiry to enrollment',
      'Admissions team workflows, counselor queues, and stakeholder ownership',
      'Core EdTech business drivers: response speed, lead quality, and conversion',
    ],
    lab: 'Map the learner journey across inquiry intake, counseling, and enrollment.',
    deliverable: 'EdTech learner journey & stakeholder ownership map',
    tools: ['Workflow mapping', 'Admissions domain model'],
  },
  {
    number: '02',
    phase: 'DISCOVER AND DESIGN',
    title: 'Customer Discovery and Workflow Analysis',
    summary:
      'Interview users, map exceptions and data gaps, compare AI with business rules, and prioritize high-leverage use cases.',
    topics: [
      'Running structured discovery interviews with counselors and operations leads',
      'Identifying workflow exceptions, manual copy-paste steps, and data gaps',
      'Deciding where deterministic business rules beat generative AI',
      'Prioritizing candidate use cases by impact, data readiness, and risk',
    ],
    lab: 'Run a simulated discovery workshop with conflicting stakeholder requests.',
    deliverable: 'Discovery synthesis & prioritized AI-vs-rules opportunity matrix',
    tools: ['Discovery interview guide', 'Decision matrix'],
  },
  {
    number: '03',
    phase: 'DISCOVER AND DESIGN',
    title: 'Business Case, Pilot Scope, and Success Metrics',
    summary:
      'Establish operational baselines, model pilot cost, define acceptance criteria, and frame clear go/no-go decisions.',
    topics: [
      'Measuring operational baselines before automating a workflow',
      'Estimating pilot infrastructure, API, and human review costs',
      'Writing testable acceptance criteria and explicit out-of-scope boundaries',
      'Defining quantitative go/no-go decision gates with customer sponsors',
    ],
    lab: 'Write a pilot charter for the Admissions and Enrollment Copilot.',
    deliverable: 'Signed-off pilot charter with baseline & success KPIs',
    tools: ['Pilot charter template', 'Unit-cost spreadsheet'],
  },
  {
    number: '04',
    phase: 'DISCOVER AND DESIGN',
    title: 'Solution Architecture and AI-Assisted Prototyping',
    summary:
      'Design APIs and data models, accelerate safely with coding assistants, enforce code review standards, and write baseline tests.',
    topics: [
      'Designing clean REST API contracts and relational schemas for admissions data',
      'Using AI coding assistants effectively without introducing hidden defects',
      'Structured code review checklists and contract testing fundamentals',
      'Rapid inquiry-to-review vertical slice prototyping',
    ],
    lab: 'Demo an inquiry-to-review prototype running against synthetic data.',
    deliverable: 'System architecture diagram & tested FastAPI vertical slice',
    tools: ['Python', 'FastAPI', 'Pytest', 'Git'],
  },
  {
    number: '05',
    phase: 'BUILD AND INTEGRATE',
    title: 'Customer Data Engineering and System Integration',
    summary:
      'Navigate customer data ownership, integrate CRM and catalog APIs, and handle webhooks, authentication, retries, and idempotency.',
    topics: [
      'Clarifying data ownership, schema boundaries, and sync direction',
      'Integrating course catalog, batch schedule, and sandbox CRM APIs',
      'Webhook authentication, signature checks, exponential retries, and dead letters',
      'Implementing idempotency keys to protect downstream CRM records',
    ],
    lab: 'Replay a webhook without creating a duplicate lead in the sandbox CRM.',
    deliverable: 'Idempotent webhook ingestion & sandbox CRM sync service',
    tools: ['FastAPI', 'PostgreSQL', 'REST APIs', 'Webhooks'],
  },
  {
    number: '06',
    phase: 'BUILD AND INTEGRATE',
    title: 'Generative AI and Retrieval-Augmented Generation',
    summary:
      'Build grounded model pipelines with structured outputs, document chunking, pgvector retrieval, verifiable citations, and escalation.',
    topics: [
      'Model API integration and strict JSON structured output schemas',
      'Document chunking strategies for course syllabi and policy sheets',
      'Hybrid retrieval with PostgreSQL + pgvector and citation formatting',
      'Confidence thresholds and clean escalation when sources are missing',
    ],
    lab: 'Build a course assistant that cites syllabus documents and checks batch availability through an API.',
    deliverable: 'Cited RAG course advisor with live batch-schedule lookup',
    tools: ['PostgreSQL', 'pgvector', 'Python', 'Structured Outputs'],
  },
  {
    number: '07',
    phase: 'BUILD AND INTEGRATE',
    title: 'Agentic Workflows and Human Approval',
    summary:
      'Orchestrate stateful workflows with LangGraph, tool calling, MCP basics, counselor approval, rejection, and safe recovery.',
    topics: [
      'Modeling multi-step admissions workflows as LangGraph state machines',
      'Reliable tool calling and Model Context Protocol (MCP) fundamentals',
      'Interrupting execution for human counselor approval or requested changes',
      'Audit logging, rejection handling, and state recovery after interruptions',
    ],
    lab: 'Build an auditable follow-up workflow with approve and request-changes states.',
    deliverable: 'Stateful LangGraph approval pipeline with sandbox audit trail',
    tools: ['LangGraph', 'MCP basics', 'FastAPI', 'PostgreSQL'],
  },
  {
    number: '08',
    phase: 'BUILD AND INTEGRATE',
    title: 'AI Evaluation, Privacy, and Release Readiness',
    summary:
      'Build evaluation datasets, measure correctness and citation quality, enforce role-based access, and automate regression gates.',
    topics: [
      'Curating golden and adversarial evaluation datasets from real inquiry patterns',
      'Scoring answer correctness, groundedness, and citation accuracy',
      'Enforcing PII hygiene, data minimization, and role-based access control',
      'Running automated evaluation regression gates before every merge',
    ],
    lab: 'Evaluate stale, conflicting, and restricted information handling.',
    deliverable: 'Automated evaluation suite & release-readiness QA report',
    tools: ['Evaluation datasets', 'RBAC', 'Pytest', 'GitHub Actions'],
  },
  {
    number: '09',
    phase: 'DEPLOY AND HAND OVER',
    title: 'Cloud Deployment, CI/CD, and LLMOps',
    summary:
      'Containerize services with Docker, configure staging and secrets, version prompts and models, enforce CI/CD gates, and practice rollback.',
    topics: [
      'Production Dockerfiles, multi-stage builds, and environment separation',
      'Managing secrets safely across local, staging, and cloud sandbox environments',
      'Prompt, retrieval config, and release versioning with an MLflow companion lab',
      'CI/CD deployment gates and fast rollback procedures',
    ],
    lab: 'Deploy and roll back a versioned release in the cloud sandbox.',
    deliverable: 'Containerized cloud deployment with automated CI/CD & rollback drill',
    tools: ['Docker', 'GitHub Actions', 'MLflow', 'Cloud sandbox'],
  },
  {
    number: '10',
    phase: 'DEPLOY AND HAND OVER',
    title: 'AIOps, Reliability, and Cost Management',
    summary:
      'Instrument logs, metrics, and traces; monitor latency and token spend; configure alerts, graceful fallbacks, and incident recovery.',
    topics: [
      'Structured application logs, metrics, and LLM trace inspection',
      'Tracking p95 latency, error budgets, and cost per completed workflow',
      'Configuring actionable alerting and deterministic fallback modes',
      'Running root-cause analysis and post-incident recovery playbooks',
    ],
    lab: 'Diagnose a simulated outage and restore degraded copilot workflows.',
    deliverable: 'Observability dashboard, cost guardrails & incident runbook',
    tools: ['Langfuse', 'OpenTelemetry', 'Docker', 'Alerting'],
  },
  {
    number: '11',
    phase: 'DEPLOY AND HAND OVER',
    title: 'Customer Pilot, Adoption, and Change Management',
    summary:
      'Execute UAT, run phased rollouts, train admissions counselors, measure real adoption, and channel product feedback.',
    topics: [
      'Designing User Acceptance Testing (UAT) scripts with operational teams',
      'Phased rollout strategies: shadow mode, human-in-the-loop, and expansion',
      'Training counselors on review workflows, edge cases, and escalation rules',
      'Tracking adoption friction and converting pilot feedback into backlog items',
    ],
    lab: 'Run a simulated counselor pilot and triage adoption feedback.',
    deliverable: 'UAT checklist, counselor quick-start guide & adoption readout',
    tools: ['UAT playbook', 'Adoption metrics', 'Change management'],
  },
  {
    number: '12',
    phase: 'DEPLOY AND HAND OVER',
    title: 'Capstone Deployment, Business Review, and Handover',
    summary:
      'Demonstrate the full end-to-end workflow, compare pilot metrics against the baseline, present trade-offs, and hand over the runbook.',
    topics: [
      'Live end-to-end demonstration of inquiry, citation, approval, and CRM sync',
      'Comparing simulated pilot outcomes against the Module 03 baseline',
      'Communicating technical trade-offs, known limits, and phase-2 roadmap',
      'Completing operational handover with architecture docs and runbook',
    ],
    lab: 'Deliver a stakeholder demo and go/no-go recommendation.',
    deliverable: 'Executive review deck, production runbook & live capstone handover',
    tools: ['Full FDE stack', 'Runbook', 'Stakeholder review'],
  },
];
