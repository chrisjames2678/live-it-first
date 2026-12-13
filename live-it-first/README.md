# Live It First

Marketing site for the Live It First journal, published by Tawny Press.

The homepage follows Chris's one-page mockup: cream ground, Anton headlines, a colour stage, format picker, inside-page gallery and FAQ. Canonical URL: `https://liveitfirstjournal.com`.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run check:words
```

## Before pointing the domain

Paperback is £16.99 and hardback is £24.99. Each of the 12 cover and format combinations links to its own Stripe Checkout Payment Link. UK Standard Delivery is £3.95 (7–11 business days, including printing) and International Standard Delivery is £6.95 (10–15 business days). An Etsy listing remains as a secondary link. The contact address `hello@liveitfirstjournal.com` is not confirmed. Privacy, terms and cookies are drafts.

## Copy

Homepage wording is in `src/lib/journal.ts`. Prices, Stripe Payment Links, delivery and the contact address are in `src/lib/config.ts`. Buyers return to `/thank-you` after payment.
