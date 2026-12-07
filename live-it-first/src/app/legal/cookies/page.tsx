import type { Metadata } from 'next';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `${copy.legal.cookies.title} — ${siteConfig.name}`,
  description: 'Cookie policy for the Live It First website.',
};

export default function CookiesPage() {
  return (
    <div className="section-padding">
      <div className="container">
        <article className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {copy.legal.cookies.title}
          </h1>

          {/* TODO: This is a placeholder. Requires legal review before launch. */}
          <div className="p-6 bg-amber-50 border border-amber-200 mb-8">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This page is a placeholder and requires legal review before launch.
            </p>
          </div>

          <div className="prose text-[var(--color-text-muted)]">
            <p>{copy.legal.cookies.placeholder}</p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              What are cookies?
            </h2>
            <p>
              Cookies are small text files that websites store on your device. They help websites 
              remember your preferences and understand how you use the site.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Cookies we use
            </h2>
            <p>
              This website uses minimal cookies:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Essential cookies:</strong> Required for the website to function properly.
              </li>
              {/* TODO: Update this list when analytics or other tools are added */}
            </ul>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Managing cookies
            </h2>
            <p>
              You can control cookies through your browser settings. Note that disabling cookies 
              may affect how the website works.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Contact
            </h2>
            <p>
              {/* TODO: Add contact email when confirmed */}
              For questions about cookies, please contact us at{' '}
              <a 
                href={`mailto:${siteConfig.email}`}
                className="text-[var(--color-secondary)] hover:underline"
              >
                {siteConfig.email}
              </a>.
            </p>

            <p className="mt-8 text-sm">
              Last updated: December 2026
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
