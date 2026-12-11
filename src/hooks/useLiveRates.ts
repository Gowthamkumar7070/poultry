import { useEffect, useState } from 'react';
import { getRateHistory, getTodayRates, subscribeToRates } from '@/services/ratesService';
import { DailyRates, RateHistoryPoint } from '@/types';
import { todayRates, rateHistory } from '@/data/rates';

export function useLiveRates() {
  const [rates, setRates] = useState<DailyRates>(todayRates);
  const [history, setHistory] = useState<RateHistoryPoint[]>(rateHistory);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([getTodayRates(), getRateHistory()])
      .then(([nextRates, nextHistory]) => {
        if (!mounted) return;
        setRates(nextRates);
        setHistory(nextHistory);
      })
      .finally(() => mounted && setLoading(false));

    const unsubscribe = subscribeToRates((next) => setRates(next));
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  return { rates, history, loading, setRates, setHistory };
}
