import type { Metadata } from 'next';
import { LegalArticle } from '@/components/legal-article';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms for using the Live It First website and buying the journal.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalArticle kicker="Tawny Press" title="TERMS.">
      <p>Last updated: December 2026</p>
      <h2>This website</h2>
      <p>
        {siteConfig.url.replace('https://', '')} is operated by {siteConfig.publisher} to describe{' '}
        {siteConfig.name}. The words and pictures are owned by {siteConfig.publisher}. Please
        don&apos;t copy them for your own product.
      </p>
      <h2>The journal</h2>
      <p>
        {siteConfig.name} is a printed guided journal. It is a writing tool. It is not therapy,
        medical treatment, or a promise that a goal will come true.
      </p>
      <p>
        Copies are printed to order in the UK. The pages are the same in every colour. Paperback
        and hardback differ in the binding, not the inside.
      </p>
      <h2 id="delivery">Delivery and returns</h2>
      <p>
        The product page says UK delivery is included. That line, and the prices beside it, still
        need a final check against the Etsy listing before we treat them as confirmed. Delivery
        times are not confirmed yet. You should receive tracking when a copy ships.
      </p>
      <p>
        If a copy arrives damaged, email us and we will replace it or refund it. Because each
        journal is printed to order, a change of mind may not be refundable once printing has
        started. Your statutory rights under UK consumer law are unaffected.
      </p>
      <p>
        Checkout happens on Etsy. Etsy&apos;s terms apply to the payment, as well as these terms.
      </p>
      <h2>Liability</h2>
      <p>
        To the extent the law allows, {siteConfig.publisher} is not liable for indirect or
        consequential loss from using the website or the journal. Nothing here limits liability
        that UK law does not allow us to limit.
      </p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of England and Wales.</p>
      <h2 id="contact">Contact</h2>
      <p>
        Questions: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>
    </LegalArticle>
  );
}
