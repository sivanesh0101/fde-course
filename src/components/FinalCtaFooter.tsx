import React from 'react';
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { JEEVI_CONTACT } from '../data/batchData';
import { trackEvent } from '../lib/analytics';

interface FinalCtaFooterProps {
  onOpenLeadModal: (source: string) => void;
  onDownloadSyllabus: (location: string) => void;
}

export const FinalCtaFooter: React.FC<FinalCtaFooterProps> = ({
  onOpenLeadModal,
  onDownloadSyllabus,
}) => {
  return (
    <div className="no-print">
      {/* Final CTA Section */}
      <section
        aria-labelledby="final-cta-heading"
        className="bg-slate-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-teal-300 mb-3">
              Jeevi Academy · Forward Deployed Engineer Course
            </p>
            <h2
              id="final-cta-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight"
            >
              Ready to Build and Deploy Your First Customer AI Solution?
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              Request upcoming cohort dates, delivery schedules, and fee details,
              or save the complete 12-module syllabus for offline review.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', {
                    cta_label: 'Get Batch Details',
                    location: 'final_cta',
                  });
                  onOpenLeadModal('final_cta');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Batch Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onDownloadSyllabus('final_cta')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Syllabus</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Jeevi Academy Footer */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand & Address */}
            <div className="md:col-span-5 space-y-4">
              <a
                href={JEEVI_CONTACT.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white font-bold text-lg tracking-tight"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="28" height="28" rx="6" fill="#0068D6" />
                  <path
                    d="M16.75 7.5V16.25C16.75 18.6 15.1 20.25 12.65 20.25C10.9 20.25 9.65 19.45 9 18.25L10.85 17.05C11.2 17.75 11.75 18.15 12.55 18.15C13.65 18.15 14.3 17.45 14.3 16.1V7.5H16.75Z"
                    fill="white"
                  />
                  <circle cx="19.5" cy="19.25" r="1.75" fill="#5EEAD4" />
                </svg>
                <span>{JEEVI_CONTACT.brandName}</span>
              </a>

              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Mentor-led cloud, DevOps, AI, and engineering career programs
                delivered online and from Chromepet, Chennai.
              </p>

              <div className="space-y-2 text-xs text-slate-400">
                <p className="flex items-start gap-2">
                  <MapPin
                    className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{JEEVI_CONTACT.addressLine}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone
                    className="w-4 h-4 text-slate-500 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={JEEVI_CONTACT.phoneHref}
                    className="hover:text-white font-mono"
                  >
                    {JEEVI_CONTACT.phoneDisplay}
                  </a>
                  <span aria-hidden="true">/</span>
                  <span className="font-mono">
                    {JEEVI_CONTACT.secondaryPhoneDisplay}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail
                    className="w-4 h-4 text-slate-500 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${JEEVI_CONTACT.email}`}
                    className="hover:text-white"
                  >
                    {JEEVI_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Verified Courses */}
            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-white mb-4">
                Programs
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="#outcomes"
                    className="text-white hover:text-teal-300 transition-colors"
                  >
                    Forward Deployed Engineer Course
                  </a>
                </li>
                <li>
                  <a
                    href={JEEVI_CONTACT.devopsCourseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    DevOps Training in Chennai
                  </a>
                </li>
                <li>
                  <a
                    href={JEEVI_CONTACT.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    All Jeevi Academy Courses
                  </a>
                </li>
              </ul>
            </div>

            {/* Verified Contact & Policies */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-4">
                Admissions &amp; Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href={JEEVI_CONTACT.contactPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Contact Admissions
                  </a>
                </li>
                <li>
                  <a
                    href={JEEVI_CONTACT.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href={JEEVI_CONTACT.termsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Jeevi Academy. All rights reserved.</p>
            <p>
              Interactive workflow simulations on this page use synthetic data
              only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
