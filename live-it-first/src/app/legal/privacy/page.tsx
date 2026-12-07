import type { Metadata } from 'next';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `${copy.legal.privacy.title} — ${siteConfig.name}`,
  description: 'Privacy policy for Live It First website and journal purchases.',
};

export default function PrivacyPage() {
  return (
    <div className="section-padding">
      <div className="container">
        <article className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {copy.legal.privacy.title}
          </h1>

          {/* TODO: This is a placeholder. Requires legal review before launch. */}
          <div className="p-6 bg-amber-50 border border-amber-200 mb-8">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This page is a placeholder and requires legal review before launch.
            </p>
          </div>

          <div className="prose text-[var(--color-text-muted)]">
            <p>{copy.legal.privacy.placeholder}</p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              What information we collect
            </h2>
            <p>
              When you purchase a journal, we collect your name, email address, delivery address, 
              and payment information. Payment is processed securely by our payment provider.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              How we use your information
            </h2>
            <p>
              We use your information to fulfil your order, communicate about your purchase, 
              and improve our website and products.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Newsletter
            </h2>
            <p>
              If you sign up for our newsletter, we will store your email address and send you 
              occasional updates. You can unsubscribe at any time.
            </p>
            {/* TODO: Add email list provider name when confirmed */}

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Contact
            </h2>
            <p>
              {/* TODO: Add contact email when confirmed */}
              For questions about this privacy policy or your data, please contact us at{' '}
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
