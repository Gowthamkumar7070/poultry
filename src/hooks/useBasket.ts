import { weightStep, type Order } from '@/shop/model';
import { createContext, useContext } from 'react';
import { products } from '@/data/products';
import { cuts } from '@/data/cuts';
import { loadJson } from '@/utils/storage';

export const basketStorage = 'vijetha.enquiry.v1';

export const items = products.flatMap(({ id, name, image }) => {
  const unit = id === 'eggs' ? 'tray' : id === 'live-chicken' || id === 'whole-chicken' ? 'bird' : 'kg';
  const base = { id, name, image, unit };
  return id !== 'boneless'
    ? [base]
    : [
        { ...base, image: '/images/cuts.webp' },
        ...[...cuts, { id: 'biryani' }].map((cut) => ({
          ...base,
          id: cut.id,
          name: `Boneless chicken · ${cut.id}`,
        })),
      ];
});

export type Quantities = Record<string, number>;

export function savedQuantities(): Quantities {
  let saved: Quantities;
  try {
    saved = loadJson<Quantities>(basketStorage, {});
  } catch {
    return {};
  }
  const result: Quantities = {};
  for (const { id, unit } of items) {
    const value = saved?.[id];
    if (
      Number.isFinite(value) &&
      value > 0 &&
      value <= 1000 &&
      Number.isInteger(value * (unit === 'kg' ? 1 / weightStep : 1))
    ) {
      result[id] = value;
    }
  }
  return result;
}

interface Basket {
  quantities: Quantities;
  add: (id: string, amount?: number, origin?: HTMLElement) => void;
  repeat: (order: Order) => void;
  wholesale: boolean;
  setWholesale: (value: boolean) => void;
  open: () => void;
}

export const BasketContext = createContext<Basket | null>(null);

export function useBasket() {
  const value = useContext(BasketContext);
  if (!value) throw new Error('BasketProvider is missing');
  return value;
}
