/**
 * Site configuration
 * 
 * All user-facing strings and settings in one place.
 * Easy to update for ASA compliance and future changes.
 */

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
  
  description: 'Live It First is a 30-day guided journal for getting clear about one goal and rehearsing it on the page. Paperback from £15, hardback £22.99. Printed in the UK.',
  
  // Buy link - single config value, easy to swap to Stripe later
  buyUrl: 'https://www.etsy.com/uk/listing/4631755613/manifestation-journal-30-day-guided-goal',
  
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
      day30Time: 'about an hour',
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
    tagline: 'Picture it clearly. Then do the work.',
    hook: 'Don\'t just wish for it. Live it first.',
    proposition: 'Imagining doesn\'t replace doing. But it makes the doing clearer, easier and more likely.',
    intro: 'Manifestation with its feet on the ground. No crystals, no promised outcomes — just a pen, thirty days, and a clearer picture of what you want.',
  },
};

export type SiteConfig = typeof siteConfig;
