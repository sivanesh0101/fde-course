import React from 'react';
import { COURSE_OUTCOMES, PORTFOLIO_ARTIFACTS } from '../data/courseData';

export const OutcomesSection: React.FC = () => {
  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-heading"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0068D6] mb-2">
            Course outcomes
          </p>
          <h2
            id="outcomes-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            What You’ll Be Able to Do After This Course
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every skill is practiced on the same customer deployment so you finish
            with working production engineering habits rather than isolated prompt
            experiments.
          </p>
        </div>

        {/* Six Concise Outcome Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSE_OUTCOMES.map((outcome) => (
            <article
              key={outcome.number}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono font-semibold text-[#0068D6] tabular-nums">
                  {outcome.number}
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-900 leading-snug">
                  {outcome.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {outcome.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Concrete Interview Portfolio Artifacts */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#0F766E] mb-1">
                Interview portfolio deliverables
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Six Concrete Artifacts You Can Walk Through in Interviews
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Built progressively across Modules 01–12 and reviewed before handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {PORTFOLIO_ARTIFACTS.map((artifact, index) => (
              <div
                key={artifact.title}
                className="pt-4 border-t border-slate-200"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    {String(index + 1).padStart(2, '0')}. {artifact.title}
                  </h4>
                  <span className="text-xs font-mono text-slate-500 shrink-0">
                    {artifact.format}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {artifact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
