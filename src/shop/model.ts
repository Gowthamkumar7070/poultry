// The server and storefront use the same product IDs, units and pickup windows.
export const productIds = [
  'live-chicken',
  'whole-chicken',
  'skinless-chicken',
  'chicken-breast',
  'curry-cut',
  'boneless',
  'eggs',
] as const;
export const stages = ['Requested', 'Confirmed', 'Preparing', 'Ready', 'Collected', 'Cancelled'] as const;
export type Stage = (typeof stages)[number];
export type Amounts = Record<string, number>;
export type PriceList = {
  retail: Amounts;
  wholesale: Amounts;
  updated: string;
};
export type Settings = {
  prices: PriceList;
  capacity: number;
  reward: string;
  target: number;
};
export type Order = {
  id: string;
  stage: Stage;
  slot: string;
  quantities: Amounts;
  ratesAtOrder?: Amounts;
  grams?: Amounts;
  note: string;
  name: string;
  wholesale: boolean;
  created: string;
  estimate: number | null;
  redeem: boolean;
  reward: string;
};
export type Snapshot = Settings & {
  local: boolean;
  orders: Order[];
  slots: string[];
  stamps: number;
  version: number;
};
export const emptySettings: Settings = {
  prices: { retail: {}, wholesale: {}, updated: '' },
  capacity: 4,
  reward: '',
  target: 5,
};
export const cutIds = ['strips', 'cubes', 'chunks', 'biryani'];
export const baseId = (id: string) => (cutIds.includes(id) ? 'boneless' : id);
export const unitOf = (id: string) =>
  id === 'eggs' ? 'tray' : ['live-chicken', 'whole-chicken'].includes(id) ? 'bird' : 'kg';
export const weightStep = 0.25;
export function weighedTotal(order: Order, grams: Amounts) {
  if (!order.ratesAtOrder) return null;
  const quantities = { ...order.quantities };
  for (const id of Object.keys(quantities)) {
    if (unitOf(id) === 'kg') quantities[id] = grams[id] / 1000;
  }
  return total(quantities, order.ratesAtOrder);
}
export function total(quantities: Amounts, rates: Amounts) {
  let sum = 0;
  for (const [id, amount] of Object.entries(quantities)) {
    const price = rates[baseId(id)];
    if (!price) return null;
    sum += Math.round(price * 100) * Math.round(amount * 1000);
  }
  return Math.round(sum / 1000) / 100;
}
export const rupees = (price: number) => '₹' + price.toLocaleString('en-IN', { maximumFractionDigits: 2 });
export const istDay = (date = Date.now()) => new Date(date + 19800000).toISOString().slice(0, 10);
export const currentPrices = (prices: PriceList) => prices.updated.slice(0, 10) === istDay();
export function pickupSlots(orders: Order[], capacity: number, now = Date.now()) {
  const used = new Map<string, number>();
  for (const { slot, stage } of orders) if (stage !== 'Cancelled') used.set(slot, (used.get(slot) || 0) + 1);
  const slots: string[] = [];
  // Half-hour windows from 6 AM to 9:30 PM in India, with 30 minutes' notice.
  for (let day = 0; day < 3; day++) {
    const start = Date.parse(istDay(now + day * 86400000) + 'T06:00:00+05:30');
    for (let index = 0; index < 31; index++) {
      const time = start + index * 1800000;
      const slot = new Date(time).toISOString();
      if (time >= now + 1800000 && (used.get(slot) || 0) < capacity) slots.push(slot);
    }
  }
  return slots;
}
export function slotLabel(slot: string, telugu = false) {
  return new Date(slot).toLocaleString(telugu ? 'te-IN' : 'en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
