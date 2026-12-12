import type { Metadata } from 'next';
import { LegalArticle } from '@/components/legal-article';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Tawny Press handles information when you visit liveitfirstjournal.com.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalArticle kicker="Tawny Press" title="PRIVACY.">
      <p>Last updated: December 2026</p>
      <h2>Who we are</h2>
      <p>
        {siteConfig.name} is published by {siteConfig.publisher}. This policy explains how we
        handle information when you visit {siteConfig.url.replace('https://', '')}.
      </p>
      <h2>What this website collects</h2>
      <p>The site itself is a brochure. It does not take payment and it does not run a newsletter.</p>
      <ul>
        <li>Information you send if you email us</li>
        <li>Standard server logs from the host, such as browser type and pages requested</li>
      </ul>
      <h2>Buying the journal</h2>
      <p>
        Purchases go to our Etsy listing. Etsy collects the name, address, payment and message
        details needed to fulfil the order, under Etsy&apos;s own privacy policy. We do not see
        your card details.
      </p>
      <h2>Your rights</h2>
      <p>
        If you are in the UK, you can ask for a copy of personal information we hold, and you can
        ask us to correct or delete it. Email{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
      <h2>Cookies</h2>
      <p>
        See the <a href="/cookies">cookie policy</a>. This site is built to work without tracking
        cookies.
      </p>
    </LegalArticle>
  );
}
