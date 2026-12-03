export type CareerProfileId =
  | 'fresher'
  | 'software-dev'
  | 'devops-sre'
  | 'solutions-impl';

export interface CareerProfile {
  id: CareerProfileId;
  tabLabel: string;
  backgroundTitle: string;
  startingPoint: string;
  targetRoles: string[];
  skillsAdded: string[];
  portfolioAngle: string;
}

export type ExperienceBandId = '0-2' | '3-5' | '6-9';

export interface SalaryBenchmarkBand {
  id: ExperienceBandId;
  label: string;
  middle50Low: number;
  middle50High: number;
  median: number;
  rangeDisplay: string;
  medianDisplay: string;
  contextNote: string;
}

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: 'fresher',
    tabLabel: 'Fresher (Strong Coding)',
    backgroundTitle: 'Fresher with solid coding foundations',
    startingPoint:
      'Comfortable with Python or TypeScript, SQL, Git, and basic APIs; ready to graduate from coursework to deployable systems.',
    targetRoles: [
      'Junior AI Application Developer',
      'Associate AI Engineer',
      'Technical Implementation Associate',
    ],
    skillsAdded: [
      'End-to-end API & webhook integration without duplicate state bugs',
      'Grounded RAG pipelines with pgvector and inline document citations',
      'Automated evaluation testing, Docker packaging, and stakeholder demos',
    ],
    portfolioAngle:
      'Differentiates you from notebook-only portfolios with a live deployed sandbox app, eval suite, and operations runbook.',
  },
  {
    id: 'software-dev',
    tabLabel: 'Software / Full-Stack',
    backgroundTitle: 'Software or Full-Stack Developer',
    startingPoint:
      'Builds production web apps or backend services; looking to move into customer-facing AI engineering and end-to-end solution delivery.',
    targetRoles: [
      'AI Application Engineer',
      'Applied AI Engineer',
      'AI Solutions Engineer',
      'Forward Deployed Engineer (aligned with prior experience)',
    ],
    skillsAdded: [
      'Structured customer discovery, pilot scoping, and business KPI framing',
      'Stateful LangGraph agentic workflows with human-in-the-loop approval',
      'AI quality evaluation datasets, regression gates, and token cost tracking',
    ],
    portfolioAngle:
      'Demonstrates full ownership from ambiguous customer request to measurable production rollout.',
  },
  {
    id: 'devops-sre',
    tabLabel: 'DevOps / Cloud / SRE',
    backgroundTitle: 'DevOps, Cloud, or SRE Professional',
    startingPoint:
      'Operates CI/CD pipelines, containers, and cloud environments; expanding into reliable AI deployments and LLMOps platforms.',
    targetRoles: [
      'AI Deployment Engineer',
      'LLMOps Engineer',
      'AI Platform Engineer',
      'Deployment-focused Forward Deployed Engineer',
    ],
    skillsAdded: [
      'AI application architecture with FastAPI, pgvector, and LangGraph',
      'Evaluation-gated CI/CD, prompt/config versioning (MLflow), and rollback drills',
      'LLM trace observability, latency/cost guardrails, and UAT pilot handover',
    ],
    portfolioAngle:
      'Pairs your existing cloud reliability depth with real AI workflow debugging and customer rollout ownership.',
  },
  {
    id: 'solutions-impl',
    tabLabel: 'Solutions / Implementation',
    backgroundTitle: 'Solutions or Implementation Engineer with coding experience',
    startingPoint:
      'Works closely with customer stakeholders and enterprise integrations; wants deeper production AI engineering capability.',
    targetRoles: [
      'AI Implementation Engineer',
      'AI Solutions Engineer',
      'Forward Deployed Engineer',
    ],
    skillsAdded: [
      'Production-grade FastAPI integrations, webhook retries, and CRM idempotency',
      'Cited RAG systems and policy-safe escalation guardrails',
      'Quantitative pilot evaluation, cost modeling, and runbook-backed handovers',
    ],
    portfolioAngle:
      'Proves you can both run the customer discovery room and ship the production code yourself.',
  },
];

export const HYREZY_BENCHMARKS: SalaryBenchmarkBand[] = [
  {
    id: '0-2',
    label: '0–2 years',
    middle50Low: 4,
    middle50High: 9.1,
    median: 6,
    rangeDisplay: '₹4–9.1 LPA',
    medianDisplay: '₹6 LPA',
    contextNote:
      'Entry-level & associate AI application and implementation roles across India.',
  },
  {
    id: '3-5',
    label: '3–5 years',
    middle50Low: 6.2,
    middle50High: 15,
    median: 10,
    rangeDisplay: '₹6.2–15 LPA',
    medianDisplay: '₹10 LPA',
    contextNote:
      'Mid-level applied AI, AI solutions, and LLMOps engineers with prior software or cloud experience.',
  },
  {
    id: '6-9',
    label: '6–9 years',
    middle50Low: 14,
    middle50High: 33,
    median: 24,
    rangeDisplay: '₹14–33 LPA',
    medianDisplay: '₹24 LPA',
    contextNote:
      'Senior AI engineers, lead deployment engineers, and experienced FDE roles owning customer rollouts.',
  },
];

export const GLASSDOOR_FDE_BENCHMARK = {
  title: 'Forward Deployed Engineer · India Base Pay Benchmark',
  averageBasePay: '~₹12.5 LPA',
  payType: 'Average base pay (excludes variable bonus & equity)',
  submissionsCount: '53 submissions',
  sourceDate: 'Glassdoor India · August 2026',
  note: 'Reported across all experience levels. Base pay reflects fixed salary only, whereas annual CTC figures above typically include fixed pay, variable components, and benefits.',
};

export const BENCHMARK_DISCLAIMER =
  'Public market benchmarks are shown for career planning only and are not salary guarantees. Individual offers depend on target role, prior experience, employer, interview performance, and location.';

export const CAREER_REFERENCE_LINKS = [
  {
    label: 'HyrEzy AI Talent Map India 2026 (Sep 2026 CTC Data)',
    url: 'https://hyrezy.com/reports/ai-talent-map-india-2026/',
  },
  {
    label: 'Glassdoor India — Forward Deployed Engineer Salary (Aug 2026)',
    url: 'https://www.glassdoor.co.in/Salaries/india-forward-deployed-engineer-salary-SRCH_IL.0%2C5_IN115_KO6%2C31.htm',
  },
  {
    label: 'Google Careers — Generative AI Forward Deployed Engineer Role Example',
    url: 'https://www.google.com/about/careers/applications/jobs/results/131581769722798790-generative-ai-forward-deployed-engineer/',
  },
];
