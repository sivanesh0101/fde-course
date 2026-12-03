export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-does-fde-do',
    question: 'What does a Forward Deployed Engineer do?',
    answer:
      'A Forward Deployed Engineer works directly with a customer team to understand how their workflow operates, builds and integrates software against their real systems, evaluates quality and reliability, and leads the pilot rollout and handover.',
  },
  {
    id: 'who-is-course-for',
    question: 'Who is this course designed for?',
    answer:
      'It is built for software and full-stack developers, DevOps/cloud/SRE engineers, technical solutions or implementation engineers, and freshers with solid coding foundations who want to deliver end-to-end customer AI deployments.',
  },
  {
    id: 'can-freshers-take',
    question: 'Can freshers take this course?',
    answer:
      'Yes—freshers with solid coding foundations in Python or TypeScript, basic SQL, REST APIs, and Git can join. Freshers typically target Junior AI Application Developer, Associate AI Engineer, and Technical Implementation Associate roles after completing the capstone.',
  },
  {
    id: 'how-much-coding',
    question: 'How much coding do I need before joining?',
    answer:
      'You do not need prior machine learning or LLM experience, but you should be comfortable writing functions and API calls in Python or TypeScript, querying relational tables in SQL, using Git, and debugging errors locally.',
  },
  {
    id: 'what-project-build',
    question: 'What project will I build?',
    answer:
      'Across all 12 modules, you build and deploy the Jeevi Academy Admissions and Enrollment Copilot: an end-to-end application that ingests learner inquiries, looks up verified course catalogs and batch schedules, drafts cited answers, pauses for counselor approval via LangGraph, updates a sandbox CRM, and ships with CI/CD, observability, and an operations runbook.',
  },
  {
    id: 'real-student-records',
    question: 'Will I work with real student records?',
    answer:
      'No. All labs, webhooks, CRM tables, and evaluation datasets use deterministic synthetic learner records and mock schedules. No real student PII or live production CRM is touched during training.',
  },
  {
    id: 'paid-api-cloud',
    question: 'Do I need a paid model API or cloud account for the labs?',
    answer:
      'Early modules run locally using Docker, PostgreSQL with pgvector, and sandbox endpoints so you can build and test without cloud friction. Later deployment and model-evaluation labs explain low-cost sandbox options and guided setup—our admissions team shares the exact lab setup guide when you request batch details.',
  },
  {
    id: 'what-jobs-apply',
    question: 'What jobs can I apply for after the course?',
    answer:
      'Depending on your prior background, learners target roles including Junior AI Application Developer, Associate AI Engineer, Applied AI Engineer, AI Solutions Engineer, AI Implementation Engineer, LLMOps / AI Deployment Engineer, and Forward Deployed Engineer.',
  },
  {
    id: 'fde-vs-general-ai',
    question: 'What is the difference between an FDE’s work and general AI engineering?',
    answer:
      'General AI engineering often centers on model architecture, training, or isolated prototypes. Forward Deployed Engineering focuses on the full customer outcome: discovery workshops, deciding between rules and AI, integrating messy customer APIs and CRMs, designing human approval flows, evaluating edge cases, and owning adoption through handover.',
  },
  {
    id: 'batch-dates-fees',
    question: 'How do I get the current batch dates and fees?',
    answer:
      'Click any “Get Batch Details” button on this page to submit your contact details and current role. Jeevi Academy’s admissions counselors will share upcoming weekday/weekend batch dates, Live Online vs. Chromepet classroom availability, and the current fee schedule.',
  },
];
