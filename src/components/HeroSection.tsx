import React from 'react';
import { ArrowRight, CheckCircle2, Clock, FileText } from 'lucide-react';
import { COURSE_META } from '../data/courseData';
import { HERO_PREVIEW_DATA } from '../data/demoData';
import { trackEvent } from '../lib/analytics';

interface HeroSectionProps {
  onOpenLeadModal: (source: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenLeadModal }) => {
  return (
    <section
      aria-labelledby="course-hero-heading"
      className="relative bg-[#0B1220] text-white border-b border-slate-800 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,104,214,0.18),transparent_55%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Breadcrumb trail */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 text-xs text-slate-400 flex items-center gap-2 flex-wrap"
        >
          <a
            href="https://www.jeeviacademy.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true" className="text-slate-600">
            /
          </span>
          <a
            href="https://www.jeeviacademy.com/devops-training-in-chennai/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Courses
          </a>
          <span aria-hidden="true" className="text-slate-600">
            /
          </span>
          <span className="text-slate-200 font-medium">
            Forward Deployed Engineer Course
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Program Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#60A5FA] mb-3 tracking-[0.01em]">
                {COURSE_META.eyebrow}
              </p>

              <h1
                id="course-hero-heading"
                className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-white leading-[1.12] max-w-2xl"
              >
                {COURSE_META.title}
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-medium text-slate-100 max-w-2xl leading-snug">
                {COURSE_META.subheading}
              </p>

              <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
                {COURSE_META.body}
              </p>

              {/* Course facts — unboxed clean metadata with typographic separators */}
              <div
                aria-label="Course overview facts"
                className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-200"
              >
                {COURSE_META.facts.map((fact, idx) => (
                  <React.Fragment key={fact}>
                    <span className="tabular-nums">{fact}</span>
                    {idx < COURSE_META.facts.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', {
                      cta_label: 'Get Batch Details',
                      location: 'hero',
                    });
                    onOpenLeadModal('hero');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#1978DF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get Batch Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#test-drive"
                  onClick={() =>
                    trackEvent('cta_click', {
                      cta_label: 'Try the FDE Workflow',
                      location: 'hero',
                    })
                  }
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Try the FDE Workflow
                </a>

                <a
                  href="#syllabus"
                  onClick={() =>
                    trackEvent('cta_click', {
                      cta_label: 'View 12-Module Syllabus',
                      location: 'hero',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#60A5FA] hover:text-blue-300 underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View 12-Module Syllabus
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Product Preview of the Capstone Copilot */}
          <div className="lg:col-span-5 flex">
            <aside
              aria-label="Capstone product preview: Jeevi Academy Admissions and Enrollment Copilot"
              className="w-full rounded-xl border border-slate-800 bg-[#111A2E] p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                {/* Preview Header */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      What you build · Capstone preview
                    </p>
                    <h2 className="text-sm font-bold text-white mt-0.5">
                      Jeevi Academy Admissions &amp; Enrollment Copilot
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-slate-400 shrink-0 tabular-nums">
                    {HERO_PREVIEW_DATA.leadId}
                  </span>
                </div>

                {/* Sample Learner Inquiry */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                    <span className="font-semibold text-slate-200">
                      {HERO_PREVIEW_DATA.learnerName}
                    </span>
                    <span>{HERO_PREVIEW_DATA.learnerRole}</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed bg-[#0B1220] border border-slate-800 rounded-lg p-3">
                    “{HERO_PREVIEW_DATA.inquiry}”
                  </p>
                </div>

                {/* Cited Answer */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                      Cited Copilot Draft
                    </span>
                    <span className="text-teal-300 font-medium">
                      2 verified sources
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed bg-[#0B1220] border border-slate-800 rounded-lg p-3">
                    {HERO_PREVIEW_DATA.citedAnswer}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-slate-400">
                    {HERO_PREVIEW_DATA.citations.map((cite, idx) => (
                      <React.Fragment key={cite}>
                        <span>{cite}</span>
                        {idx < HERO_PREVIEW_DATA.citations.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Counselor Approval State */}
                <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{HERO_PREVIEW_DATA.approvalState}</span>
                  </div>
                  <a
                    href="#test-drive"
                    className="text-xs font-semibold text-[#60A5FA] hover:text-blue-300 hover:underline whitespace-nowrap shrink-0"
                  >
                    Inspect live demo →
                  </a>
                </div>
              </div>

              {/* Activity Log */}
              <div className="mt-4 pt-3.5 border-t border-slate-800">
                <p className="text-xs font-semibold text-slate-200 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                  Sandbox Activity Log
                </p>
                <ol className="space-y-1.5 text-[11px] font-mono text-slate-400">
                  {HERO_PREVIEW_DATA.activityLog.map((entry) => (
                    <li
                      key={entry.time}
                      className="flex items-baseline gap-2.5 leading-snug"
                    >
                      <span className="text-slate-500 tabular-nums shrink-0">
                        {entry.time}
                      </span>
                      <span className="text-slate-300">{entry.event}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
