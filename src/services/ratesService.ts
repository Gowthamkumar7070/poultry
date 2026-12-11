import { supabase } from '@/services/supabaseClient';
import { todayRates, rateHistory } from '@/data/rates';
import { DailyRates, RateHistoryPoint } from '@/types';
import { loadJson, saveJson } from '@/utils/storage';

const RATES_KEY = 'premium-poultry-today-rates';
const HISTORY_KEY = 'premium-poultry-rate-history';

export async function getTodayRates(): Promise<DailyRates> {
  const cached = loadJson<DailyRates>(RATES_KEY, todayRates);

  if (!supabase) return cached;

  const { data, error } = await supabase
    .from('rates')
    .select('*')
    .eq('date', new Date().toISOString().slice(0, 10))
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return cached;

  return {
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
  };
}

export async function updateRates(next: DailyRates): Promise<DailyRates> {
  saveJson(RATES_KEY, next);
  const history = loadJson<RateHistoryPoint[]>(HISTORY_KEY, rateHistory);
  const compact = {
    date: new Date(next.date).toLocaleDateString('en-IN', { weekday: 'short' }),
    ...next.rates,
  };
  saveJson(HISTORY_KEY, [...history.slice(-29), compact]);

  if (supabase) {
    await supabase.from('rates').upsert(
      {
        id: next.id,
        date: next.date,
        updated_at: next.updatedAt,
        source: next.source,
        farm_rate: next.rates.farmRate,
        live_bird_rate: next.rates.liveBirdRate,
        dressed_chicken: next.rates.dressedChicken,
        skinless_chicken: next.rates.skinlessChicken,
        eggs_rate: next.rates.eggsRate,
      },
      { onConflict: 'id' },
    );
  }

  return next;
}

export async function getRateHistory(): Promise<RateHistoryPoint[]> {
  const cached = loadJson<RateHistoryPoint[]>(HISTORY_KEY, rateHistory);
  if (!supabase) return cached;

  const { data, error } = await supabase.from('rates').select('*').order('date', { ascending: true }).limit(60);
  if (error || !data?.length) return cached;

  return data.map((row) => ({
    date: new Date(row.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    farmRate: row.farm_rate,
    liveBirdRate: row.live_bird_rate,
    dressedChicken: row.dressed_chicken,
    skinlessChicken: row.skinless_chicken,
    eggsRate: row.eggs_rate,
  }));
}

export function subscribeToRates(onChange: (rates: DailyRates) => void) {
  const client = supabase;
  if (!client) return () => undefined;

  const channel = client
    .channel('rates-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'rates' }, async () => {
      onChange(await getTodayRates());
    })
    .subscribe();

  return () => {
    client.removeChannel(channel);
  };
}

export async function deleteHistoryEntry(date: string): Promise<RateHistoryPoint[]> {
  const next = loadJson<RateHistoryPoint[]>(HISTORY_KEY, rateHistory).filter((point) => point.date !== date);
  saveJson(HISTORY_KEY, next);
  return next;
}
