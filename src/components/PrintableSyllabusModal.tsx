import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { COURSE_META, PREREQUISITES, CORE_TOOLS } from '../data/courseData';
import { SYLLABUS_MODULES } from '../data/syllabusData';
import { JEEVI_CONTACT } from '../data/batchData';

interface PrintableSyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintableSyllabusModal: React.FC<PrintableSyllabusModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Forward Deployed Engineer Course Syllabus — Jeevi Academy</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
  h1 { font-size: 26px; margin-bottom: 4px; }
  h2 { font-size: 16px; color: #0068D6; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-top: 28px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 20px; }
  .mod { margin: 14px 0; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 6px; page-break-inside: avoid; }
  .mod h3 { margin: 0 0 6px 0; font-size: 15px; }
  .mod p { margin: 4px 0; font-size: 13px; color: #334155; }
  ul { margin: 6px 0 8px 18px; padding: 0; font-size: 13px; }
  footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #475569; }
</style>
</head>
<body>
  <p style="color:#0068D6;font-weight:700;font-size:13px;margin:0;">${COURSE_META.eyebrow}</p>
  <h1>${COURSE_META.title} — 12-Module Syllabus</h1>
  <p class="meta">${COURSE_META.facts.join(' · ')}</p>
  <p>${COURSE_META.body}</p>
  <h2>Prerequisites</h2>
  <ul>${PREREQUISITES.map((p) => `<li>${p}</li>`).join('')}</ul>
  <h2>Core Tools</h2>
  <p>${CORE_TOOLS.map((t) => `${t.name} (${t.role})`).join(' · ')}</p>
  <h2>12-Module Curriculum</h2>
  ${SYLLABUS_MODULES.map(
    (m) => `<div class="mod">
      <div style="font-size:11px;color:#0f766e;font-weight:700;">${m.phase}</div>
      <h3>Module ${m.number}. ${m.title}</h3>
      <p>${m.summary}</p>
      <ul>${m.topics.map((t) => `<li>${t}</li>`).join('')}</ul>
      <p><strong>Lab:</strong> ${m.lab}</p>
      <p><strong>Deliverable:</strong> ${m.deliverable}</p>
    </div>`
  ).join('')}
  <footer>
    <strong>${JEEVI_CONTACT.brandName}</strong> · ${JEEVI_CONTACT.addressLine}<br/>
    Phone: ${JEEVI_CONTACT.phoneDisplay} · Email: ${JEEVI_CONTACT.email} · ${JEEVI_CONTACT.websiteUrl}
  </footer>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jeevi-academy-fde-course-syllabus.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Print-only clean full syllabus sheet (rendered whenever user invokes Print / Save as PDF) */}
      <div className="hidden print-only p-6 text-slate-900">
        <p className="text-xs font-semibold text-[#0068D6]">
          {COURSE_META.eyebrow}
        </p>
        <h2 className="text-2xl font-bold mt-1">
          {COURSE_META.title} — 12-Module Syllabus
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          {COURSE_META.facts.join(' · ')}
        </p>
        <p className="text-sm text-slate-700 mt-3">{COURSE_META.body}</p>

        <div className="mt-6 space-y-4">
          {SYLLABUS_MODULES.map((mod) => (
            <div
              key={mod.number}
              className="border border-slate-300 rounded-md p-3.5 print-break-inside-avoid"
            >
              <p className="text-[11px] font-semibold text-[#0F766E]">
                {mod.phase}
              </p>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                Module {mod.number}. {mod.title}
              </h3>
              <ul className="mt-1.5 list-disc pl-5 text-xs text-slate-700 space-y-0.5">
                {mod.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-800">
                <strong>Lab:</strong> {mod.lab}
              </p>
              <p className="mt-0.5 text-xs text-slate-800">
                <strong>Deliverable:</strong> {mod.deliverable}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-3 border-t border-slate-300 text-xs text-slate-600">
          <strong>{JEEVI_CONTACT.brandName}</strong> · {JEEVI_CONTACT.addressLine}{' '}
          · {JEEVI_CONTACT.phoneDisplay} · {JEEVI_CONTACT.email}
        </div>
      </div>

      {/* Interactive Print-Friendly Syllabus Sheet Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="printable-syllabus-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="w-full max-w-3xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0068D6]">
                  Print-friendly syllabus
                </p>
                <h2
                  id="printable-syllabus-title"
                  className="text-base sm:text-lg font-bold text-slate-900"
                >
                  Forward Deployed Engineer Course — 12 Modules
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Save Offline File</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close printable syllabus"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 bg-slate-50">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">
                  {COURSE_META.facts.join(' · ')}
                </p>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {COURSE_META.body}
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Choose “Save as PDF” in your browser’s print dialog, or use
                  “Save Offline File” to keep a printable copy.
                </p>
              </div>

              {SYLLABUS_MODULES.map((mod) => (
                <div
                  key={mod.number}
                  className="rounded-lg border border-slate-200 bg-white p-5"
                >
                  <p className="text-xs font-mono font-semibold text-[#0F766E]">
                    {mod.phase}
                  </p>
                  <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                    Module {mod.number}. {mod.title}
                  </h3>
                  <ul className="mt-2.5 list-disc pl-5 text-sm text-slate-700 space-y-1">
                    {mod.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                  <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">Lab: </span>
                      {mod.lab}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        Deliverable:{' '}
                      </span>
                      {mod.deliverable}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
