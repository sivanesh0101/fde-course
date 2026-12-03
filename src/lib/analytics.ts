/**
 * Reusable non-PII analytics dispatcher for Jeevi Academy pages.
 * Reuses existing GTM dataLayer / gtag if loaded by the host site and
 * explicitly strips personal contact fields before dispatching.
 */

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'cta_click'
  | 'demo_scenario_select'
  | 'demo_action'
  | 'demo_completed'
  | 'decision_sim_step'
  | 'decision_sim_completed'
  | 'syllabus_search'
  | 'syllabus_phase_filter'
  | 'syllabus_download'
  | 'career_profile_tab'
  | 'salary_experience_select'
  | 'lead_form_open'
  | 'lead_form_submit_success'
  | 'lead_form_contact_handoff';

const BLOCKED_PII_KEYS = new Set([
  'name',
  'fullName',
  'email',
  'phone',
  'phoneNumber',
  'countryCode',
  'message',
  'address',
]);

function sanitizePayload(
  payload?: Record<string, string | number | boolean>
): Record<string, string | number | boolean> {
  if (!payload) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (!BLOCKED_PII_KEYS.has(key)) {
      clean[key] = value;
    }
  }
  return clean;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;

  const safeParams = {
    course_slug: 'forward-deployed-engineer-course',
    ...sanitizePayload(payload),
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...safeParams,
    });
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  }

  window.dispatchEvent(
    new CustomEvent('jeevi:analytics', {
      detail: {
        event: eventName,
        params: safeParams,
        timestamp: new Date().toISOString(),
      },
    })
  );
}
