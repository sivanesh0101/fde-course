export interface ResponsibilityItem {
  number: string;
  title: string;
  summary: string;
  exampleLabel: string;
  example: string;
}

export interface OutcomeItem {
  number: string;
  title: string;
  detail: string;
}

export interface PortfolioArtifact {
  title: string;
  format: string;
  description: string;
}

export interface CapstoneMilestone {
  step: string;
  phase: string;
  title: string;
  detail: string;
}

export interface WorkflowStage {
  id: string;
  label: string;
  system: string;
  note: string;
}

export interface SimulatedMeasure {
  metric: string;
  baseline: string;
  simulatedPilot: string;
  whyItMatters: string;
}

export interface AudienceCard {
  title: string;
  fit: string;
  focus: string;
}

export interface CoreTool {
  name: string;
  role: string;
  environment: 'Local lab' | 'Local & cloud' | 'Cloud sandbox';
}

export interface InstructorProfile {
  name: string;
  role: string;
  experience: string;
  credentials: string[];
  bio: string;
}

export interface DeliveryFormat {
  mode: string;
  schedule: string;
  detail: string;
}

export interface CareerSupportItem {
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export const COURSE_META = {
  eyebrow: 'Jeevi Academy Professional Program',
  title: 'Forward Deployed Engineer Course',
  subheading: 'Take a customer problem from discovery to a deployed AI solution.',
  body: 'Learn how to understand a customer’s workflow, connect their systems, build and evaluate an AI application, and roll it out with measurable results.',
  facts: [
    '12 weeks',
    '12 modules',
    '96 guided hours',
    'One end-to-end capstone',
  ],
  canonicalPath: '/forward-deployed-engineer-course/',
  canonicalUrl: 'https://www.jeeviacademy.com/forward-deployed-engineer-course/',
};

export const SECTION_NAV_LINKS = [
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'test-drive', label: 'Test Drive' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'project', label: 'Project' },
  { id: 'careers', label: 'Careers' },
  { id: 'faq', label: 'FAQ' },
] as const;

export const FDE_DEFINITION = {
  heading: 'What Is a Forward Deployed Engineer?',
  plainLanguage:
    'A Forward Deployed Engineer works directly with customer teams to understand how they operate, then designs, builds, deploys, and improves software in that environment.',
  contextNote:
    'Instead of shipping disconnected prototypes, an FDE sits at the intersection of customer operations, backend integration, applied AI, and production reliability.',
  responsibilities: [
    {
      number: '01',
      title: 'Understand the business',
      summary:
        'Find where counselors lose time and define a measurable pilot metric before writing code.',
      exampleLabel: 'Admissions example',
      example:
        'Audit 40 incoming WhatsApp and web inquiries to uncover repetitive eligibility and batch-date lookups, then set draft-preparation time as the pilot baseline.',
    },
    {
      number: '02',
      title: 'Build the solution',
      summary:
        'Connect the course catalog, batch schedule, and sandbox CRM into a grounded workflow.',
      exampleLabel: 'Integration example',
      example:
        'Wire FastAPI endpoints, idempotent webhook listeners, pgvector syllabus retrieval, and a LangGraph approval gate so every response cites verified academy documents.',
    },
    {
      number: '03',
      title: 'Own the rollout',
      summary:
        'Evaluate quality, train users, monitor the pilot, and hand the system over cleanly.',
      exampleLabel: 'Rollout example',
      example:
        'Run regression checks on stale batch dates, coach counselors through review states, track latency and token cost in production, and deliver an operations runbook.',
    },
  ] as ResponsibilityItem[],
};

export const COURSE_OUTCOMES: OutcomeItem[] = [
  {
    number: '01',
    title: 'Scope pilots from ambiguous requests',
    detail:
      'Run structured customer discovery and turn a broad automation request into a concrete, bounded pilot charter.',
  },
  {
    number: '02',
    title: 'Map EdTech operations & baselines',
    detail:
      'Map an EdTech admissions workflow, identify system and stakeholder owners, and establish a measurable business baseline.',
  },
  {
    number: '03',
    title: 'Build APIs and customer integrations',
    detail:
      'Build reliable APIs and integrate customer data, idempotent webhooks, authentication, and external CRM systems.',
  },
  {
    number: '04',
    title: 'Ship cited RAG with human approval',
    detail:
      'Build a retrieval-augmented assistant with verifiable citations and a stateful LangGraph workflow requiring counselor sign-off.',
  },
  {
    number: '05',
    title: 'Evaluate, deploy, and monitor AI',
    detail:
      'Evaluate answer accuracy and citation fidelity, ship through CI/CD release gates, and monitor reliability, latency, and cost.',
  },
  {
    number: '06',
    title: 'Run pilots and complete handover',
    detail:
      'Run a structured user acceptance pilot, present before-and-after results to stakeholders, and hand over a maintainable system.',
  },
];

export const PORTFOLIO_ARTIFACTS: PortfolioArtifact[] = [
  {
    title: 'Deployed sandbox app',
    format: 'Live URL',
    description:
      'Cloud-hosted Admissions & Enrollment Copilot running against synthetic catalog, batch, and CRM APIs.',
  },
  {
    title: 'Source repository',
    format: 'GitHub',
    description:
      'Clean FastAPI, LangGraph, pgvector, Docker, and GitHub Actions codebase with automated tests.',
  },
  {
    title: 'Architecture diagram',
    format: 'System spec',
    description:
      'Data flow, webhook idempotency boundaries, approval state machine, and rollback paths.',
  },
  {
    title: 'Evaluation report',
    format: 'QA benchmark',
    description:
      'Test suite results covering groundedness, stale batch detection, conflicting facts, and access controls.',
  },
  {
    title: 'Operations runbook',
    format: 'Markdown / PDF',
    description:
      'Alert thresholds, fallback behavior, incident triage steps, and version rollback instructions.',
  },
  {
    title: 'Stakeholder presentation',
    format: 'Executive review',
    description:
      'Baseline vs. pilot comparison, cost-per-workflow breakdown, trade-offs, and go/no-go recommendation.',
  },
];

export const CAPSTONE_DATA = {
  heading: 'Build the Jeevi Academy Admissions and Enrollment Copilot',
  intro:
    'Rather than assembling disconnected mini-demos, every module advances one realistic customer deployment from initial discovery through stakeholder handover.',
  milestones: [
    {
      step: '01',
      phase: 'Modules 01–03',
      title: 'Map the EdTech business workflow and agree on a pilot',
      detail:
        'Interview synthetic admissions personas, trace inquiry bottlenecks, choose rules vs. AI boundaries, and write the pilot charter.',
    },
    {
      step: '02',
      phase: 'Modules 04–05',
      title: 'Connect synthetic learner inquiries, course content, and a sandbox CRM',
      detail:
        'Design REST contracts, index approved syllabus documents, and process inquiry webhooks safely without duplicate leads.',
    },
    {
      step: '03',
      phase: 'Modules 06–07',
      title: 'Build cited course answers and counselor-approved follow-up',
      detail:
        'Implement grounded RAG responses, live batch lookup tools, and LangGraph human-in-the-loop approval and edit states.',
    },
    {
      step: '04',
      phase: 'Modules 08–10',
      title: 'Evaluate quality, deploy, observe, and demonstrate rollback',
      detail:
        'Gate releases with regression datasets, containerize with Docker and GitHub Actions, inspect traces and cost, and run a rollback drill.',
    },
    {
      step: '05',
      phase: 'Modules 11–12',
      title: 'Present pilot findings and hand over the application',
      detail:
        'Conduct a simulated counselor UAT pilot, compare results against the baseline, and deliver the final demo and operations runbook.',
    },
  ] as CapstoneMilestone[],
  workflowStages: [
    {
      id: 'inquiry',
      label: 'Learner Inquiry',
      system: 'Webhook / Intake API',
      note: 'Captured with idempotency key',
    },
    {
      id: 'lookup',
      label: 'Course & Batch Lookup',
      system: 'pgvector + Schedule API',
      note: 'Verified syllabus & live dates',
    },
    {
      id: 'draft',
      label: 'Cited Draft',
      system: 'RAG + Structured Output',
      note: 'Inline citations, zero guesswork',
    },
    {
      id: 'approval',
      label: 'Counselor Approval',
      system: 'LangGraph Human Gate',
      note: 'Approve, edit, or return',
    },
    {
      id: 'crm',
      label: 'Sandbox CRM Update',
      system: 'Audit Log + CRM API',
      note: 'Logged with counselor ID',
    },
  ] as WorkflowStage[],
  simulatedMeasures: [
    {
      metric: 'Time to prepare an approved reply',
      baseline: '14 min (simulated baseline)',
      simulatedPilot: '3.5 min (simulated pilot)',
      whyItMatters:
        'Measures counselor time saved when syllabus citations and batch dates are pre-assembled.',
    },
    {
      metric: 'Follow-up completion within SLA',
      baseline: '62% (simulated baseline)',
      simulatedPilot: '91% (simulated pilot)',
      whyItMatters:
        'Tracks whether queued drafts help teams close inquiries before prospects drop off.',
    },
    {
      metric: 'Counselor adoption rate',
      baseline: '0% (manual process)',
      simulatedPilot: '84% weekly active (simulated)',
      whyItMatters:
        'Verifies that human reviewers trust the copilot enough to use it daily without bypassing it.',
    },
    {
      metric: 'Grounded answer & citation quality',
      baseline: 'Manual spot checks',
      simulatedPilot: '96% rubric pass (simulated)',
      whyItMatters:
        'Ensures every reply references approved course catalogs and escalates missing policies.',
    },
    {
      metric: 'Cost per completed workflow',
      baseline: 'Unmeasured',
      simulatedPilot: '₹1.80 / inquiry (simulated)',
      whyItMatters:
        'Keeps token usage, retrieval calls, and retries within predictable pilot unit economics.',
    },
  ] as SimulatedMeasure[],
};

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    title: 'Software & Full-Stack Engineers',
    fit: '1–6+ years building web or backend systems',
    focus:
      'Add customer discovery, RAG evaluation, stateful agentic approval flows, and LLMOps delivery to your engineering foundation.',
  },
  {
    title: 'DevOps, Cloud & SRE Professionals',
    fit: 'Engineers operating CI/CD, containers, and cloud workloads',
    focus:
      'Bridge infrastructure reliability with AI application pipelines, observability traces, token cost controls, and customer-facing pilots.',
  },
  {
    title: 'Solutions & Implementation Engineers',
    fit: 'Customer-facing engineers who write production scripts or APIs',
    focus:
      'Formalize discovery-to-deployment engineering with FastAPI integrations, cited AI assistants, and auditable rollout playbooks.',
  },
  {
    title: 'Strong-Foundation Freshers',
    fit: 'Graduates comfortable with code, SQL, APIs, and Git',
    focus:
      'Build an end-to-end deployable portfolio piece and practice real stakeholder walkthroughs rather than toy notebooks.',
  },
];

export const PREREQUISITES: string[] = [
  'Basic Python or TypeScript programming (functions, classes, async HTTP calls)',
  'Working familiarity with REST APIs and JSON payloads',
  'Foundational SQL queries and relational table concepts',
  'Git branching, commits, and pull-request workflows',
  'Comfort debugging code and reading stack traces locally',
];

export const CORE_TOOLS: CoreTool[] = [
  { name: 'Python', role: 'Core application & evaluation scripting', environment: 'Local lab' },
  { name: 'FastAPI', role: 'Typed REST APIs & idempotent webhooks', environment: 'Local & cloud' },
  { name: 'PostgreSQL + pgvector', role: 'Operational CRM state & vector retrieval', environment: 'Local & cloud' },
  { name: 'LangGraph', role: 'Stateful agentic workflows & human approval', environment: 'Local & cloud' },
  { name: 'Docker', role: 'Reproducible containers for staging & prod', environment: 'Local & cloud' },
  { name: 'GitHub Actions', role: 'Automated tests, eval gates & CI/CD releases', environment: 'Cloud sandbox' },
  { name: 'Langfuse / OpenTelemetry', role: 'Traces, latency, token cost & incident logs', environment: 'Cloud sandbox' },
];

export const PROGRAM_DETAILS = {
  instructors: [
    {
      name: 'Deenadayalan Manickam',
      role: 'Founder & Lead Architect, Jeevi Academy',
      experience: '20+ years in industry (including 15 years in Singapore)',
      credentials: [
        'AWS Certified',
        'Generative AI Certified',
        'DevOps & Cloud Architect',
        'Interaction Design & Design Thinking',
        'CSPO',
      ],
      bio: 'Leads Jeevi Academy’s hands-on cloud, DevOps, and AI deployment programs, combining enterprise solution architecture with human-centered discovery and practical production delivery.',
    },
  ] as InstructorProfile[],
  deliveryFormats: [
    {
      mode: 'Live Instructor-Led Online',
      schedule: 'Interactive mentor sessions + guided lab hours',
      detail:
        'Live cohort workshops, architecture walkthroughs, code reviews, and guided debugging from anywhere.',
    },
    {
      mode: 'Classroom Training (Chennai)',
      schedule: 'In-person sessions at Chromepet campus',
      detail:
        'Hands-on classroom delivery at Jeevi Academy, New Colony, Chromepet, Chennai with direct instructor feedback.',
    },
    {
      mode: 'Corporate & Team Enablement',
      schedule: 'Tailored to engineering & solutions teams',
      detail:
        'Structured pilot-delivery training adapted for organizations upskilling developers into Forward Deployed Engineers.',
    },
  ] as DeliveryFormat[],
  careerSupport: [
    {
      title: 'Capstone & architecture review',
      description:
        'Line-by-line feedback on your deployed copilot repository, evaluation report, and operations runbook.',
    },
    {
      title: 'Resume & portfolio positioning',
      description:
        'Translate your 12-module deployment artifacts into clear project impact tailored for AI and FDE job descriptions.',
    },
    {
      title: 'Technical & stakeholder mock interviews',
      description:
        'Practice both system-integration coding rounds and customer discovery / pilot-scoping case discussions.',
    },
    {
      title: 'Placement assistance',
      description:
        'Ongoing interview preparation and placement support aligned with Jeevi Academy’s professional career track.',
    },
  ] as CareerSupportItem[],
  // Keep empty until verified FDE alumni testimonials are published; UI hides empty sections automatically.
  testimonials: [] as TestimonialItem[],
};
