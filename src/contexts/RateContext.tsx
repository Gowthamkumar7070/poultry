import { createContext, ReactNode, useContext } from 'react';
import { useLiveRates } from '@/hooks/useLiveRates';

const RateContext = createContext<ReturnType<typeof useLiveRates> | null>(null);

export function RateProvider({ children }: { children: ReactNode }) {
  const value = useLiveRates();
  return <RateContext.Provider value={value}>{children}</RateContext.Provider>;
}

export function useRates() {
  const ctx = useContext(RateContext);
  if (!ctx) throw new Error('useRates must be used inside RateProvider');
  return ctx;
}
