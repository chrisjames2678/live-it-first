import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `Terms of Use — ${siteConfig.name}`,
  description: `Terms of use for ${siteConfig.name}`,
};

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container">
        <div className="max-w-2xl mx-auto prose">
          <h1 className="text-3xl md:text-4xl font-semibold mb-8">Terms of Use</h1>
          
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Last updated: December 2026
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">About this website</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            This website is operated by {siteConfig.publisher} to provide information about 
            {siteConfig.name}: {siteConfig.subtitle}.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Use of this website</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            By using this website, you agree to these terms. The content is provided for general 
            information purposes only.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Intellectual property</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            All content on this website, including text, images, and design, is owned by 
            {siteConfig.publisher} and protected by copyright law. You may not reproduce or 
            distribute any content without permission.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Product disclaimer</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            {siteConfig.name} is a guided journaling product. It is not a substitute for 
            professional advice, therapy, or medical treatment. Individual results may vary.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Purchases</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            Purchases are made through third-party platforms (Etsy, Amazon). Those purchases are 
            subject to the terms and conditions of those platforms.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Limitation of liability</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            To the fullest extent permitted by law, {siteConfig.publisher} shall not be liable 
            for any indirect, incidental, or consequential damages arising from the use of this 
            website or our products.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Governing law</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            These terms are governed by the laws of England and Wales.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Changes to these terms</h2>
          <p className="text-[var(--color-text-muted)] mb-4">
            We may update these terms from time to time. Continued use of the website after 
            changes constitutes acceptance of the new terms.
          </p>
        </div>
      </div>
    </div>
  );
}
