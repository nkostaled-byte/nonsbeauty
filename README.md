# Nons Beauty

React + Vite site for Nons Beauty, a makeup artist in Amersfoort, eZamokuhle, Mpumalanga.

Live site: https://nonsbeauty.mygrafixmedia.com/ (Cloudflare Pages, auto-deployed from `main`).

## Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`.

## Structure

- `index.html` – Vite entry page.
- `src/main.jsx`, `src/App.jsx` – React entry and page composition.
- `src/components/` – `Header`, `Hero`, `Looks`, `Services`, `Booking`, `Footer`.
- `src/styles.css` – all site styles and design tokens.
- `src/data.js` – gallery captions, services, callout areas and prices.
- `src/icons.jsx` – inline SVG icons.
- `src/hooks.js` – scroll reveal hook.
- `assets/` – served from the site root by Vite (`publicDir`). Contains fonts, portraits and gallery images.
- `images/`, `flyer.jpeg` – original client source files.

## Editing content

- Prices and callout areas: `src/data.js` and the matching copy in `Services.jsx`, `Booking.jsx` and `Hero.jsx`.
- WhatsApp number: `WHATSAPP_URL` in `src/data.js` and the `tel:` link in `Header.jsx`, `Booking.jsx` and `Footer.jsx`.
- Hero artwork: `assets/hero-backdrop.webp` and `assets/hero-backdrop-900.webp`.
