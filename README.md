# Vijetha Poultry Center

[Open the storefront and owner guide](docs/shop.md) for local setup, bilingual ordering, pickup slots, rewards, installation and hosted configuration.

The active site uses React, Vite and TypeScript. Its 3D viewer loads Three.js on demand. The price and order service uses a private local store in development and Supabase when hosted.

## Local development

Run `npm ci` and `npm run dev`. To open `/owner`, run `npm run shop:key` in a second terminal and use the generated local key.

## Legacy rate service

The following optional integration is separate from the storefront order service.

## Environment Variables

Use server variables for service keys.

Important variables:

```txt
VITE_SITE_URL=https://your-domain.com
VITE_BUSINESS_NAME=Vijetha Poultry Center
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
5. The legacy rates endpoint reflects the changes. Publish storefront prices separately in the owner panel.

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
  shop/         prices, orders, Telugu translations and owner controls
  scene/        3D hen, product models and farm tour
server/         local shop storage, order rules and offline build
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
6. Configure the environment variables in [the shop guide](docs/shop.md).
7. Deploy.

## Performance Notes

- Code splitting configured in `vite.config.ts`
- Images are served from `public/images` with Vercel cache headers
- Lazy loading is enabled for gallery/product/farm images
- Animations respect the device motion preference
- Recharts is split into its own chunk
- Supabase is split into its own chunk
- `robots.txt`, `sitemap.xml`, Open Graph, Twitter cards and JSON-LD are included

## Production Hardening Checklist

- Keep the owner key in the server environment
- Use real business address and Google Maps embed URL
- Replace placeholder social links
- Connect contact form to backend/email/CRM
- Configure Supabase Storage bucket `poultry-images`
- Configure RLS policies for authenticated admin writes
- Run Lighthouse and optimize image dimensions for your final domain
