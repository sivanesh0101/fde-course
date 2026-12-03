import React from 'react';
import { Check } from 'lucide-react';
import { AUDIENCE_CARDS, CORE_TOOLS, PREREQUISITES } from '../data/courseData';

export const AudienceToolsSection: React.FC = () => {
  return (
    <section
      id="prerequisites"
      aria-labelledby="audience-heading"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Who Should Join */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0068D6] mb-2">
              Who should join
            </p>
            <h2
              id="audience-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Built for Engineers Moving Into Customer AI Delivery
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              This course is practical and engineering-first—designed for people
              who write code and want to own discovery, integration, evaluation,
              and cloud deployment end to end.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {AUDIENCE_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#0F766E]">
                    {card.fit}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {card.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Prerequisites Beside Audience Cards */}
          <aside
            aria-labelledby="prerequisites-heading"
            className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
          >
            <p className="text-xs font-semibold text-[#0068D6]">
              Prerequisites
            </p>
            <h3
              id="prerequisites-heading"
              className="mt-1.5 text-xl font-bold text-slate-900"
            >
              What You Need Before Day One
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              No prior machine learning or LLM deployment background is required,
              provided you are comfortable with core software fundamentals:
            </p>

            <ul className="mt-5 space-y-3 text-sm text-slate-800">
              {PREREQUISITES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-snug">
                  <Check
                    className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
              Unsure whether your coding foundation fits? Ask our counselors for
              the pre-course readiness checklist when requesting batch details.
            </p>
          </aside>
        </div>

        {/* Core Tools & Execution Environment */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0F766E] mb-1">
                Production engineering stack
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Core Tools Used Across the 12 Modules
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Early labs run locally on your machine for fast iteration; the final
              capstone deploys to a cloud sandbox with CI/CD and observability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold font-mono text-slate-900">
                      {tool.name}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                    {tool.role}
                  </p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-500">
                  {tool.environment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
