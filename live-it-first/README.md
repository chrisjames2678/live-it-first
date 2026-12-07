# Live It First

Marketing website for *Live It First: A 30-Day Manifestation Journal* by Tawny Press.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy

This project is configured for zero-config deployment to Vercel:

```bash
vercel
```

Or connect the repository to Vercel for automatic deployments.

## Theme System

Design tokens live in a single theme file for easy customisation. The site ships with three cover directions; change `ACTIVE_THEME` in `src/lib/theme.ts` to switch.

### Current Theme: B 'Ground Line' (Default)

| Token | Value | Use |
|-------|-------|-----|
| Primary | `#D99E3E` (Ochre) | Hero background, buttons, accents |
| Secondary | `#1F4536` (Forest) | Text, button fills |
| Background | `#F3EBDD` (Cream) | Page background |
| Fonts | Fraunces + DM Sans | Headings + body |

### Alternative: A 'Thirty Scenes'

| Token | Value | Use |
|-------|-------|-----|
| Primary | `#F2ECE1` (Cream) | Hero background |
| Secondary | `#7A2430` (Oxblood) | Accent, Day 1 dot |
| Background | `#F2ECE1` (Cream) | Page background |
| Text | `#1E1B18` (Ink) | Body text |
| Fonts | Instrument Serif + Inter Tight | Headings + body |

### Alternative: C 'First, in Italics'

| Token | Value | Use |
|-------|-------|-----|
| Primary | `#C4452D` (Terracotta) | Hero background |
| Secondary | `#F5EDE1` (Cream) | Text on terracotta |
| Background | `#F5EDE1` (Cream) | Page background |
| Accent | `#F2C6B4` (Blush) | Soft accent |
| Fonts | Bricolage Grotesque + Instrument Serif Italic + Inter Tight | Headings + body |

### Switching Themes

1. Open `src/lib/theme.ts`
2. Change `ACTIVE_THEME` to `'A'`, `'B'`, or `'C'`
3. Update CSS variables in `src/app/globals.css` to match
4. Update Google Fonts import in `src/app/layout.tsx`

## Project Structure

```
src/
├── app/
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout with metadata
│   ├── globals.css        # Theme CSS variables
│   ├── not-found.tsx      # 404 page
│   └── legal/             # Privacy, terms, cookies pages
├── components/
│   ├── Navigation.tsx     # Fixed header with scroll behaviour
│   ├── Footer.tsx         # Site footer
│   └── sections/          # Home page sections
└── lib/
    ├── theme.ts           # Theme configuration
    ├── config.ts          # Site settings (URLs, prices, etc.)
    └── copy.ts            # All user-facing text
```

## Configuration

### Buy Link

The buy button URL is configured in `src/lib/config.ts`:

```ts
buyUrl: 'https://www.etsy.com/uk/listing/...'
```

Change this to a Stripe Checkout URL when ready.

### Product Details

Prices, formats, and specs are in `src/lib/config.ts`:

```ts
product: {
  formats: {
    paperback: { price: 15.00, priceDisplay: '£15' },
    hardback: { price: 22.99, priceDisplay: '£22.99' },
  },
  specs: { ... }
}
```

### Copy

All user-facing text is in `src/lib/copy.ts`. This makes it easy to:
- Review for ASA compliance
- Run banned-words checks
- Update messaging without touching components

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run check:words` | Check for banned words |

## Banned Words

The creative brief prohibits certain words and phrases. Run the check script to find violations:

```bash
npm run check:words
```

**Banned words include:**
- the universe, energy, vibration, attract
- guaranteed, secret, lucky girl, abundance codes
- crystals, moon work, ritual, sacred, goddess

See `scripts/check-banned-words.ts` for the full list.

## TODOs

The following items need to be resolved before launch:

- [ ] **Domain**: Update `siteConfig.url` when domain is confirmed
- [ ] **Email**: Update `siteConfig.email` with contact address
- [ ] **Copyright**: Update `siteConfig.copyrightName` with legal name
- [ ] **ISBN**: Add ISBNs when available
- [ ] **Legal pages**: Complete privacy, terms, cookies with legal review
- [ ] **Newsletter**: Implement signup (currently UI only)
- [ ] **Cover images**: Add B_front.png, A_front.png, C_front.png to public/covers/

## Cover Images

Place the three cover front images in `public/covers/`:
- `B_front.png` - Ground Line (ochre/forest)
- `A_front.png` - Thirty Scenes (cream/oxblood)
- `C_front.png` - First, in Italics (terracotta/cream)

The theme system references these by path.

## Accessibility

- WCAG AA colour contrast
- Keyboard navigation throughout
- Skip link to main content
- ARIA labels on interactive elements
- Respects `prefers-reduced-motion`
- One H1 per page

## SEO

- Unique title and description per page
- Open Graph and Twitter Card meta tags
- Book JSON-LD schema on home page
- Semantic HTML structure
