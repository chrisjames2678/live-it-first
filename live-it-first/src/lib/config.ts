/**
 * Site configuration
 * 
 * All user-facing strings and settings in one place.
 * Easy to update for ASA compliance and future changes.
 */

import { CoverColour } from './theme';

export const siteConfig = {
  name: 'Live It First',
  subtitle: 'A 30-Day Manifestation Journal',
  publisher: 'Tawny Press',
  
  // TODO: Update when domain is confirmed
  url: 'https://liveitfirst.co.uk',
  
  // TODO: Update with actual contact email
  email: 'hello@liveitfirst.co.uk',
  
  // TODO: Update with legal copyright name
  copyrightName: '[Copyright holder name]',
  
  description: 'Live It First is a 30-day guided journal to create vivid visualisations of your goal. 152 pages, A5, available in six colours. Paperback £15, hardback £22.99.',
  
  // Default buy link - fallback for all colours
  defaultBuyUrl: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal',
  
  // Per-colour buy URLs (TODO: update with actual per-colour listings)
  buyUrls: {
    coral: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Coral listing
    navy: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Navy listing
    pink: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Pink listing
    yellow: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Yellow listing
    violet: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Violet listing
    emerald: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal', // TODO: Emerald listing
  } as Record<CoverColour, string>,
  
  // Where to buy
  retailers: {
    etsy: true,
    amazon: true,  // TODO: Add Amazon link when available
    website: true, // TODO: Add Stripe checkout when ready
  },
  
  product: {
    formats: {
      paperback: {
        name: 'Paperback',
        price: 15.00,
        priceDisplay: '£15',
      },
      hardback: {
        name: 'Hardback',
        price: 22.99,
        priceDisplay: '£22.99',
      },
    },
    specs: {
      size: 'A5 (148 × 210 mm)',
      pages: '152',
      interior: 'Black and white',
      cover: 'Colour',
      dailyTime: '15–20 minutes',
      days: '30',
    },
    // TODO: Add ISBNs when available
    isbn: {
      paperback: null,
      hardback: null,
    },
  },
  
  social: {
    // TODO: Add when accounts exist
    instagram: null,
    twitter: null,
  },
  
  keyLines: {
    eyebrow: '30 DAYS. ONE GOAL.',
    headline: 'Live It First.',
    subhead: 'Thirty memories from your future.',
    strapline: 'Visualise it. Write it. Replay it.',
  },
};

export type SiteConfig = typeof siteConfig;

export function getBuyUrl(colour: CoverColour): string {
  return siteConfig.buyUrls[colour] || siteConfig.defaultBuyUrl;
}
