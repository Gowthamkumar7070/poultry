import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const requiredNumber = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0;

export default async function handler(request: VercelRequest, response: VercelResponse) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });

  const secret = process.env.RATES_UPDATE_SECRET;
  if (!secret || request.headers['x-rate-update-secret'] !== secret) {
    return response.status(401).json({ error: 'Invalid update secret' });
  }

  const payload = request.body;
  const rates = payload?.rates;
  if (!rates || !requiredNumber(rates.farmRate) || !requiredNumber(rates.liveBirdRate) || !requiredNumber(rates.dressedChicken) || !requiredNumber(rates.skinlessChicken) || !requiredNumber(rates.eggsRate)) {
    return response.status(400).json({ error: 'Invalid rate payload' });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return response.status(200).json({ ok: true, data: payload, mode: 'mock-no-supabase-configured' });
  }

  const supabase = createClient(url, key);
  const row = {
    id: payload.id || `api-${new Date().toISOString()}`,
    date: payload.date || new Date().toISOString().slice(0, 10),
    updated_at: new Date().toISOString(),
    source: payload.source || 'manual',
    farm_rate: rates.farmRate,
    live_bird_rate: rates.liveBirdRate,
    dressed_chicken: rates.dressedChicken,
    skinless_chicken: rates.skinlessChicken,
    eggs_rate: rates.eggsRate,
  };

  const { data, error } = await supabase.from('rates').upsert(row, { onConflict: 'id' }).select().single();
  if (error) return response.status(500).json({ error: error.message });

  return response.status(200).json({ ok: true, data });
}
