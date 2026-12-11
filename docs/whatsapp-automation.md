# Future WhatsApp Rate Automation Guide

This project intentionally does **not** automate WhatsApp directly inside the frontend.

The production architecture should be:

1. A backend worker reads the approved WhatsApp group message.
2. The worker extracts values from text like:

```txt
బ్యాగ్ రేటు

ఫారం రేట్ Kg: 133
లైవ్ బర్డ్ Kg: 153
డ్రెస్సుడ్ చికెన్: 276
స్కిన్లెస్ చికెన్: 286
```

3. The worker converts it to the `DailyRates` contract:

```json
{
  "date": "2026-06-28",
  "source": "whatsapp-parser",
  "rates": {
    "farmRate": 133,
    "liveBirdRate": 153,
    "dressedChicken": 276,
    "skinlessChicken": 286,
    "eggsRate": 165
  }
}
```

4. The worker calls:

```http
POST /api/rates/update
x-rate-update-secret: <RATES_UPDATE_SECRET>
content-type: application/json
```

5. The Vercel API stores the row in Supabase.
6. The website reads `/api/rates/today` or Supabase realtime and updates the UI.

## Parser

The frontend admin panel includes a parser preview in `src/utils/rateParser.ts` so the future backend can share the same mapping rules. Move that parser into a Node worker or serverless function when you connect WhatsApp.

## Recommended safe backend options

- WhatsApp Business Cloud API webhook for compliant business messages.
- A private backend integration only after confirming WhatsApp terms and user consent.
- Never expose WhatsApp credentials in the frontend.
- Keep the update endpoint protected with `RATES_UPDATE_SECRET`.
