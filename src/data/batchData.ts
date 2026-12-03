export interface BatchScheduleConfig {
  status: 'pending' | 'published';
  nextBatchDate: string | null;
  feeSummary: string | null;
  pendingCtaLabel: string;
  pendingNote: string;
  syllabusPdfUrl: string | null;
  submissionEndpoint: string | null;
}

export const JEEVI_CONTACT = {
  brandName: 'Jeevi Academy',
  websiteUrl: 'https://www.jeeviacademy.com/',
  devopsCourseUrl: 'https://www.jeeviacademy.com/devops-training-in-chennai/',
  contactPageUrl: 'https://www.jeeviacademy.com/contact-us/',
  privacyPolicyUrl: 'https://www.jeeviacademy.com/privacy-policy/',
  termsUrl: 'https://www.jeeviacademy.com/terms-and-conditions/',
  email: 'hello@jeeviacademy.com',
  counselorEmail: 'jeevicounsellor@gmail.com',
  phoneDisplay: '+91 99940 51212',
  phoneHref: 'tel:+919994051212',
  secondaryPhoneDisplay: '+91 89250 27752',
  addressLine:
    'No: 6 (Old No: 23), First Floor, 2nd Main Rd, New Colony, Chromepet, Chennai, Tamil Nadu 600044',
};

export const BATCH_CONFIG: BatchScheduleConfig = {
  status: 'pending',
  nextBatchDate: null,
  feeSummary: null,
  pendingCtaLabel: 'Request current batch details',
  pendingNote:
    'Upcoming cohort start dates, weekday/weekend timings, and program fees are confirmed directly by Jeevi Academy admissions counselors.',
  syllabusPdfUrl: import.meta.env.VITE_SYLLABUS_PDF_URL || null,
  submissionEndpoint: import.meta.env.VITE_LEAD_SUBMISSION_ENDPOINT || null,
};

export const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+61', label: 'Australia (+61)' },
] as const;

export const LEAD_ROLE_OPTIONS = [
  'Fresher / Final-Year Student',
  'Software / Full-Stack Developer',
  'DevOps / Cloud / SRE Engineer',
  'Solutions / Implementation Engineer',
  'Data / QA / Technical Analyst',
  'Engineering Manager / Team Lead',
  'Other Technical Role',
] as const;
