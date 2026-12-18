import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import { endpoint, ShopError } from '../server/shop';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = process.env.SHOP_ORIGIN;
  if (origin && req.headers.origin === origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Headers', 'Authorization,Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
    return res.status(405).end();
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, SHOP_OWNER_KEY: owner } = process.env;
  if (!url || !key || !owner || owner.length < 24) return res.status(503).json({ error: 'Shop offline' });
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const result = await endpoint(
      {
        owner,
        local: false,
        async read() {
          const { data, error } = await db.from('vijetha_shop').select('state').eq('id', 1).single();
          if (error) throw error;
          return data.state;
        },
        async save(state, expected) {
          const { data, error } = await db
            .from('vijetha_shop')
            .update({ state, version: state.version })
            .eq('id', 1)
            .eq('version', expected)
            .select('id');
          if (error) throw error;
          return data.length === 1;
        },
      },
      req.headers.authorization?.slice(7) || '',
      req.body,
    );
    return res.status(200).json(result);
  } catch (e) {
    return res
      .status(e instanceof ShopError ? e.status : 503)
      .json({ error: e instanceof ShopError ? e.message : 'Shop offline' });
  }
}
