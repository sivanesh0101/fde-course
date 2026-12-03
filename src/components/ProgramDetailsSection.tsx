import React from 'react';
import { ArrowRight, MapPin, Phone, Users } from 'lucide-react';
import { PROGRAM_DETAILS } from '../data/courseData';
import { BATCH_CONFIG, JEEVI_CONTACT } from '../data/batchData';
import { trackEvent } from '../lib/analytics';

interface ProgramDetailsSectionProps {
  onOpenLeadModal: (source: string) => void;
}

export const ProgramDetailsSection: React.FC<ProgramDetailsSectionProps> = ({
  onOpenLeadModal,
}) => {
  const hasInstructors = PROGRAM_DETAILS.instructors.length > 0;
  const hasDelivery = PROGRAM_DETAILS.deliveryFormats.length > 0;
  const hasCareerSupport = PROGRAM_DETAILS.careerSupport.length > 0;
  const hasTestimonials = PROGRAM_DETAILS.testimonials.length > 0;

  return (
    <section
      id="program-details"
      aria-labelledby="program-details-heading"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
        {/* Instructor & Delivery Row */}
        {(hasInstructors || hasDelivery) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {hasInstructors && (
              <div className={hasDelivery ? 'lg:col-span-6' : 'lg:col-span-12'}>
                <p className="text-sm font-semibold text-[#0068D6] mb-2">
                  Lead mentor &amp; curriculum leadership
                </p>
                <h2
                  id="program-details-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                >
                  Guided by Industry Architects
                </h2>

                <div className="mt-6 space-y-5">
                  {PROGRAM_DETAILS.instructors.map((instructor) => (
                    <article
                      key={instructor.name}
                      className="rounded-xl border border-slate-200 bg-white p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            {instructor.name}
                          </h3>
                          <p className="text-sm font-medium text-[#0068D6]">
                            {instructor.role}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-slate-500">
                          {instructor.experience}
                        </span>
                      </div>

                      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                        {instructor.bio}
                      </p>

                      {instructor.credentials.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                          {instructor.credentials.map((cred, idx) => (
                            <React.Fragment key={cred}>
                              <span className="font-medium text-slate-700">
                                {cred}
                              </span>
                              {idx < instructor.credentials.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="text-slate-300"
                                >
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {hasDelivery && (
              <div
                className={hasInstructors ? 'lg:col-span-6' : 'lg:col-span-12'}
              >
                <p className="text-sm font-semibold text-[#0F766E] mb-2">
                  Delivery formats
                </p>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  Flexible Learning Modes at Jeevi Academy
                </h3>

                <div className="mt-6 space-y-4">
                  {PROGRAM_DETAILS.deliveryFormats.map((format) => (
                    <div
                      key={format.mode}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold text-slate-900">
                          {format.mode}
                        </h4>
                        <span className="text-xs text-slate-500">
                          {format.schedule}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {format.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Career Support */}
        {hasCareerSupport && (
          <div className="pt-12 border-t border-slate-200">
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-semibold text-[#0068D6] mb-1">
                Career support
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                From Completed Capstone to Technical Interviews
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROGRAM_DETAILS.careerSupport.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Configurable Testimonials — hidden automatically when empty */}
        {hasTestimonials && (
          <div className="pt-12 border-t border-slate-200">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-6">
              Learner Perspectives
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROGRAM_DETAILS.testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="mt-4 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {t.name}
                    </span>{' '}
                    · {t.role}, {t.organization}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {/* Dedicated Batch Dates & Fees Section (near bottom only) */}
        <div
          id="batch-and-fees"
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#0068D6] mb-2">
                Upcoming batches &amp; program fees
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                {BATCH_CONFIG.status === 'published' && BATCH_CONFIG.nextBatchDate
                  ? `Next Cohort Starts ${BATCH_CONFIG.nextBatchDate}`
                  : 'Request Current Batch Details & Fee Schedule'}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {BATCH_CONFIG.status === 'published' && BATCH_CONFIG.feeSummary
                  ? BATCH_CONFIG.feeSummary
                  : BATCH_CONFIG.pendingNote}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  12 weeks · 96 guided hours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  Live Online &amp; Chromepet, Chennai
                </span>
                <a
                  href={JEEVI_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-slate-800 hover:text-[#0068D6]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                  {JEEVI_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: BATCH_CONFIG.pendingCtaLabel,
                    location: 'batch_fees_section',
                  });
                  onOpenLeadModal('batch_fees_section');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{BATCH_CONFIG.pendingCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-500 lg:text-right">
                Includes cohort dates, weekday/weekend options, and fee details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
