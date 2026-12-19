import { createContext, useContext } from 'react';
import type { Snapshot } from './model';

type Shop = {
  te: boolean;
  t: (english: string, telugu?: string) => string;
  toggleLanguage: () => void;
  dark: boolean;
  theme: string;
  setTheme: (value: string) => void;
  data: Snapshot | null;
  online: boolean;
  request: (payload: Record<string, unknown>) => Promise<Snapshot>;
  refresh: () => void;
};
export const ShopContext = createContext<Shop | null>(null);
export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error('Missing shop provider');
  return shop;
}
export async function query(token: string, body: Record<string, unknown>): Promise<Snapshot> {
  if (
    import.meta.env.VITE_HASH_ROUTER === 'true' &&
    !import.meta.env.VITE_SHOP_API_URL &&
    !['localhost', '127.0.0.1'].includes(location.hostname)
  )
    throw new Error('Shop offline');
  const url = import.meta.env.VITE_SHOP_API_URL || '/api/shop';
  const result = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });
  if (!result.headers.get('Content-Type')?.includes('application/json')) throw new Error('Shop offline');
  const data = await result.json();
  if (!result.ok || !data.prices) throw new Error(data.error || 'Shop offline');
  return data;
}
