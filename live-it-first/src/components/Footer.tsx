import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { copy } from '@/lib/copy';

const footerLinks = [
  { label: 'How it Works', href: '#how-it-works' },
  { label: "What's Inside", href: '#whats-inside' },
  { label: 'Why it Works', href: '#why-it-works' },
  { label: 'Choose Colour', href: '#choose-colour' },
  { label: 'FAQ', href: '#faq' },
];

const legalLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-12 md:py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-semibold">
              {siteConfig.name}
            </Link>
            <p className="text-sm text-[var(--color-text-muted)] mt-2 max-w-xs">
              {copy.footer.tagline}
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">
              Navigate
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar: Tawny Press shown ONLY here */}
        <div className="pt-8 border-t border-[var(--color-border)]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.footer.copyright.replace('{year}', String(COPYRIGHT_YEAR))}
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.footer.publisher}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
