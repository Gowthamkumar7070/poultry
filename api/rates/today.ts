import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const seedRates = {
  id: 'api-seed-today',
  date: new Date().toISOString().slice(0, 10),
  updatedAt: new Date().toISOString(),
  source: 'seed',
  rates: {
    farmRate: 133,
    liveBirdRate: 153,
    dressedChicken: 276,
    skinlessChicken: 286,
    eggsRate: 165,
  },
};

export default async function handler(_request: VercelRequest, response: VercelResponse) {
  response.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return response.status(200).json(seedRates);

  const supabase = createClient(url, key);
  const { data, error } = await supabase
    .from('rates')
    .select('*')
    .eq('date', new Date().toISOString().slice(0, 10))
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return response.status(200).json(seedRates);

  return response.status(200).json({
    id: data.id,
    date: data.date,
    updatedAt: data.updated_at,
    source: data.source || 'manual',
    rates: {
      farmRate: data.farm_rate,
      liveBirdRate: data.live_bird_rate,
      dressedChicken: data.dressed_chicken,
      skinlessChicken: data.skinless_chicken,
      eggsRate: data.eggs_rate,
    },
  });
}
