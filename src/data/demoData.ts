export type DemoScenarioId = 'course-fit' | 'next-batch' | 'counselor-review';

export interface DemoCitation {
  sourceName: string;
  section: string;
  endpointOrDoc: string;
  excerpt: string;
}

export interface DemoScenario {
  id: DemoScenarioId;
  code: 'A' | 'B' | 'C';
  tabLabel: string;
  shortTitle: string;
  persona: string;
  channel: string;
  inquiry: string;
  sourcesConsulted: DemoCitation[];
  responseLabel: string;
  responseBody: string;
  nextAction: string;
  supportsApproval: boolean;
  defaultStatus: string;
}

export interface SandboxLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  status: 'logged' | 'pending' | 'approved' | 'changes_requested';
}

export const HERO_PREVIEW_DATA = {
  leadId: 'INQ-4082',
  learnerName: 'Karthik R. (Synthetic)',
  learnerRole: 'Backend Developer · 3 yrs Python',
  inquiry:
    'I have 3 years of Python & FastAPI experience. Does the FDE course cover deploying RAG workflows with human approval, and when is the next batch?',
  citedAnswer:
    'Yes—Modules 06 and 07 cover cited RAG with pgvector and stateful LangGraph human-approval workflows, followed by Docker and GitHub Actions deployment in Module 09. Current cohort dates are confirmed through admissions.',
  citations: [
    'syllabus_fde_v1.md §Modules 06–09',
    'GET /sandbox/batches?course=fde',
  ],
  approvalState: 'Awaiting Counselor Approval',
  activityLog: [
    { time: '10:14:02', event: 'Webhook received · idempotency_key=wh_4082' },
    { time: '10:14:03', event: 'Retrieved 2 verified syllabus chunks + batch schedule' },
    { time: '10:14:04', event: 'LangGraph paused at counselor_review gate' },
  ],
};

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'course-fit',
    code: 'A',
    tabLabel: 'Scenario A · Course Fit',
    shortTitle: 'A learner asks which course suits their experience',
    persona: 'Ananya S. · Full-Stack Engineer (2.5 yrs TypeScript & SQL)',
    channel: 'Web Admissions Intake (Synthetic)',
    inquiry:
      'I build Node.js and TypeScript APIs today and know SQL, but I have only written basic Python scripts. Should I start with DevOps or the Forward Deployed Engineer course?',
    sourcesConsulted: [
      {
        sourceName: 'FDE Prerequisites Guide',
        section: 'Section 2.1 · Entry Foundations',
        endpointOrDoc: 'doc://catalog/fde-prerequisites.md',
        excerpt:
          'Requires basic Python or TypeScript, REST APIs, SQL, Git, and local debugging.',
      },
      {
        sourceName: 'Course Comparison Matrix',
        section: 'DevOps vs. FDE Outcomes',
        endpointOrDoc: 'doc://catalog/program-comparison.md',
        excerpt:
          'FDE focuses on customer discovery, RAG/LangGraph integration, and AI deployment; DevOps focuses on Kubernetes, Terraform, and infrastructure.',
      },
    ],
    responseLabel: 'Cited Copilot Recommendation',
    responseBody:
      'You meet the prerequisites for the Forward Deployed Engineer Course—your TypeScript, REST API, and SQL background aligns directly with Modules 04–07, and early Python labs start from foundational scripting. Choose FDE if you want to build and deploy customer-facing AI workflows; choose DevOps if your primary goal is cloud infrastructure and Kubernetes operations.',
    nextAction:
      'Offer to share the 12-module FDE syllabus and route to a counselor if the learner wants a 10-minute background check.',
    supportsApproval: false,
    defaultStatus: 'Cited answer ready · No CRM write required',
  },
  {
    id: 'next-batch',
    code: 'B',
    tabLabel: 'Scenario B · Next Batch',
    shortTitle: 'A learner asks for the next available batch',
    persona: 'Praveen K. · Cloud Support Engineer (4 yrs AWS)',
    channel: 'WhatsApp Admissions Sandbox (Synthetic)',
    inquiry:
      'Hi, I am based in Chennai and prefer weekend or evening sessions. When does the next Forward Deployed Engineer batch start and what are the fees?',
    sourcesConsulted: [
      {
        sourceName: 'Sandbox Batch Schedule API',
        section: 'Live Schedule Lookup',
        endpointOrDoc: 'GET /api/sandbox/batches?track=fde&city=chennai',
        excerpt:
          '{ "track": "FDE", "published_start_date": null, "modes": ["Live Online", "Chromepet Classroom"], "fee_quote": "counselor_confirmed" }',
      },
      {
        sourceName: 'Admissions Escalation Policy',
        section: 'Section 4.3 · Unpublished Pricing & Dates',
        endpointOrDoc: 'doc://policies/admissions-escalation.md',
        excerpt:
          'Never invent start dates or fee numbers. State available delivery modes and escalate to a counselor for current cohort schedules.',
      },
    ],
    responseLabel: 'Policy-Safe Cited Response',
    responseBody:
      'The Forward Deployed Engineer Course is offered both Live Online and in-person at our Chromepet, Chennai campus. Exact start dates and fee details for the upcoming cohort are confirmed directly by our admissions counselors—I have flagged your preference for evening/weekend schedules so a counselor can share the latest sheet.',
    nextAction:
      'Queue a counselor callback task in the sandbox CRM with delivery mode preference (Chennai / Online) and avoid guessing dates.',
    supportsApproval: false,
    defaultStatus: 'Escalated safely · Guardrail prevented date hallucination',
  },
  {
    id: 'counselor-review',
    code: 'C',
    tabLabel: 'Scenario C · Counselor Review',
    shortTitle: 'A counselor reviews a follow-up draft',
    persona: 'Counselor Queue · Lead #INQ-4119 (Meera V., Solutions Engineer)',
    channel: 'LangGraph Human-in-the-Loop Gate (Synthetic)',
    inquiry:
      'Follow-up triggered 48 hours after syllabus download: Learner asked whether the capstone uses real student data and whether she needs a paid OpenAI/cloud bill.',
    sourcesConsulted: [
      {
        sourceName: 'Sandbox Lead History API',
        section: 'CRM Context Lookup',
        endpointOrDoc: 'GET /api/sandbox/crm/leads/INQ-4119',
        excerpt:
          '{ "lead_id": "INQ-4119", "role": "Solutions Engineer", "stage": "Syllabus Downloaded", "consent": true }',
      },
      {
        sourceName: 'Lab Environment & Privacy FAQ',
        section: 'Section 3.2 · Synthetic Data & Local Labs',
        endpointOrDoc: 'doc://catalog/fde-faq-verified.md',
        excerpt:
          'All labs use synthetic learner records—never real student PII. Early labs run locally before deploying to a sandbox cloud environment.',
      },
    ],
    responseLabel: 'Pending Follow-Up Draft for Counselor Sign-Off',
    responseBody:
      'Hi Meera — thanks for reviewing the Forward Deployed Engineer syllabus. To answer your two questions: (1) all labs and the Admissions Copilot capstone use deterministic synthetic records, never live student PII; and (2) early labs run locally on your machine with low-cost/sandbox configurations for the final cloud deployment. Would you like me to share upcoming cohort timings?',
    nextAction:
      'Counselor action required: Approve to log follow-up in the sandbox CRM, or Request Changes to return the draft for revision.',
    supportsApproval: true,
    defaultStatus: 'Pending Counselor Review',
  },
];

export const INITIAL_SANDBOX_LOG: SandboxLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '10:40:12',
    actor: 'Intake Webhook',
    action: 'Lead INQ-4119 synced (idempotency_key=wh_4119)',
    target: 'Sandbox CRM',
    status: 'logged',
  },
  {
    id: 'log-2',
    timestamp: '10:40:14',
    actor: 'RAG Copilot',
    action: 'Generated cited follow-up draft using 2 verified sources',
    target: 'LangGraph State',
    status: 'pending',
  },
];

export interface DecisionOption {
  id: string;
  label: string;
  feedback: string;
  scopeImpact: string;
  recommended?: boolean;
}

export interface DecisionStep {
  id: 'discovery' | 'workflow' | 'metric';
  stepNumber: string;
  title: string;
  prompt: string;
  options: DecisionOption[];
}

export const DECISION_SIMULATOR_DATA = {
  heading: 'Make the Call as a Forward Deployed Engineer',
  customerQuote:
    '“Our counselors keep answering the same questions. Can AI automate admissions?”',
  customerAttribution: 'Admissions Operations Lead · Initial Discovery Call',
  steps: [
    {
      id: 'discovery',
      stepNumber: 'Step 01',
      title: 'Discovery follow-up question',
      prompt: 'Which question do you ask first before proposing an architecture?',
      options: [
        {
          id: 'ask-volume-exceptions',
          label:
            '“Which 5 recurring questions consume the most counselor time, and where do answers change weekly?”',
          feedback:
            'Strong FDE instinct: separating stable syllabus facts from fast-changing batch dates prevents early hallucinations.',
          scopeImpact: 'Discovery grounded in top recurring inquiries and volatility boundaries.',
          recommended: true,
        },
        {
          id: 'ask-llm-vendor',
          label:
            '“Which LLM provider and vector database do you want us to buy first?”',
          feedback:
            'Jumping straight to tool selection risks automating a messy process before confirming data ownership and failure modes.',
          scopeImpact: 'Tool-first framing requires re-validating counselor bottlenecks before build.',
        },
        {
          id: 'ask-full-replace',
          label:
            '“Can we turn off human counselors for first-touch WhatsApp replies next week?”',
          feedback:
            'Removing human review on day one creates high brand and pricing-error risk before you have an evaluation baseline.',
          scopeImpact: 'High-autonomy request must be de-risked with guardrails before pilot launch.',
        },
      ],
    },
    {
      id: 'workflow',
      stepNumber: 'Step 02',
      title: 'First pilot workflow',
      prompt: 'Which workflow belongs in the initial 4-week pilot?',
      options: [
        {
          id: 'pilot-cited-copilot',
          label:
            'Cited course & batch draft assistant with mandatory counselor approval before sending.',
          feedback:
            'Practical pilot scope: counselors keep final accountability while saving minutes on every syllabus and batch lookup.',
          scopeImpact: 'Human-in-the-loop cited draft copilot integrated with sandbox catalog & CRM.',
          recommended: true,
        },
        {
          id: 'pilot-autonomous-closing',
          label:
            'Fully autonomous chatbot that negotiates discounts and registers learners directly.',
          feedback:
            'Autonomous fee negotiation carries severe policy and billing risk for a first pilot without proven accuracy.',
          scopeImpact: 'Over-scoped autonomous enrollment workflow with elevated compliance risk.',
        },
        {
          id: 'pilot-static-faq',
          label:
            'A static FAQ search box disconnected from batch schedules and the CRM.',
          feedback:
            'Low technical risk, but it leaves counselors copying batch schedules and logging follow-ups manually.',
          scopeImpact: 'Read-only FAQ lookup with limited measurable impact on counselor workload.',
        },
      ],
    },
    {
      id: 'metric',
      stepNumber: 'Step 03',
      title: 'Primary success metric',
      prompt: 'Which metric defines pilot success in the go/no-go review?',
      options: [
        {
          id: 'metric-time-and-quality',
          label:
            'Median time to prepare an approved, accurately cited reply (paired with citation pass rate).',
          feedback:
            'Directly ties engineering output to counselor capacity while protecting answer accuracy against shortcuts.',
          scopeImpact: 'Success measured by approved reply prep time + citation accuracy rubric.',
          recommended: true,
        },
        {
          id: 'metric-prompt-count',
          label: 'Total number of AI prompts generated during the pilot month.',
          feedback:
            'Raw usage counts can rise even when counselors discard bad drafts, making it a weak business measure.',
          scopeImpact: 'Activity-only metric; needs pairing with approval rate before stakeholder review.',
        },
        {
          id: 'metric-zero-counselors',
          label: 'Percentage of inquiries answered with zero human review.',
          feedback:
            'Optimizing purely for zero human touch incentivizes risky guesses on fees and eligibility during an early pilot.',
          scopeImpact: 'Deflection-only target risks unverified claims unless backed by strict eval gates.',
        },
      ],
    },
  ] as DecisionStep[],
};
