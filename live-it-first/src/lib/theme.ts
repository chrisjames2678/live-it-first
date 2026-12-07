/**
 * Theme configuration for Live It First
 * 
 * Default: Theme B 'Ground Line'
 * 
 * To switch themes, change the ACTIVE_THEME export below.
 * See README.md for theme alternatives.
 */

export type ThemeId = 'B' | 'A' | 'C';

interface ThemeConfig {
  id: ThemeId;
  name: string;
  codename: string;
  colors: {
    primary: string;      // Main brand colour (hero background, buttons)
    secondary: string;    // Accent colour (text on primary, secondary elements)
    background: string;   // Page background
    text: string;         // Body text on background
    textMuted: string;    // Secondary text
    accent?: string;      // Optional accent (e.g., Day 1 dot)
  };
  fonts: {
    heading: string;      // Google Fonts name for headings
    body: string;         // Google Fonts name for body
  };
  coverImage: string;     // Path to cover front image
}

export const themes: Record<ThemeId, ThemeConfig> = {
  B: {
    id: 'B',
    name: 'Ground Line',
    codename: 'ground-line',
    colors: {
      primary: '#D99E3E',     // Ochre
      secondary: '#1F4536',    // Forest
      background: '#F3EBDD',   // Cream
      text: '#1F4536',         // Forest (for text on cream)
      textMuted: '#4A6355',    // Muted forest
    },
    fonts: {
      heading: 'Fraunces',     // Soft, semibold
      body: 'DM Sans',
    },
    coverImage: '/covers/B_front.png', // TODO: Add cover image
  },
  A: {
    id: 'A',
    name: 'Thirty Scenes',
    codename: 'thirty-scenes',
    colors: {
      primary: '#F2ECE1',      // Cream
      secondary: '#7A2430',    // Oxblood
      background: '#F2ECE1',   // Cream
      text: '#1E1B18',         // Ink
      textMuted: '#4A4542',    // Muted ink
      accent: '#7A2430',       // Oxblood for Day 1 dot
    },
    fonts: {
      heading: 'Instrument Serif',
      body: 'Inter Tight',
    },
    coverImage: '/covers/A_front.png', // TODO: Add cover image
  },
  C: {
    id: 'C',
    name: 'First, in Italics',
    codename: 'first-in-italics',
    colors: {
      primary: '#C4452D',      // Terracotta
      secondary: '#F5EDE1',    // Cream
      background: '#F5EDE1',   // Cream
      text: '#C4452D',         // Terracotta (for text on cream)
      textMuted: '#8A5A4E',    // Muted terracotta
      accent: '#F2C6B4',       // Blush
    },
    fonts: {
      heading: 'Bricolage Grotesque',
      body: 'Inter Tight',
    },
    coverImage: '/covers/C_front.png', // TODO: Add cover image
  },
};

/**
 * Active theme - change this to switch the entire site's appearance
 */
export const ACTIVE_THEME: ThemeId = 'B';

export const theme = themes[ACTIVE_THEME];

/**
 * CSS custom properties for the active theme
 */
export function getThemeCSSVariables(): string {
  const t = theme;
  return `
    :root {
      --color-primary: ${t.colors.primary};
      --color-secondary: ${t.colors.secondary};
      --color-background: ${t.colors.background};
      --color-text: ${t.colors.text};
      --color-text-muted: ${t.colors.textMuted};
      --color-accent: ${t.colors.accent || t.colors.secondary};
      --font-heading: '${t.fonts.heading}', serif;
      --font-body: '${t.fonts.body}', sans-serif;
    }
  `.trim();
}
