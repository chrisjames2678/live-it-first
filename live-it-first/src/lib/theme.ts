/**
 * Theme configuration for Live It First
 * 
 * New neutral design with 6 cover colour options.
 * The site itself is neutral (warm off-white) so the covers supply the colour.
 */

export type CoverColour = 'coral' | 'navy' | 'pink' | 'yellow' | 'violet' | 'emerald';

export interface CoverOption {
  id: CoverColour;
  name: string;
  hex: string;
  textColor: string; // For contrast on the cover
  coverImage: string;
}

export const coverColours: CoverOption[] = [
  {
    id: 'coral',
    name: 'Coral',
    hex: '#F48067',
    textColor: '#141413',
    coverImage: '/covers/coral.png',
  },
  {
    id: 'navy',
    name: 'Navy',
    hex: '#12354E',
    textColor: '#FFFFFF',
    coverImage: '/covers/navy.png',
  },
  {
    id: 'pink',
    name: 'Pink',
    hex: '#F27291',
    textColor: '#141413',
    coverImage: '/covers/pink.png',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    hex: '#FFD23F',
    textColor: '#141413',
    coverImage: '/covers/yellow.png',
  },
  {
    id: 'violet',
    name: 'Violet',
    hex: '#6B47E0',
    textColor: '#FFFFFF',
    coverImage: '/covers/violet.png',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    hex: '#0F8F55',
    textColor: '#FFFFFF',
    coverImage: '/covers/emerald.png',
  },
];

export const defaultColour: CoverColour = 'coral';

export function getCoverByColour(colour: CoverColour): CoverOption {
  return coverColours.find(c => c.id === colour) || coverColours[0];
}

/**
 * Site-wide design tokens - neutral palette
 */
export const siteTheme = {
  colors: {
    background: '#F8F6F1',      // Warm off-white
    text: '#141413',            // Near-black
    textMuted: '#5A5A58',       // Muted text
    border: '#E5E3DE',          // Subtle border
    white: '#FFFFFF',
    accent: '#F48067',          // Coral as default accent
  },
  fonts: {
    heading: 'Anton',           // Big headings
    body: 'DM Sans',            // Body text
    emphasis: 'Fraunces',       // Italic emphasis
  },
};
