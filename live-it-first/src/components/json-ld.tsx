import { formats, siteConfig } from '@/lib/config';
import { faqItems } from '@/lib/journal';
import { coverColours } from '@/lib/theme';

export function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: siteConfig.publisher,
        url: siteConfig.url,
      },
      {
        '@type': 'Book',
        name: siteConfig.name,
        inLanguage: 'en-GB',
        numberOfPages: 152,
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/og.jpg`,
        publisher: { '@type': 'Organization', name: siteConfig.publisher },
      },
      {
        '@type': 'Product',
        name: siteConfig.name,
        description: siteConfig.description,
        image: coverColours.map((colour) => `${siteConfig.url}${colour.image}`),
        brand: { '@type': 'Brand', name: siteConfig.name },
        url: siteConfig.url,
        offers: formats.map((format) => ({
          '@type': 'Offer',
          name: format.name,
          priceCurrency: 'GBP',
          price: format.priceValue,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          url: siteConfig.etsyListingUrl,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
