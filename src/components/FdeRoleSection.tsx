import React from 'react';
import { FDE_DEFINITION } from '../data/courseData';

export const FdeRoleSection: React.FC = () => {
  return (
    <section
      id="role"
      aria-labelledby="fde-role-heading"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Editorial Role Explanation */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0068D6] mb-2">
              Role clarity
            </p>
            <h2
              id="fde-role-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {FDE_DEFINITION.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
              {FDE_DEFINITION.plainLanguage}
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {FDE_DEFINITION.contextNote}
            </p>
          </div>

          {/* Three Concrete Responsibilities — Structured Editorial Rows */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl px-6 sm:px-8">
            {FDE_DEFINITION.responsibilities.map((item) => (
              <div
                key={item.number}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
              >
                <div className="sm:col-span-4">
                  <span className="text-xs font-mono font-semibold text-[#0068D6] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {item.title}
                  </h3>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <span className="font-semibold text-[#0F766E]">
                      {item.exampleLabel}:{' '}
                    </span>
                    {item.example}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
