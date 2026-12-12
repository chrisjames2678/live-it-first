/**
 * Site settings.
 *
 * Prices match Chris's mockup and are still marked provisional there.
 * The Etsy URL is one listing for every colour and format until
 * separate listings exist.
 */

import { coverColours, type CoverColour } from './theme';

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

export const siteConfig = {
  name: 'Live It First',
  publisher: 'Tawny Press',
  url: 'https://liveitfirstjournal.com',
  // Inbox not confirmed. Update before launch if this address is wrong.
  email: 'hello@liveitfirstjournal.com',
  description:
    'Create 30 vivid visualisations of one goal in this practical guided journal. Six cover colours, paperback or hardback, printed to order in the UK.',
  etsyListingUrl,
  buyUrls: Object.fromEntries(
    coverColours.map((colour) => [colour.id, etsyListingUrl]),
  ) as Record<CoverColour, string>,
  product: {
    specs: {
      size: 'A5 (148 × 210 mm)',
      pages: '152, on 80gsm cream paper',
      dailyTime: '15–20 minutes',
    },
  },
};

export type SiteConfig = typeof siteConfig;

export function getBuyUrl(colour: CoverColour): string {
  return siteConfig.buyUrls[colour] || siteConfig.etsyListingUrl;
}

export function getFormat(id: FormatId) {
  return formats.find((format) => format.id === id) ?? formats[0];
}
