import type { Metadata } from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/config';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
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
        url: '/covers/B_front.png',
        width: 1240,
        height: 1754,
        alt: `${siteConfig.name} - ${siteConfig.keyLines.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.subtitle}`,
    description: siteConfig.description,
    images: ['/covers/B_front.png'],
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
    'theme-color': '#D99E3E',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${dmSans.variable} h-full`}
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
          'A 30-day guided journal that helps you step inside the life you want, before it arrives. Every prompt is grounded in what psychology tells us about visualisation, attention and achieving your goals.',
        // TODO: Add ISBN when available
        // isbn: '',
        // TODO: Add author when confirmed
        // author: { '@type': 'Person', name: '' },
        publisher: { '@type': 'Organization', name: siteConfig.publisher },
        workExample: [
          {
            '@type': 'Book',
            bookFormat: 'https://schema.org/Paperback',
            // TODO: Add ISBN when available
          },
          {
            '@type': 'Book',
            bookFormat: 'https://schema.org/Hardcover',
            // TODO: Add ISBN when available
          },
        ],
      },
      {
        '@type': 'Product',
        name: `${siteConfig.name}: ${siteConfig.subtitle}`,
        description:
          'A practical 30-day guided journal. Paperback or hardback. Printed in the UK to order.',
        image: [`${siteConfig.url}/covers/B_front.png`],
        brand: { '@type': 'Brand', name: siteConfig.name },
        offers: [
          {
            '@type': 'Offer',
            name: 'Paperback',
            priceCurrency: 'GBP',
            price: '15.00',
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            url: siteConfig.buyUrl,
          },
          {
            '@type': 'Offer',
            name: 'Hardback',
            priceCurrency: 'GBP',
            price: '22.99',
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            url: siteConfig.buyUrl,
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
