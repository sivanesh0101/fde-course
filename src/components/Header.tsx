import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SECTION_NAV_LINKS } from '../data/courseData';
import { JEEVI_CONTACT } from '../data/batchData';
import { trackEvent } from '../lib/analytics';

interface HeaderProps {
  onOpenLeadModal: (source: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLeadModal }) => {
  const [activeSection, setActiveSection] = useState<string>('outcomes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = SECTION_NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleSectionJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <div className="no-print">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0068D6] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Main Jeevi Academy Top Bar — strict 3-zone contract */}
      <header className="relative md:sticky md:top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href={JEEVI_CONTACT.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-slate-900 font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
            aria-label="Jeevi Academy Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="28" height="28" rx="6" fill="#0068D6" />
              <path
                d="M16.75 7.5V16.25C16.75 18.6 15.1 20.25 12.65 20.25C10.9 20.25 9.65 19.45 9 18.25L10.85 17.05C11.2 17.75 11.75 18.15 12.55 18.15C13.65 18.15 14.3 17.45 14.3 16.1V7.5H16.75Z"
                fill="white"
              />
              <circle cx="19.5" cy="19.25" r="1.75" fill="#5EEAD4" />
            </svg>
            <span>Jeevi Academy</span>
          </a>

          {/* Zone 2: 4 concise single-line site navigation links */}
          <nav
            aria-label="Jeevi Academy navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href={JEEVI_CONTACT.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0068D6] transition-colors whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <a
              href={JEEVI_CONTACT.devopsCourseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0068D6] transition-colors whitespace-nowrap shrink-0"
            >
              DevOps
            </a>
            <a
              href="#program-details"
              className="hover:text-[#0068D6] transition-colors whitespace-nowrap shrink-0"
            >
              Mentors
            </a>
            <a
              href={JEEVI_CONTACT.contactPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0068D6] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', {
                  cta_label: 'Get Batch Details',
                  location: 'header',
                });
                onOpenLeadModal('header');
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#0068D6] hover:bg-[#0052AD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Batch Details
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-site-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile site drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-site-menu"
            aria-label="Mobile Jeevi Academy navigation"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
          >
            <a
              href={JEEVI_CONTACT.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-[#0068D6]"
            >
              All Courses
            </a>
            <a
              href={JEEVI_CONTACT.devopsCourseUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-[#0068D6]"
            >
              DevOps Training in Chennai
            </a>
            <a
              href="#program-details"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-[#0068D6]"
            >
              Instructor & Delivery
            </a>
            <a
              href={JEEVI_CONTACT.contactPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-[#0068D6]"
            >
              Contact Admissions ({JEEVI_CONTACT.phoneDisplay})
            </a>
          </nav>
        )}
      </header>

      {/* Sticky Course Section Navigation — single compact row (<15% mobile height) */}
      <div className="sticky top-0 md:top-16 z-30 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Course page sections"
            className="flex items-center justify-between gap-4 h-11 overflow-x-auto no-scrollbar"
          >
            <div className="flex items-center gap-1 sm:gap-2 min-w-max">
              {SECTION_NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleSectionJump(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-2.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#0068D6] font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 -bottom-[5px] h-0.5 bg-[#0068D6]"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <span className="hidden lg:inline-block text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
              /forward-deployed-engineer-course/
            </span>
          </nav>
        </div>
      </div>
    </div>
  );
};
