import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRACTICE_INFO } from '../data/practiceData';

const NAV_LINKS = [
  { href: '#practice', label: 'The Practice' },
  { href: '#optometrist', label: 'Meet Dev' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Visit & Book' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-inverse-surface text-inverse-on-surface border-b border-outline">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="type-label-sm uppercase text-primary-container">
            {PRACTICE_INFO.utilityTag}
          </span>
          <div className="flex items-center gap-6">
            <a
              href={PRACTICE_INFO.phoneHref}
              className="type-body-sm text-inverse-on-surface hover:text-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container rounded-sm"
            >
              Call {PRACTICE_INFO.phoneDisplay}
            </a>
            <span className="hidden sm:inline type-body-sm text-secondary-container">
              {PRACTICE_INFO.hoursShort}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 h-[76px] flex items-center justify-between gap-8">
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md"
          >
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0">
              <span className="type-title-md">D</span>
            </div>
            <div className="flex flex-col">
              <span className="type-title-md text-on-surface leading-none whitespace-nowrap">
                {PRACTICE_INFO.brandName}
              </span>
              <span className="type-label-sm uppercase text-on-surface-variant whitespace-nowrap mt-0.5">
                {PRACTICE_INFO.brandSubtitle}
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="type-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary-container text-on-primary-container type-label-lg whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
            >
              Book Appointment
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="md:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-4"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 type-label-lg text-on-surface hover:text-primary transition-colors ${
                    idx < NAV_LINKS.length - 1 ? 'border-b border-outline-variant' : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center h-12 rounded-full bg-primary-container text-on-primary-container type-label-lg"
              >
                Book Appointment
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
