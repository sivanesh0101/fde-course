import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import {
  DECISION_SIMULATOR_DATA,
  type DecisionOption,
} from '../data/demoData';
import { trackEvent } from '../lib/analytics';

export const DecisionSimulatorSection: React.FC = () => {
  const [selections, setSelections] = useState<
    Record<string, DecisionOption | undefined>
  >({});

  const steps = DECISION_SIMULATOR_DATA.steps;
  const completedCount = steps.filter((s) => Boolean(selections[s.id])).length;
  const isComplete = completedCount === steps.length;
  const recommendedCount = steps.filter(
    (s) => selections[s.id]?.recommended
  ).length;

  const handleSelectOption = (stepId: string, option: DecisionOption) => {
    const updated = { ...selections, [stepId]: option };
    setSelections(updated);
    trackEvent('decision_sim_step', {
      step_id: stepId,
      option_id: option.id,
      recommended: Boolean(option.recommended),
    });

    const nextCompleted = steps.filter((s) => Boolean(updated[s.id])).length;
    if (nextCompleted === steps.length) {
      const recCount = steps.filter((s) => updated[s.id]?.recommended).length;
      trackEvent('decision_sim_completed', {
        recommended_choices: recCount,
      });
    }
  };

  const handleRestart = () => {
    setSelections({});
    trackEvent('decision_sim_step', { step_id: 'restart', option_id: 'reset' });
  };

  return (
    <section
      id="decision-simulator"
      aria-labelledby="decision-sim-heading"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0068D6] mb-2">
              FDE Decision Simulator · {completedCount} of {steps.length} decisions made
            </p>
            <h2
              id="decision-sim-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {DECISION_SIMULATOR_DATA.heading}
            </h2>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Restart Exercise</span>
            </button>
          )}
        </div>

        {/* Customer Request Callout */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-xs font-medium text-slate-500">
            Incoming customer request · {DECISION_SIMULATOR_DATA.customerAttribution}
          </p>
          <p className="mt-2 text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {DECISION_SIMULATOR_DATA.customerQuote}
          </p>
        </div>

        {/* 3 Decision Steps */}
        <div className="mt-8 space-y-6">
          {steps.map((step, index) => {
            const chosen = selections[step.id];
            const isUnlocked = index === 0 || Boolean(selections[steps[index - 1].id]);

            return (
              <fieldset
                key={step.id}
                disabled={!isUnlocked}
                className={`rounded-xl border p-5 sm:p-6 transition-opacity ${
                  isUnlocked
                    ? 'border-slate-200 bg-white opacity-100'
                    : 'border-slate-200 bg-slate-50/60 opacity-60'
                }`}
              >
                <legend className="sr-only">
                  {step.stepNumber}: {step.title}
                </legend>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#0068D6]">
                      {step.stepNumber}
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {step.title}
                    </span>
                  </div>
                  {!isUnlocked && (
                    <span className="text-xs text-slate-500">
                      Complete {steps[index - 1].stepNumber} to unlock
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-medium text-slate-800 mb-4">
                  {step.prompt}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {step.options.map((option) => {
                    const isSelected = chosen?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={!isUnlocked}
                        aria-pressed={isSelected}
                        onClick={() => handleSelectOption(step.id, option)}
                        className={`text-left rounded-lg border p-4 text-sm leading-relaxed transition-colors ${
                          !isUnlocked
                            ? 'cursor-not-allowed bg-slate-50 border-slate-200 text-slate-500'
                            : isSelected
                              ? 'cursor-pointer border-[#0068D6] bg-[#0068D6]/[0.04] text-slate-900 font-medium ring-1 ring-[#0068D6]'
                              : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                {/* One sentence of practical feedback */}
                {chosen && (
                  <div
                    aria-live="polite"
                    className={`mt-4 rounded-lg px-4 py-3 text-sm leading-relaxed border ${
                      chosen.recommended
                        ? 'bg-[#F0FDFA] border-teal-200 text-teal-900'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="font-semibold">
                      {chosen.recommended ? 'Practical feedback: ' : 'Trade-off note: '}
                    </span>
                    {chosen.feedback}
                  </div>
                )}
              </fieldset>
            );
          })}
        </div>

        {/* Resulting Pilot Scope Summary */}
        {isComplete && (
          <div
            aria-live="polite"
            className="mt-8 rounded-xl border border-teal-200 bg-[#F0FDFA] p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-teal-200">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Resulting Pilot Scope Summary
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  {recommendedCount === 3
                    ? 'Production-Ready First Pilot Scope'
                    : recommendedCount === 2
                      ? 'Solid Pilot Foundation — One Risk to Tighten'
                      : 'High-Risk Initial Scope — Needs Guardrails Before Build'}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Try Another Path</span>
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              {steps.map((step) => (
                <div key={step.id}>
                  <dt className="text-xs font-mono font-semibold text-slate-600">
                    {step.title}
                  </dt>
                  <dd className="mt-1.5 text-slate-900 font-medium leading-relaxed">
                    {selections[step.id]?.scopeImpact}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 pt-4 border-t border-teal-200 text-sm text-slate-700">
              In Modules 01–03 of the Forward Deployed Engineer Course, you run
              this exact scoping sequence to produce a signed-off pilot charter
              before building the Admissions Copilot.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
