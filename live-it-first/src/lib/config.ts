/**
 * Site settings.
 *
 * Book prices are the live Tawny Press prices in GBP. Each cover and format
 * has its own Stripe Checkout Payment Link. The Etsy URL stays as a secondary
 * listing for the same journal.
 */

import type { CoverColour } from './theme';

export const etsyListingUrl =
  'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal';

export const formats = [
  {
    id: 'paperback',
    name: 'Paperback',
    price: '£16.99',
    priceValue: '16.99',
  },
  {
    id: 'hardback',
    name: 'Hardback',
    price: '£24.99',
    priceValue: '24.99',
  },
] as const;

export type FormatId = (typeof formats)[number]['id'];

export const paymentLinks = {
  paperback: {
    coral: 'https://buy.stripe.com/bJecMYgaxe9D993aH5gjC00',
    navy: 'https://buy.stripe.com/cNi5kwe2paXretndThgjC01',
    pink: 'https://buy.stripe.com/7sY6oAcYlfdH0Cx6qPgjC02',
    yellow: 'https://buy.stripe.com/4gMfZacYl4z3gBvg1pgjC03',
    violet: 'https://buy.stripe.com/9B6bIU1fD5D74SN16vgjC04',
    emerald: 'https://buy.stripe.com/6oUcMYf6t5D71GB8yXgjC05',
  },
  hardback: {
    coral: 'https://buy.stripe.com/8x228k6zXd5z3OJ9D1gjC06',
    navy: 'https://buy.stripe.com/5kQ7sE8I57Lf84Z3eDgjC07',
    pink: 'https://buy.stripe.com/28E28kf6tghL84Z2azgjC08',
    yellow: 'https://buy.stripe.com/00waEQbUh9Tnclf5mLgjC09',
    violet: 'https://buy.stripe.com/dRm00caQd2qVclf8yXgjC0a',
    emerald: 'https://buy.stripe.com/7sY4gs5vT7Lf4SNaH5gjC0b',
  },
} as const satisfies Record<FormatId, Record<CoverColour, string>>;

export const variantSkus = {
  paperback: {
    coral: 'LIF-PB-CORAL',
    navy: 'LIF-PB-NAVY',
    pink: 'LIF-PB-PINK',
    yellow: 'LIF-PB-YELLOW',
    violet: 'LIF-PB-VIOLET',
    emerald: 'LIF-PB-EMERALD',
  },
  hardback: {
    coral: 'LIF-HB-CORAL',
    navy: 'LIF-HB-NAVY',
    pink: 'LIF-HB-PINK',
    yellow: 'LIF-HB-YELLOW',
    violet: 'LIF-HB-VIOLET',
    emerald: 'LIF-HB-EMERALD',
  },
} as const satisfies Record<FormatId, Record<CoverColour, string>>;

export const delivery = {
  uk: {
    label: 'UK Standard Delivery',
    price: '£3.95',
    window: '7–11 business days, including printing',
    confirmation:
      'UK orders typically arrive within 7–11 business days: 5–7 business days for printing, then 2–4 business days of tracked delivery.',
  },
  international: {
    label: 'International Standard Delivery',
    price: '£6.95',
    window: '10–15 business days',
    confirmation: 'International orders typically arrive within 10–15 business days.',
  },
} as const;

export const siteConfig = {
  name: 'Live It First',
  publisher: 'Tawny Press',
  url: 'https://liveitfirstjournal.com',
  // Inbox not confirmed. Update before launch if this address is wrong.
  email: 'hello@liveitfirstjournal.com',
  description:
    'Create 30 vivid visualisations of one goal in this practical guided journal. Six cover colours, paperback or hardback, printed to order in the UK.',
  etsyListingUrl,
  product: {
    specs: {
      size: 'A5 (148 × 210 mm)',
      pages: '152, on 80gsm cream paper',
      dailyTime: '15–20 minutes',
    },
  },
};

export type SiteConfig = typeof siteConfig;

export function getPaymentLink(formatId: FormatId, colour: CoverColour): string {
  return paymentLinks[formatId][colour];
}

export function getSku(formatId: FormatId, colour: CoverColour): string {
  return variantSkus[formatId][colour];
}

export function getFormat(id: FormatId) {
  return formats.find((format) => format.id === id) ?? formats[0];
}
