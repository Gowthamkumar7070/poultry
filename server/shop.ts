import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import {
  emptySettings,
  stages,
  baseId,
  currentPrices,
  pickupSlots,
  productIds,
  total,
  unitOf,
  weightStep,
} from '../src/shop/model';
import type { Amounts, Settings, Order, Snapshot } from '../src/shop/model';

type Ticket = Order & { customer: string; cost: number };
export type State = Settings & { version: number; orders: Ticket[] };
export const initialState: State = { ...emptySettings, version: 0, orders: [] };
export interface Store {
  local: boolean;
  owner: string;
  read(): Promise<State>;
  save(state: State, expected: number): Promise<boolean>;
}
export class ShopError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}
const hash = (value: string) => createHash('sha256').update(value).digest();
function validateAmounts(data: unknown, prices = false) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new ShopError('Invalid items');
  const result: Amounts = {};
  for (const [id, n] of Object.entries(data)) {
    const valid = productIds.some((key) => key === (prices ? id : baseId(id)));
    const scale = prices ? 100 : unitOf(id) === 'kg' ? 1 / weightStep : 1;
    if (
      !valid ||
      typeof n !== 'number' ||
      !(n >= 1 / scale && n <= (prices ? 100000 : 1000)) ||
      Math.abs(n * scale - Math.round(n * scale)) > 1e-6
    )
      throw new ShopError('Invalid amount');
    result[id] = n;
  }
  return result;
}
function clean(value: unknown, max: number) {
  if (typeof value !== 'string' || value.length > max) throw new ShopError('Invalid details');
  return value.trim();
}
export async function endpoint(
  store: Store,
  token: string,
  body: Record<string, unknown>,
): Promise<Snapshot> {
  if (!body || typeof body !== 'object') throw new ShopError('Invalid request');
  const owner = body.owner === true;
  if (owner && (!store.owner || !timingSafeEqual(hash(token), hash(store.owner))))
    throw new ShopError('Check the owner key', 401);
  if (!owner && !/^[a-f0-9]{64}$/.test(token)) throw new ShopError('Invalid device key', 401);
  const customer = hash(token).toString('hex');
  const { action } = body;
  const state = await store.read();
  const { orders } = state;
  const myOrders = () => orders.filter((order) => order.customer === customer);
  const balance = () =>
    myOrders().reduce(
      (acc, o) =>
        acc + (o.stage === 'Collected' ? 1 : 0) - (o.redeem && o.stage !== 'Cancelled' ? o.cost : 0),
      0,
    );
  if (action === 'settings' && owner) {
    if (body.revision !== state.prices.updated) throw new ShopError('Prices changed. Reload the page.', 409);
    const { capacity, target } = body;
    if (
      typeof capacity !== 'number' ||
      !Number.isInteger(capacity) ||
      capacity < 0 ||
      capacity > 100 ||
      typeof target !== 'number' ||
      !Number.isInteger(target) ||
      target < 2 ||
      target > 100
    )
      throw new ShopError('Invalid settings');
    state.capacity = capacity;
    state.target = target;
    state.reward = clean(body.reward, 80);
    state.prices = {
      retail: validateAmounts(body.retail, true),
      wholesale: validateAmounts(body.wholesale, true),
      updated: new Date(Date.now() + 19800000).toISOString().slice(0, -1) + '+05:30',
    };
  } else if (action === 'order' && !owner) {
    const slot = clean(body.slot, 30);
    const name = clean(body.name, 60);
    const note = clean(body.note, 300);
    const quantities = validateAmounts(body.quantities);
    const wholesale = body.wholesale === true;
    if (!name || !Object.keys(quantities).length) throw new ShopError('Check your order');
    if (!pickupSlots(orders, state.capacity).includes(slot)) throw new ShopError('Slot unavailable', 409);
    const pending = myOrders().filter((o) => !['Collected', 'Cancelled'].includes(o.stage));
    if (pending.length >= 3 || pending.some((o) => o.slot === slot))
      throw new ShopError('Check your existing bookings', 409);
    const redeem = body.redeem === true;
    if (redeem && (!state.reward || balance() < state.target)) throw new ShopError('Reward unavailable', 409);
    const rates = state.prices[wholesale ? 'wholesale' : 'retail'];
    const estimate = currentPrices(state.prices) ? total(quantities, rates) : null;
    if (estimate !== body.estimate || body.revision !== state.prices.updated)
      throw new ShopError('Prices changed. Review your basket.', 409);
    orders.unshift({
      id: randomUUID(),
      customer,
      name,
      slot,
      note,
      quantities,
      ratesAtOrder:
        estimate === null
          ? undefined
          : Object.fromEntries(
              Object.keys(quantities)
                .map(baseId)
                .map((id) => [id, rates[id]]),
            ),
      wholesale,
      estimate,
      created: new Date().toISOString(),
      stage: 'Requested',
      redeem,
      cost: redeem ? state.target : 0,
      reward: redeem ? state.reward : '',
    });
  } else if (action === 'weigh' && owner) {
    const order = orders.find((o) => o.id === body.id);
    if (!order || !['Confirmed', 'Preparing', 'Ready'].includes(order.stage))
      throw new ShopError('Refresh the order', 409);
    const grams = body.grams;
    const ids = Object.keys(order.quantities).filter((id) => unitOf(id) === 'kg');
    if (
      !ids.length ||
      !grams ||
      typeof grams !== 'object' ||
      Array.isArray(grams) ||
      Object.keys(grams).length !== ids.length
    )
      throw new ShopError('Invalid amount');
    const measured: Amounts = {};
    for (const id of ids) {
      const g = (grams as Record<string, unknown>)[id];
      if (typeof g !== 'number' || !Number.isInteger(g) || g < 1 || g > 1000000)
        throw new ShopError('Invalid amount');
      measured[id] = g;
    }
    order.grams = measured;
  } else if (action === 'stage') {
    const order = orders.find((o) => o.id === body.id && (owner || o.customer === customer));
    if (!order || ['Collected', 'Cancelled'].includes(order.stage))
      throw new ShopError('Order already closed', 409);
    const next = stages[stages.indexOf(order.stage) + 1];
    if (owner && body.stage === next) order.stage = next;
    else if (body.stage === 'Cancelled' && (owner || order.stage === 'Requested')) order.stage = 'Cancelled';
    else throw new ShopError('Refresh the order', 409);
  } else if (action !== 'read') throw new ShopError('Invalid request');
  if (action !== 'read') {
    const previous = state.version++;
    if (!(await store.save(state, previous))) throw new ShopError('Shop updated. Please retry.', 409);
  }
  return {
    local: store.local,
    capacity: state.capacity,
    prices: state.prices,
    version: state.version,
    reward: state.reward,
    target: state.target,
    stamps: owner ? 0 : balance(),
    slots: pickupSlots(orders, state.capacity),
    orders: (owner ? orders : myOrders()).map(({ customer, ...order }) => {
      void customer;
      return order;
    }),
  };
}
