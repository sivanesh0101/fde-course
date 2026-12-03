import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  BENCHMARK_DISCLAIMER,
  CAREER_PROFILES,
  CAREER_REFERENCE_LINKS,
  GLASSDOOR_FDE_BENCHMARK,
  HYREZY_BENCHMARKS,
  type CareerProfileId,
  type ExperienceBandId,
} from '../data/careersData';
import { trackEvent } from '../lib/analytics';

const MAX_CTC_SCALE = 36; // Visual scale ceiling in LPA for horizontal range bar

export const CareersSection: React.FC = () => {
  const [selectedProfile, setSelectedProfile] =
    useState<CareerProfileId>('software-dev');
  const [selectedBand, setSelectedBand] = useState<ExperienceBandId>('3-5');

  const activeProfile =
    CAREER_PROFILES.find((p) => p.id === selectedProfile) ?? CAREER_PROFILES[0];
  const activeBand =
    HYREZY_BENCHMARKS.find((b) => b.id === selectedBand) ?? HYREZY_BENCHMARKS[1];

  const barLeftPercent = (activeBand.middle50Low / MAX_CTC_SCALE) * 100;
  const barWidthPercent =
    ((activeBand.middle50High - activeBand.middle50Low) / MAX_CTC_SCALE) * 100;
  const medianPercent = (activeBand.median / MAX_CTC_SCALE) * 100;

  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0068D6] mb-2">
            Career paths &amp; public market benchmarks
          </p>
          <h2
            id="careers-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            What Roles Can You Target?
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Select your current background to see realistic target titles and the
            specific deployment skills this program adds to your profile.
          </p>
        </div>

        {/* Profile Tabs */}
        <div
          role="tablist"
          aria-label="Career background profiles"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CAREER_PROFILES.map((profile) => {
            const isSelected = profile.id === selectedProfile;
            return (
              <button
                key={profile.id}
                role="tab"
                type="button"
                id={`career-tab-${profile.id}`}
                aria-selected={isSelected}
                aria-controls={`career-panel-${profile.id}`}
                onClick={() => {
                  setSelectedProfile(profile.id);
                  trackEvent('career_profile_tab', { profile_id: profile.id });
                }}
                className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0068D6] text-white border-[#0068D6]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {profile.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Profile Panel */}
        <div
          role="tabpanel"
          id={`career-panel-${activeProfile.id}`}
          aria-labelledby={`career-tab-${activeProfile.id}`}
          className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-slate-500">
                Starting profile
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {activeProfile.backgroundTitle}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {activeProfile.startingPoint}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#0068D6] mb-3">
                  Suggested target roles
                </p>
                <ul className="space-y-2 text-sm font-semibold text-slate-900">
                  {activeProfile.targetRoles.map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#0068D6] font-mono text-xs mt-0.5"
                      >
                        →
                      </span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-3">
                  Capabilities this course adds to your profile
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  {activeProfile.skillsAdded.map((skill, idx) => (
                    <li
                      key={skill}
                      className="flex items-start gap-3 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500">
                  Interview differentiation
                </p>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                  {activeProfile.portfolioAngle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Public India Market Benchmarks (CTC vs Base Pay clearly separated) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* HyrEzy India AI Engineer Annual CTC Selector */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  India AI Engineer Annual CTC Benchmarks
                </h3>
                <span className="text-xs font-mono text-slate-500">
                  HyrEzy · Sep 2026 candidate data
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Total annual Cost to Company (CTC) across experience bands.
              </p>

              {/* Experience Band Selector */}
              <div
                role="group"
                aria-label="Select years of experience"
                className="mt-5 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                {HYREZY_BENCHMARKS.map((band) => {
                  const isSelected = band.id === selectedBand;
                  return (
                    <button
                      key={band.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedBand(band.id);
                        trackEvent('salary_experience_select', {
                          experience_band: band.id,
                        });
                      }}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-white text-[#0068D6] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {band.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Band Readout */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">
                    Middle 50% annual CTC ({activeBand.label})
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                    {activeBand.rangeDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">
                    Median annual CTC ({activeBand.label})
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0068D6] font-mono tabular-nums">
                    {activeBand.medianDisplay}
                  </p>
                </div>
              </div>

              {/* Clean Scale Bar */}
              <div className="mt-6">
                <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 bg-[#0068D6]/25 rounded-full transition-all duration-200"
                    style={{
                      left: `${barLeftPercent}%`,
                      width: `${barWidthPercent}%`,
                    }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#0068D6] transition-all duration-200"
                    style={{ left: `${medianPercent}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2 flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                  <span>₹0 LPA</span>
                  <span>₹12 LPA</span>
                  <span>₹24 LPA</span>
                  <span>₹36 LPA</span>
                </div>
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
              {activeBand.contextNote}
            </p>
          </div>

          {/* Separate Glassdoor India FDE Base Pay Benchmark */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-[#0F766E] font-medium">
                {GLASSDOOR_FDE_BENCHMARK.sourceDate} ·{' '}
                {GLASSDOOR_FDE_BENCHMARK.submissionsCount}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {GLASSDOOR_FDE_BENCHMARK.title}
              </h3>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs text-slate-500">
                  Average annual base pay (all experience levels)
                </p>
                <p className="mt-1 text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                  {GLASSDOOR_FDE_BENCHMARK.averageBasePay}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#0F766E]">
                  {GLASSDOOR_FDE_BENCHMARK.payType}
                </p>
              </div>

              <div className="mt-5 rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">
                  CTC vs. Base Pay:{' '}
                </span>
                {GLASSDOOR_FDE_BENCHMARK.note}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 leading-relaxed">
                {BENCHMARK_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>

        {/* Verified Public Source Links */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <span className="font-semibold text-slate-700 shrink-0">
            Public sources &amp; role references:
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {CAREER_REFERENCE_LINKS.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0068D6] hover:underline font-medium"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
