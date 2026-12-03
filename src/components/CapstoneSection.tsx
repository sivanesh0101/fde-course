import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAPSTONE_DATA } from '../data/courseData';

export const CapstoneSection: React.FC = () => {
  return (
    <section
      id="project"
      aria-labelledby="capstone-heading"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0068D6] mb-2">
            End-to-end capstone deployment
          </p>
          <h2
            id="capstone-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {CAPSTONE_DATA.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {CAPSTONE_DATA.intro}
          </p>
        </div>

        {/* Visual Workflow Architecture Strip */}
        <div
          aria-label="Capstone copilot workflow stages"
          className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-sm font-bold text-slate-900">
              End-to-End Application Workflow
            </h3>
            <span className="text-xs font-mono text-[#0F766E]">
              Synthetic data · Human-in-the-loop approval · Auditable CRM write
            </span>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {CAPSTONE_DATA.workflowStages.map((stage, idx) => (
              <li
                key={stage.id}
                className="relative rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                    <span className="text-[#0068D6] font-semibold tabular-nums">
                      0{idx + 1}
                    </span>
                    {idx < CAPSTONE_DATA.workflowStages.length - 1 && (
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 hidden md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900 leading-snug">
                    {stage.label}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#0F766E]">
                    {stage.system}
                  </p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-600">
                  {stage.note}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* 5 Project Milestones Across the Course */}
        <div className="mt-12">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6">
            How the Project Evolves Across 12 Weeks
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {CAPSTONE_DATA.milestones.map((item) => (
              <li
                key={item.step}
                className="pt-4 border-t border-slate-200 flex flex-col"
              >
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#0068D6] tabular-nums">
                    Stage {item.step}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{item.phase}</span>
                </div>
                <h4 className="mt-2 text-sm font-bold text-slate-900 leading-snug">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Business Measures (Clearly Labeled as Simulated) */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-semibold text-[#0F766E] mb-1">
                Pilot evaluation metrics · Simulated example measurements
              </p>
              <h3 className="text-xl font-bold text-slate-900">
                Business Measures You Track Before Stakeholder Handover
              </h3>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              All example baseline and pilot measurements below are simulated
              sandbox targets used for classroom evaluation labs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4 sm:px-5">Business measure</th>
                  <th className="py-3.5 px-4 sm:px-5">Simulated baseline</th>
                  <th className="py-3.5 px-4 sm:px-5">Simulated pilot target</th>
                  <th className="py-3.5 px-4 sm:px-5">Why stakeholders care</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {CAPSTONE_DATA.simulatedMeasures.map((row) => (
                  <tr key={row.metric}>
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900">
                      {row.metric}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {row.baseline}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums whitespace-nowrap">
                      {row.simulatedPilot}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 leading-relaxed">
                      {row.whyItMatters}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
