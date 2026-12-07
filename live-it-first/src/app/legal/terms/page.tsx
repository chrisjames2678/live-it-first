import type { Metadata } from 'next';
import { copy } from '@/lib/copy';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `${copy.legal.terms.title} — ${siteConfig.name}`,
  description: 'Terms of sale for Live It First journal purchases.',
};

export default function TermsPage() {
  return (
    <div className="section-padding">
      <div className="container">
        <article className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {copy.legal.terms.title}
          </h1>

          {/* TODO: This is a placeholder. Requires legal review before launch. */}
          <div className="p-6 bg-amber-50 border border-amber-200 mb-8">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> This page is a placeholder and requires legal review before launch.
            </p>
          </div>

          <div className="prose text-[var(--color-text-muted)]">
            <p>{copy.legal.terms.placeholder}</p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Products
            </h2>
            <p>
              Live It First is a printed guided journal, available in paperback and hardback formats. 
              Each copy is printed to order in the UK by Bookvault.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Pricing and payment
            </h2>
            <p>
              All prices are in GBP and include VAT where applicable. 
              Postage is calculated at checkout based on your delivery address.
            </p>
            {/* TODO: Confirm VAT treatment with accountant */}

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Delivery
            </h2>
            <p>
              Copies are printed to order. Dispatch times will be confirmed once proofs are signed off. 
              You will receive tracking information when your parcel leaves the printer.
            </p>
            {/* TODO: Confirm typical dispatch and delivery times */}

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Returns and refunds
            </h2>
            <p>
              If your copy arrives damaged or faulty, please contact us and we will replace it or 
              refund you. Because each journal is printed to order, we may not be able to refund a 
              change of mind once printing has started.
            </p>
            <p>
              Your statutory rights under UK consumer law are unaffected.
            </p>

            <h2 className="text-xl font-semibold mt-8 mb-4 text-[var(--color-text)]">
              Contact
            </h2>
            <p>
              {/* TODO: Add contact email when confirmed */}
              For questions about these terms, please contact us at{' '}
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
