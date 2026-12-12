import type { Metadata } from 'next';
import { Anton, DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/config';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.subtitle}`,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.subtitle}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/covers/coral.png',
        width: 1240,
        height: 1754,
        alt: `${siteConfig.name} - ${siteConfig.keyLines.strapline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.subtitle}`,
    description: siteConfig.description,
    images: ['/covers/coral.png'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  other: {
    'theme-color': '#F8F6F1',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en-GB"
      className={`${anton.variable} ${dmSans.variable} ${fraunces.variable} h-full`}
    >
      <head>
        <BookJsonLd />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Navigation />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

function BookJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        name: `${siteConfig.name}: ${siteConfig.subtitle}`,
        inLanguage: 'en-GB',
        bookFormat: 'https://schema.org/Paperback',
        numberOfPages: 152,
        description:
          'A 30-day guided journal to create vivid visualisations of your goal. 152 pages of guided prompts based on psychology research.',
        publisher: { '@type': 'Organization', name: siteConfig.publisher },
        workExample: [
          {
            '@type': 'Book',
            bookFormat: 'https://schema.org/Paperback',
          },
          {
            '@type': 'Book',
            bookFormat: 'https://schema.org/Hardcover',
          },
        ],
      },
      {
        '@type': 'Product',
        name: `${siteConfig.name}: ${siteConfig.subtitle}`,
        description:
          'A practical 30-day guided visualisation journal. Available in six colours, paperback or hardback. Printed in the UK.',
        image: [`${siteConfig.url}/covers/coral.png`],
        brand: { '@type': 'Brand', name: siteConfig.name },
        offers: [
          {
            '@type': 'Offer',
            name: 'Paperback',
            priceCurrency: 'GBP',
            price: '15.00',
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            url: siteConfig.defaultBuyUrl,
          },
          {
            '@type': 'Offer',
            name: 'Hardback',
            priceCurrency: 'GBP',
            price: '22.99',
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            url: siteConfig.defaultBuyUrl,
          },
        ],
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
