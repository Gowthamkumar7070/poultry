# Premium Poultry Business Website

A modern, premium, production-ready poultry business website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, React Icons, Supabase-ready services and Recharts analytics.

## Features

- Premium fullscreen hero using your uploaded poultry images and logo
- Custom animated poultry loader with walking hen, footprints, feathers and loading percentage
- Sticky transparent navbar that becomes solid on scroll
- Live rate cards for Farm Rate, Live Bird Rate, Dressed Chicken, Skinless Chicken and Eggs Rate
- Animated counters, glow cards, scroll reveals, page transitions and parallax hero
- Dashboard with today/yesterday rates, weekly trend, monthly trend, highest, lowest and average price
- Product cards for live chicken, whole chicken, skinless chicken, breast, curry cut, boneless and eggs
- Poultry farm section with gallery, process timeline, hygiene standards and freshness guarantee
- Masonry gallery with lightbox, lazy loading, hover zoom and fullscreen preview
- Animated testimonials carousel
- Contact page with phone, WhatsApp, map, business hours, floating WhatsApp button and form
- Secure demo admin panel for rates, product uploads, image uploads, history and analytics
- Vercel API routes for future rate automation
- Supabase schema and sample data
- SEO with meta tags, Open Graph, Twitter cards, structured data, robots.txt and sitemap.xml

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- React Icons
- Supabase-ready data layer
- Recharts analytics
- Vercel deploy support

## Installation

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Admin Login

Default demo credentials:

```txt
admin@poultry.local
poultry2026
```

Change these in `.env`:

```txt
VITE_ADMIN_EMAIL=your-email@example.com
VITE_ADMIN_PASSWORD=strong-password
```

For real production authentication, replace the local demo auth with Supabase Auth or Firebase Auth.

## Environment Variables

See `.env.example`.

Important variables:

```txt
VITE_SITE_URL=https://your-domain.com
VITE_BUSINESS_NAME=Vijetha Chicken Center
VITE_BUSINESS_PHONE=+91 80967 39826
VITE_BUSINESS_WHATSAPP=918096739826
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RATES_UPDATE_SECRET=replace-with-a-strong-secret
```

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Run `supabase/sample-data.sql`.
5. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.
6. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Vercel environment variables for API writes.

## API Contracts

### GET `/api/rates/today`

Returns today’s rates:

```json
{
  "id": "seed-today",
  "date": "2026-06-28",
  "updatedAt": "2026-06-28T05:30:00.000Z",
  "source": "seed",
  "rates": {
    "farmRate": 133,
    "liveBirdRate": 153,
    "dressedChicken": 276,
    "skinlessChicken": 286,
    "eggsRate": 165
  }
}
```

### POST `/api/rates/update`

Protected with `x-rate-update-secret`.

```bash
curl -X POST https://your-domain.com/api/rates/update \
  -H "content-type: application/json" \
  -H "x-rate-update-secret: YOUR_SECRET" \
  -d '{"date":"2026-06-28","source":"manual","rates":{"farmRate":133,"liveBirdRate":153,"dressedChicken":276,"skinlessChicken":286,"eggsRate":165}}'
```

## Future WhatsApp Automation

Do not put WhatsApp automation in the frontend.

Use the architecture in `docs/whatsapp-automation.md`:

1. Backend worker receives or reads the WhatsApp group rate message.
2. Parser extracts Telugu rate values.
3. Worker posts to `/api/rates/update` with a secret.
4. Supabase stores rates.
5. Website updates automatically.

## Development Guide

```bash
npm run dev      # local development
npm run build    # type-check and production build
npm run preview  # preview production build
```

Folder structure:

```txt
src/
  animations/   motion variants
  api/          frontend API clients
  components/   reusable UI, sections, charts, admin
  contexts/     auth and live rate providers
  data/         sample business/products/gallery/rates
  hooks/        reusable React hooks
  layouts/      site layout
  pages/        route pages
  routes/       router and protected routes
  services/     Supabase/local data services
  store/        reserved for Zustand/Redux expansion
  types/        TypeScript contracts
  utils/        formatting, parser, SEO, storage
api/            Vercel serverless API routes
supabase/       database schema and seed data
docs/           integration guides
```

## Deployment on Vercel

1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add environment variables from `.env.example`.
7. Deploy.

## Performance Notes

- Code splitting configured in `vite.config.ts`
- Images are served from `public/images` with Vercel cache headers
- Lazy loading is enabled for gallery/product/farm images
- Framer Motion animations use transform/opacity for smooth 60 FPS
- Recharts is split into its own chunk
- Supabase is split into its own chunk
- `robots.txt`, `sitemap.xml`, Open Graph, Twitter cards and JSON-LD are included

## Production Hardening Checklist

- Replace demo admin login with Supabase Auth/Firebase Auth
- Use real business address and Google Maps embed URL
- Replace placeholder social links
- Connect contact form to backend/email/CRM
- Configure Supabase Storage bucket `poultry-images`
- Configure RLS policies for authenticated admin writes
- Run Lighthouse and optimize image dimensions for your final domain
