/**
 * Cover colours and the ink used on each colour field.
 * Stage background, giant type and tile text come from Chris's mockup.
 */

export const coverColours = [
  {
    id: 'coral',
    name: 'Coral',
    background: '#F48067',
    giant: '#051230',
    ink: '#051230',
    image: '/covers/coral.webp',
  },
  {
    id: 'navy',
    name: 'Navy',
    background: '#12354E',
    giant: '#F99D1B',
    ink: '#FFEFAE',
    image: '/covers/navy.webp',
  },
  {
    id: 'pink',
    name: 'Pink',
    background: '#F27291',
    giant: '#FBE6A0',
    ink: '#4E1D4C',
    image: '/covers/pink.webp',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    background: '#FFD23F',
    giant: '#2448C9',
    ink: '#1D2F7A',
    image: '/covers/yellow.webp',
  },
  {
    id: 'violet',
    name: 'Violet',
    background: '#6B47E0',
    giant: '#FFF07A',
    ink: '#FFFDF2',
    image: '/covers/violet.webp',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    background: '#0F8F55',
    giant: '#FFD3DF',
    ink: '#FFF6F8',
    image: '/covers/emerald.webp',
  },
] as const;

export type CoverColour = (typeof coverColours)[number]['id'];
export type CoverOption = (typeof coverColours)[number];

export const defaultColour: CoverColour = 'coral';

export function getCoverById(id: CoverColour): CoverOption {
  return coverColours.find((colour) => colour.id === id) ?? coverColours[0];
}

export const siteTheme = {
  cream: '#F6F0E7',
  navy: '#051230',
  coral: '#F48067',
} as const;
