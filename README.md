# Yetha Laundry

A modern, responsive laundry pickup & delivery web app — no login required.
Built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## What's inside

- **Landing page** — hero, why-choose-us, how-it-works, testimonials, FAQ, newsletter
- **Price List** — searchable, filterable catalog
- **Calculator** — live order totals with quantity steppers
- **Pickup & Delivery** — customer form + delivery speed options with tiered discount rules
- **Payment** — bank transfer details, receipt upload, ticket-style order summary
- **Confirmation** — order receipt with a laundry-ticket motif
- **Contact** — support details + message form
- **Admin Dashboard** (UI only) — stats, charts, order & customer tables, all backed by browser storage

All order and theme data is kept in the browser's local storage — there is no backend.
Replace the bank details in `src/pages/PaymentPage.tsx` with your real account information
before going live, and swap the WhatsApp/phone numbers in `Footer.tsx`, `ContactPage.tsx`,
and `ConfirmationPage.tsx`.

## Customizing the brand

Colors, radii, and shadows are defined as design tokens in `tailwind.config.js`
(`primary`, `accent`, `surface`, `card`, `ink`). Fonts are loaded in `index.html`
(Sora for display, Inter for body, IBM Plex Mono for prices and order numbers).
