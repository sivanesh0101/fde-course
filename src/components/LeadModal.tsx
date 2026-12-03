import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  X,
} from 'lucide-react';
import {
  BATCH_CONFIG,
  COUNTRY_CODES,
  JEEVI_CONTACT,
  LEAD_ROLE_OPTIONS,
} from '../data/batchData';
import { trackEvent } from '../lib/analytics';

interface LeadModalProps {
  isOpen: boolean;
  triggerSource: string;
  onClose: () => void;
}

interface LeadFormValues {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  currentRole: string;
  consent: boolean;
}

interface LeadFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  currentRole?: string;
  consent?: string;
}

type SubmissionStatus = 'idle' | 'submitting' | 'succeeded' | 'handoff' | 'error';

const INITIAL_VALUES: LeadFormValues = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  currentRole: '',
  consent: false,
};

export const LeadModal: React.FC<LeadModalProps> = ({
  isOpen,
  triggerSource,
  onClose,
}) => {
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    trackEvent('lead_form_open', { source: triggerSource });
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, triggerSource, onClose]);

  if (!isOpen) return null;

  const validate = (form: LeadFormValues): LeadFormErrors => {
    const nextErrors: LeadFormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Enter a valid phone number (7–15 digits).';
    }
    if (!form.currentRole) {
      nextErrors.currentRole = 'Please select your current role.';
    }
    if (!form.consent) {
      nextErrors.consent =
        'Please confirm consent so Jeevi Academy admissions can contact you.';
    }
    return nextErrors;
  };

  const buildInquirySummary = () => {
    return [
      'Course: Forward Deployed Engineer Course',
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.countryCode} ${values.phone.trim()}`,
      `Current Role: ${values.currentRole}`,
      'Request: Current batch dates, delivery options, and fee details.',
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setServerError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = BATCH_CONFIG.submissionEndpoint;

    // If no live CRM submission endpoint is configured, direct user honestly to Jeevi Academy's verified contact channel
    if (!endpoint) {
      setStatus('handoff');
      trackEvent('lead_form_contact_handoff', {
        source: triggerSource,
        role_category: values.currentRole,
      });
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          course: 'forward-deployed-engineer-course',
          source: triggerSource,
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: `${values.countryCode}${values.phone.replace(/\D/g, '')}`,
          currentRole: values.currentRole,
          contactConsent: values.consent,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('succeeded');
      trackEvent('lead_form_submit_success', {
        source: triggerSource,
        role_category: values.currentRole,
      });
    } catch {
      setStatus('error');
      setServerError(
        'We could not reach the admissions CRM endpoint right now. You can submit directly through Jeevi Academy’s verified contact page below.'
      );
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildInquirySummary());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleCloseReset = () => {
    if (status === 'succeeded' || status === 'handoff') {
      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus('idle');
      setServerError('');
    }
    onClose();
  };

  const mailtoHref = `mailto:${JEEVI_CONTACT.email}?subject=${encodeURIComponent(
    'Batch Details Request — Forward Deployed Engineer Course'
  )}&body=${encodeURIComponent(buildInquirySummary())}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseReset();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0068D6]">
              Jeevi Academy Admissions
            </p>
            <h2
              id="lead-modal-title"
              className="mt-0.5 text-lg font-bold text-slate-900"
            >
              Get Batch Details &amp; Fee Schedule
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseReset}
            aria-label="Close batch details form"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {status === 'succeeded' ? (
            /* Shown ONLY when real endpoint returns HTTP 2xx */
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-teal-200 bg-[#F0FDFA] p-4">
                <CheckCircle2
                  className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Batch Details Request Received
                  </h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    Thank you. A Jeevi Academy admissions counselor will share
                    upcoming cohort dates, schedules, and program fees shortly.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseReset}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors cursor-pointer"
              >
                Return to Course Page
              </button>
            </div>
          ) : status === 'handoff' ? (
            /* Honest verified contact page handoff when CRM endpoint is not attached */
            <div className="space-y-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-900">
                  Complete your inquiry on Jeevi Academy’s verified contact page
                </p>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Direct CRM submission is not connected in this preview
                  environment, so no record has been submitted automatically.
                  Use your validated details below to reach admissions directly.
                </p>
              </div>

              <pre className="text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 whitespace-pre-wrap">
                {buildInquirySummary()}
              </pre>

              <div className="space-y-2.5">
                <a
                  href={JEEVI_CONTACT.contactPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors"
                >
                  <span>Open Jeevi Academy Contact Page</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Admissions</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copiedSummary ? 'Copied' : 'Copy Details'}</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>Admissions desk: {JEEVI_CONTACT.phoneDisplay}</span>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="text-[#0068D6] font-semibold hover:underline cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {status === 'error' && serverError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-900 flex items-start gap-2.5"
                >
                  <AlertCircle
                    className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p>{serverError}</p>
                    <a
                      href={JEEVI_CONTACT.contactPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold underline"
                    >
                      <span>Visit Jeevi Academy Contact Page</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label
                  htmlFor="lead-full-name"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Full name <span className="text-red-600">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="lead-full-name"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => {
                    setValues({ ...values, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'lead-name-error' : undefined}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0068D6]'
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="lead-name-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="lead-email"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Email address <span className="text-red-600">*</span>
                </label>
                <input
                  id="lead-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => {
                    setValues({ ...values, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'lead-email-error' : undefined}
                  placeholder="you@example.com"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none ${
                    errors.email
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0068D6]'
                  }`}
                />
                {errors.email && (
                  <p
                    id="lead-email-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone with Country Code */}
              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Phone number <span className="text-red-600">*</span>
                </label>
                <div className="flex gap-2">
                  <label htmlFor="lead-country-code" className="sr-only">
                    Country code
                  </label>
                  <select
                    id="lead-country-code"
                    value={values.countryCode}
                    onChange={(e) =>
                      setValues({ ...values, countryCode: e.target.value })
                    }
                    className="w-32 shrink-0 px-2.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-[#0068D6] focus:outline-none"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <input
                    id="lead-phone"
                    type="tel"
                    autoComplete="tel-national"
                    value={values.phone}
                    onChange={(e) => {
                      setValues({ ...values, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                    placeholder="98765 43210"
                    className={`flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none font-mono ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0068D6]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p
                    id="lead-phone-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Current Role */}
              <div>
                <label
                  htmlFor="lead-current-role"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Current role <span className="text-red-600">*</span>
                </label>
                <select
                  id="lead-current-role"
                  value={values.currentRole}
                  onChange={(e) => {
                    setValues({ ...values, currentRole: e.target.value });
                    if (errors.currentRole)
                      setErrors({ ...errors, currentRole: undefined });
                  }}
                  aria-invalid={Boolean(errors.currentRole)}
                  aria-describedby={
                    errors.currentRole ? 'lead-role-error' : undefined
                  }
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-slate-900 focus:outline-none ${
                    errors.currentRole
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0068D6]'
                  }`}
                >
                  <option value="">Select your current background</option>
                  {LEAD_ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                {errors.currentRole && (
                  <p
                    id="lead-role-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {errors.currentRole}
                  </p>
                )}
              </div>

              {/* Contact Consent */}
              <div className="pt-1">
                <label className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed cursor-pointer">
                  <input
                    id="lead-consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => {
                      setValues({ ...values, consent: e.target.checked });
                      if (errors.consent)
                        setErrors({ ...errors, consent: undefined });
                    }}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={
                      errors.consent ? 'lead-consent-error' : undefined
                    }
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0068D6] focus:ring-[#0068D6]"
                  />
                  <span>
                    I agree to be contacted by Jeevi Academy admissions via phone,
                    WhatsApp, or email regarding Forward Deployed Engineer Course
                    batch dates and fees. Read our{' '}
                    <a
                      href={JEEVI_CONTACT.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0068D6] underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p
                    id="lead-consent-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {errors.consent}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {status === 'submitting'
                  ? 'Sending request...'
                  : 'Request Batch Details'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
