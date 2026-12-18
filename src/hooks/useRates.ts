import { createContext, useContext } from 'react';
import type { useLiveRates } from '@/hooks/useLiveRates';

export const RateContext = createContext<ReturnType<typeof useLiveRates> | null>(null);

export function useRates() {
  const ctx = useContext(RateContext);
  if (!ctx) throw new Error('useRates must be used inside RateProvider');
  return ctx;
}
