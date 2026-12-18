import { ReactNode } from 'react';
import { useLiveRates } from '@/hooks/useLiveRates';
import { RateContext } from '@/hooks/useRates';

export function RateProvider({ children }: { children: ReactNode }) {
  const value = useLiveRates();
  return <RateContext.Provider value={value}>{children}</RateContext.Provider>;
}
