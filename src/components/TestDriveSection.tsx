import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  FileText,
  RotateCcw,
  ShieldCheck,
  Undo2,
} from 'lucide-react';
import {
  DEMO_SCENARIOS,
  INITIAL_SANDBOX_LOG,
  type DemoScenarioId,
  type SandboxLogEntry,
} from '../data/demoData';
import { trackEvent } from '../lib/analytics';

type ReviewState = 'pending' | 'approved' | 'changes_requested';

export const TestDriveSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<DemoScenarioId>('course-fit');
  const [reviewState, setReviewState] = useState<ReviewState>('pending');
  const [revisionNote, setRevisionNote] = useState<string>('');
  const [activityLog, setActivityLog] = useState<SandboxLogEntry[]>(
    INITIAL_SANDBOX_LOG
  );
  const [visitedScenarios, setVisitedScenarios] = useState<Set<DemoScenarioId>>(
    () => new Set(['course-fit'])
  );

  const activeScenario =
    DEMO_SCENARIOS.find((s) => s.id === selectedId) ?? DEMO_SCENARIOS[0];

  const formatNow = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 8);
  };

  const handleSelectScenario = (id: DemoScenarioId) => {
    setSelectedId(id);
    const nextVisited = new Set(visitedScenarios);
    nextVisited.add(id);
    setVisitedScenarios(nextVisited);
    trackEvent('demo_scenario_select', { scenario_id: id });
    if (nextVisited.size === DEMO_SCENARIOS.length) {
      trackEvent('demo_completed', { trigger: 'all_scenarios_viewed' });
    }
  };

  const handleApprove = () => {
    setReviewState('approved');
    setRevisionNote('');
    const entry: SandboxLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: formatNow(),
      actor: 'Admissions Counselor (Sandbox)',
      action:
        'Approved cited follow-up draft for INQ-4119 · Logged outreach in Sandbox CRM',
      target: 'POST /sandbox/crm/leads/INQ-4119/activities',
      status: 'approved',
    };
    setActivityLog((prev) => [...prev, entry]);
    trackEvent('demo_action', {
      scenario_id: 'counselor-review',
      action: 'approve',
    });
    trackEvent('demo_completed', { trigger: 'counselor_approved' });
  };

  const handleRequestChanges = () => {
    setReviewState('changes_requested');
    setRevisionNote(
      'Returned to review queue: counselor requested adding weekend Chromepet campus visiting hours before sending.'
    );
    const entry: SandboxLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: formatNow(),
      actor: 'Admissions Counselor (Sandbox)',
      action:
        'Requested changes on draft INQ-4119 · Draft returned to LangGraph review state (no message sent)',
      target: 'PATCH /sandbox/workflows/INQ-4119/review',
      status: 'changes_requested',
    };
    setActivityLog((prev) => [...prev, entry]);
    trackEvent('demo_action', {
      scenario_id: 'counselor-review',
      action: 'request_changes',
    });
  };

  const handleResetDemo = () => {
    setSelectedId('course-fit');
    setReviewState('pending');
    setRevisionNote('');
    setActivityLog(INITIAL_SANDBOX_LOG);
    setVisitedScenarios(new Set(['course-fit']));
    trackEvent('demo_action', { action: 'reset_demo' });
  };

  const getReviewStatusLabel = () => {
    if (!activeScenario.supportsApproval) return activeScenario.defaultStatus;
    if (reviewState === 'approved') {
      return 'Approved · Sandbox CRM activity logged';
    }
    if (reviewState === 'changes_requested') {
      return 'Returned to review · Changes requested';
    }
    return 'Pending Counselor Review';
  };

  return (
    <section
      id="test-drive"
      aria-labelledby="test-drive-heading"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E] mb-2">
              Interactive simulation · Deterministic synthetic data · No sign-in required
            </p>
            <h2
              id="test-drive-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Try the Admissions Copilot
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Step through three realistic admissions workflows to see how the
              capstone checks verified sources, handles unpublished dates safely,
              and enforces counselor approval before updating a sandbox CRM.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>
        </div>

        {/* Scenario Selector Tabs */}
        <div
          role="tablist"
          aria-label="Admissions Copilot scenarios"
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {DEMO_SCENARIOS.map((scenario) => {
            const isSelected = scenario.id === selectedId;
            return (
              <button
                key={scenario.id}
                role="tab"
                type="button"
                id={`tab-${scenario.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${scenario.id}`}
                onClick={() => handleSelectScenario(scenario.id)}
                className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#0068D6] ring-1 ring-[#0068D6]'
                    : 'bg-white/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span
                    className={
                      isSelected
                        ? 'font-semibold text-[#0068D6]'
                        : 'text-slate-500'
                    }
                  >
                    {scenario.tabLabel}
                  </span>
                  {scenario.supportsApproval && (
                    <span className="text-[#0F766E] font-medium">
                      Interactive gate
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900 leading-snug">
                  {scenario.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Scenario Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeScenario.id}`}
          aria-labelledby={`tab-${activeScenario.id}`}
          className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden"
        >
          {/* Status Strip */}
          <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
              <span className="font-semibold text-slate-900">
                Interactive simulation
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeScenario.channel}</span>
              <span aria-hidden="true">·</span>
              <span>Zero external API calls or CRM writes</span>
            </div>
            <div className="font-medium text-[#0F766E] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{getReviewStatusLabel()}</span>
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Inquiry + Sources Consulted */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  1. Incoming synthetic inquiry
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {activeScenario.persona}
                </p>
                <blockquote className="mt-2.5 text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4">
                  “{activeScenario.inquiry}”
                </blockquote>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2.5">
                  2. Approved source / sandbox API consulted
                </p>
                <div className="space-y-3">
                  {activeScenario.sourcesConsulted.map((src) => (
                    <div
                      key={src.endpointOrDoc}
                      className="rounded-lg border border-slate-200 p-3.5 bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Database
                            className="w-3.5 h-3.5 text-[#0F766E] shrink-0"
                            aria-hidden="true"
                          />
                          {src.sourceName}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {src.section}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] font-mono text-[#0068D6] break-all">
                        {src.endpointOrDoc}
                      </p>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed font-mono bg-slate-50 rounded p-2">
                        {src.excerpt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Resulting Answer / Draft + Next Action + Scenario C Controls & Log */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-500">
                      3. Resulting answer / draft
                    </p>
                    <span className="text-xs font-medium text-[#0F766E] flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      {activeScenario.responseLabel}
                    </span>
                  </div>
                  <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5 text-sm text-slate-800 leading-relaxed">
                    {activeScenario.responseBody}
                  </div>
                </div>

                {/* Next Action */}
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-500">
                    4. Next workflow action
                  </p>
                  <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                    {activeScenario.nextAction}
                  </p>
                </div>

                {/* Scenario C Interactive Approval Gate */}
                {activeScenario.supportsApproval && (
                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleApprove}
                        disabled={reviewState === 'approved'}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          reviewState === 'approved'
                            ? 'bg-teal-700 text-white opacity-90 cursor-default'
                            : 'bg-[#0068D6] hover:bg-[#0052AD] text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {reviewState === 'approved' ? 'Approved' : 'Approve'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRequestChanges}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Undo2 className="w-4 h-4" aria-hidden="true" />
                        <span>Request Changes</span>
                      </button>
                    </div>

                    <div aria-live="polite">
                      {reviewState === 'approved' && (
                        <p className="text-sm font-medium text-[#0F766E]">
                          Draft approved. Local sandbox CRM activity log updated
                          with counselor timestamp—no external email or message was
                          sent.
                        </p>
                      )}
                      {reviewState === 'changes_requested' && revisionNote && (
                        <p className="text-sm font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                          {revisionNote}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Local Sandbox Activity Log (always visible on Scenario C, accessible summary on A & B) */}
              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-semibold text-slate-700">
                    Local Sandbox Activity Log
                  </p>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {activityLog.length} events
                  </span>
                </div>
                <ol className="space-y-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg p-3.5 max-h-48 overflow-y-auto">
                  {activityLog.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-slate-700"
                    >
                      <span className="text-slate-400 tabular-nums shrink-0">
                        {entry.timestamp}
                      </span>
                      <span className="font-semibold text-slate-900 shrink-0">
                        {entry.actor}:
                      </span>
                      <span
                        className={
                          entry.status === 'approved'
                            ? 'text-[#0F766E]'
                            : entry.status === 'changes_requested'
                              ? 'text-amber-800'
                              : 'text-slate-600'
                        }
                      >
                        {entry.action}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
