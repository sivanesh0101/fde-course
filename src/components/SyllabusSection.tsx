import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Download,
  FlaskConical,
  PackageCheck,
  Search,
  X,
} from 'lucide-react';
import {
  SYLLABUS_MODULES,
  SYLLABUS_PHASES,
  type SyllabusPhase,
} from '../data/syllabusData';
import { trackEvent } from '../lib/analytics';

interface SyllabusSectionProps {
  onDownloadSyllabus: (location: string) => void;
}

const PHASE_ORDER: SyllabusPhase[] = [
  'DISCOVER AND DESIGN',
  'BUILD AND INTEGRATE',
  'DEPLOY AND HAND OVER',
];

const PHASE_DISPLAY_NAMES: Record<SyllabusPhase, string> = {
  'DISCOVER AND DESIGN': 'Discover and Design',
  'BUILD AND INTEGRATE': 'Build and Integrate',
  'DEPLOY AND HAND OVER': 'Deploy and Hand Over',
};

export const SyllabusSection: React.FC<SyllabusSectionProps> = ({
  onDownloadSyllabus,
}) => {
  const [query, setQuery] = useState('');
  const [selectedPhase, setSelectedPhase] = useState<'ALL' | SyllabusPhase>('ALL');
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    () => new Set(['01', '06'])
  );

  const filteredModules = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SYLLABUS_MODULES.filter((mod) => {
      if (selectedPhase !== 'ALL' && mod.phase !== selectedPhase) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        mod.number,
        mod.title,
        mod.summary,
        mod.lab,
        mod.deliverable,
        ...mod.topics,
        ...mod.tools,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query, selectedPhase]);

  const groupedByPhase = useMemo(() => {
    return PHASE_ORDER.map((phase) => ({
      phase,
      modules: filteredModules.filter((m) => m.phase === phase),
    })).filter((group) => group.modules.length > 0);
  }, [filteredModules]);

  const toggleModule = (num: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(num)) {
        next.delete(num);
      } else {
        next.add(num);
      }
      return next;
    });
  };

  const handleExpandAll = () => {
    setExpandedModules(new Set(filteredModules.map((m) => m.number)));
  };

  const handleCollapseAll = () => {
    setExpandedModules(new Set());
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    if (value.trim().length >= 3) {
      trackEvent('syllabus_search', { has_query: true });
    }
  };

  return (
    <section
      id="syllabus"
      aria-labelledby="syllabus-heading"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Top Row: Heading & Download Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0068D6] mb-2">
              12-module curriculum · 96 guided hours
            </p>
            <h2
              id="syllabus-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Searchable 12-Module Syllabus
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Every module pairs 3–5 focused engineering topics with one hands-on
              lab and one concrete deliverable toward your Admissions Copilot
              capstone.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDownloadSyllabus('syllabus_section')}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-2.5 text-sm font-semibold text-[#0068D6] bg-white border border-[#0068D6] hover:bg-[#0068D6] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Syllabus</span>
          </button>
        </div>

        {/* Search, Phase Filter & Expand/Collapse Toolbar */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="syllabus-search" className="sr-only">
                Search syllabus topics, labs, and tools
              </label>
              <input
                id="syllabus-search"
                type="search"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search topics or tools (e.g. LangGraph, pgvector, Docker, webhook, MLflow)"
                className="w-full pl-10 pr-10 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#0068D6] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear syllabus search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Expand All / Collapse All */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-slate-500 mr-2 tabular-nums">
                Showing {filteredModules.length} of {SYLLABUS_MODULES.length}{' '}
                modules
              </span>
              <button
                type="button"
                onClick={handleExpandAll}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Phase Filter Buttons */}
          <div
            role="group"
            aria-label="Filter syllabus by phase"
            className="flex flex-wrap items-center gap-2"
          >
            {SYLLABUS_PHASES.map((phase) => {
              const isActive = selectedPhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedPhase(phase.id);
                    trackEvent('syllabus_phase_filter', { phase: phase.id });
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0068D6] text-white border-[#0068D6]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {groupedByPhase.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No syllabus modules match “{query}”.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try searching for terms like FastAPI, pgvector, LangGraph, CI/CD,
              Docker, or UAT.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedPhase('ALL');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-[#0068D6] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          /* Accordion Grouped by Phase */
          <div className="mt-8 space-y-10">
            {groupedByPhase.map((group) => (
              <div key={group.phase}>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-300">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {PHASE_DISPLAY_NAMES[group.phase]}
                  </h3>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {group.modules.length}{' '}
                    {group.modules.length === 1 ? 'module' : 'modules'}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {group.modules.map((mod) => {
                    const isOpen = expandedModules.has(mod.number);
                    const panelId = `module-panel-${mod.number}`;
                    const buttonId = `module-trigger-${mod.number}`;

                    return (
                      <div
                        key={mod.number}
                        className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                      >
                        <h4 className="m-0">
                          <button
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleModule(mod.number)}
                            className="w-full px-5 sm:px-6 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                                <span className="text-xs font-mono font-semibold text-[#0068D6] tabular-nums">
                                  Module {mod.number}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="text-slate-300 text-xs"
                                >
                                  ·
                                </span>
                                <span className="text-sm sm:text-base font-bold text-slate-900">
                                  {mod.title}
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                                {mod.summary}
                              </p>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 text-slate-400 shrink-0 mt-0.5 transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-[#0068D6]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </h4>

                        {isOpen && (
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            className="px-5 sm:px-6 pb-6 pt-4 border-t border-slate-100 bg-slate-50/50"
                          >
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                              {/* Learning Topics */}
                              <div className="lg:col-span-7">
                                <p className="text-xs font-semibold text-slate-500 mb-2.5">
                                  Learning topics
                                </p>
                                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                                  {mod.topics.map((topic) => (
                                    <li key={topic} className="leading-relaxed">
                                      {topic}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Practical Lab + Deliverable + Tools */}
                              <div className="lg:col-span-5 space-y-4">
                                <div className="rounded-lg border border-slate-200 bg-white p-4">
                                  <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                                    <FlaskConical
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    Practical lab
                                  </p>
                                  <p className="mt-1.5 text-sm font-medium text-slate-800 leading-relaxed">
                                    {mod.lab}
                                  </p>
                                </div>

                                <div className="rounded-lg border border-slate-200 bg-white p-4">
                                  <p className="text-xs font-semibold text-[#0068D6] flex items-center gap-1.5">
                                    <PackageCheck
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    Deliverable
                                  </p>
                                  <p className="mt-1.5 text-sm font-medium text-slate-800 leading-relaxed">
                                    {mod.deliverable}
                                  </p>
                                </div>

                                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                                  <span className="font-semibold text-slate-700">
                                    Tools &amp; methods:
                                  </span>
                                  {mod.tools.map((tool, i) => (
                                    <React.Fragment key={tool}>
                                      <span className="font-mono text-slate-600">
                                        {tool}
                                      </span>
                                      {i < mod.tools.length - 1 && (
                                        <span aria-hidden="true">·</span>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
