import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { copy } from '@/lib/copy';

const COPYRIGHT_YEAR = 2026;

export function Footer() {

  return (
    <footer className="bg-[var(--color-background)] border-t border-[var(--color-rule)]">
      <div className="container section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text)]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-4 text-sm text-[var(--color-text-muted)] max-w-xs">
              {copy.footer.tagline}
            </p>
          </div>

          {/* Journal links */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text)] mb-4">
              {copy.footer.columns.journal.title}
            </h3>
            <ul className="space-y-3">
              {copy.footer.columns.journal.links.map((link) => (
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

          {/* Help links */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text)] mb-4">
              {copy.footer.columns.help.title}
            </h3>
            <ul className="space-y-3">
              {copy.footer.columns.help.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {siteConfig.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    Email
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-text)] mb-4">
              {copy.footer.columns.legal.title}
            </h3>
            <ul className="space-y-3">
              {copy.footer.columns.legal.links.map((link) => (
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

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[var(--color-rule)] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--color-text-muted)]">
          <p>
            &copy; {COPYRIGHT_YEAR} {siteConfig.copyrightName}
          </p>
          <p>{copy.footer.printedIn}</p>
        </div>
      </div>
    </footer>
  );
}
