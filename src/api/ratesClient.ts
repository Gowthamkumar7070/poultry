import { DailyRates } from '@/types';

export async function fetchTodayRatesFromApi() {
  const response = await fetch('/api/rates/today');
  if (!response.ok) throw new Error('Unable to fetch today rates');
  return response.json() as Promise<DailyRates>;
}

export async function postRateUpdateToApi(payload: DailyRates, secret: string) {
  const response = await fetch('/api/rates/update', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-rate-update-secret': secret,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Unable to update rates');
  return response.json() as Promise<{ ok: boolean; data: DailyRates }>;
}
