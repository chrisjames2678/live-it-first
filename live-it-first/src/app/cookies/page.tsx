import type { Metadata } from 'next';
import { LegalArticle } from '@/components/legal-article';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Cookie policy',
  description: 'Cookies used on the Live It First website.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalArticle kicker="Tawny Press" title="COOKIES.">
      <p>Last updated: December 2026</p>
      <h2>What this site uses</h2>
      <p>
        {siteConfig.name} does not set advertising or analytics cookies. The host may keep a
        short-lived technical cookie so the site can load. You can block cookies in your browser.
        The pages will still open.
      </p>
      <h2>Stripe and Etsy</h2>
      <p>
        If you follow an order link, you leave this site for Stripe Checkout. Stripe sets its own
        cookies under its own policy. The same is true if you open the{' '}
        <a href={siteConfig.etsyListingUrl}>Etsy listing</a>.
      </p>
      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>
    </LegalArticle>
  );
}
