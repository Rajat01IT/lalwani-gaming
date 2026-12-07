# Lalwani Gaming Solution

A responsive, single-page website for Lalwani Gaming Solution in Bikaner, built with React, Vite and Tailwind CSS.

## Requirements

- Node.js 18 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Production build

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`. Deploy that directory to any static hosting provider (for example, Netlify, Vercel, or GitHub Pages).

## Business details and launch checklist

- Edit contact details, rating display, hours, services, verified social URLs and map destination in `src/config/business.js`.
- The opening time is intentionally not shown; confirm it with the owner before adding it.
- Instagram and Google Reviews links are omitted until the official account and correct listing URL are verified. Add them to the configuration when confirmed.
- Gallery and experience images are replaceable Unsplash demo imagery, not photographs of the store. Replace them with owner-approved photographs before representing the business visually.
- Confirm business details, review count, current experience availability and product availability with the owner before launch.
- Replace the example canonical sitemap URL in `public/sitemap.xml` with the final production domain.

No paid API, backend, or API key is required. The map uses an address-based Google Maps embed and directions link.
