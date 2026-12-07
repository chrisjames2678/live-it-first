'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

const navLinks = [
  { label: 'The journal', href: '#the-journal' },
  { label: 'Inside', href: '#inside' },
  { label: 'How it works', href: '#how' },
  { label: 'Questions', href: '#faq' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-[var(--color-background)] border-b border-[var(--color-rule)]'
            : 'bg-transparent'
        }`}
        onKeyDown={handleKeyDown}
      >
        <nav className="container flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className={`font-[var(--font-body)] text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
              isScrolled
                ? 'text-[var(--color-text)]'
                : 'text-[var(--color-secondary)]'
            }`}
          >
            {siteConfig.name}
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:opacity-70 ${
                  isScrolled
                    ? 'text-[var(--color-text)]'
                    : 'text-[var(--color-secondary)]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#buy"
              className={`btn text-xs py-2 px-4 ${
                isScrolled ? 'btn-primary' : 'btn-primary'
              }`}
            >
              Buy the journal
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`md:hidden p-2 -mr-2 ${
              isScrolled
                ? 'text-[var(--color-text)]'
                : 'text-[var(--color-secondary)]'
            }`}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--color-secondary)]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="container h-full flex flex-col">
            <div className="flex items-center justify-between h-16">
              <Link
                href="/"
                className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-background)]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {siteConfig.name}
              </Link>
              <button
                type="button"
                className="p-2 -mr-2 text-[var(--color-background)]"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center gap-8 pb-16">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-2xl font-[var(--font-heading)] font-semibold text-[var(--color-background)] hover:opacity-70 transition-opacity"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#buy"
                className="btn btn-inverted mt-4 w-fit"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Buy the journal
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
