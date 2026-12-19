import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
});
after(() => server.close());
const { endpoint, initialState } = await server.ssrLoadModule('/server/shop.ts');
const { total, istDay, pickupSlots } = await server.ssrLoadModule('/src/shop/model.ts');
const first = 'a'.repeat(64),
  second = 'b'.repeat(64);
function shop() {
  let state = structuredClone(initialState);
  const store = {
    owner: 'private-fixture',
    local: true,
    read: async () => structuredClone(state),
    save: async (next, version) => {
      if (state.version !== version) return false;
      state = structuredClone(next);
      return true;
    },
  };
  const read = (token = first) => endpoint(store, token, { action: 'read' });
  const publish = (revision = '') =>
    endpoint(store, store.owner, {
      owner: true,
      action: 'settings',
      retail: { boneless: 300, eggs: 160 },
      wholesale: { boneless: 280 },
      reward: 'Example',
      target: 2,
      capacity: 1,
      revision,
    });
  const order = (snapshot, token = first, options = {}) =>
    endpoint(store, token, {
      action: 'order',
      name: 'Test',
      note: '',
      slot: snapshot.slots[0],
      estimate: 450,
      revision: snapshot.prices.updated,
      quantities: { cubes: 1.5 },
      ...options,
    });
  const stage = (id, stage) => endpoint(store, store.owner, { action: 'stage', owner: true, id, stage });
  return { store, read, publish, order, stage };
}
test('Rupee estimates remain unquoted if any rate is missing', () => {
  assert.equal(total({ cubes: 1.5, eggs: 2 }, { boneless: 300, eggs: 160 }), 770);
  assert.equal(total({ eggs: 1, 'whole-chicken': 1 }, { eggs: 140 }), null);
});
test('IST windows honour opening hours and preparation time', () => {
  const now = Date.parse('2026-12-18T00:10:00Z');
  assert.equal(istDay(now), '2026-12-18');
  const slots = pickupSlots([], 1, now);
  assert.equal(slots[0], '2026-12-18T01:00:00.000Z');
  assert.equal(slots.at(-1), '2026-12-20T15:30:00.000Z');
  assert.deepEqual(pickupSlots([], 0, now), []);
});
test('Owner credentials and per-device histories are enforced', async () => {
  const { store, publish, order, read } = shop();
  await assert.rejects(endpoint(store, first, { action: 'read', owner: true }), { status: 401 });
  await assert.rejects(endpoint(store, first, { action: 'settings' }), {
    status: 400,
  });
  const result = await order(await publish());
  assert.equal(result.orders.length, 1);
  assert.equal('customer' in result.orders[0], false);
  assert.deepEqual((await read(second)).orders, []);
  await assert.rejects(
    endpoint(store, second, {
      action: 'stage',
      id: result.orders[0].id,
      stage: 'Cancelled',
    }),
    { status: 409 },
  );
});
test('Price changes, invalid increments and stale estimates cannot slip through', async () => {
  const { order, publish } = shop();
  const s = await publish();
  await assert.rejects(order(s, first, { quantities: { eggs: 0.5 } }), {
    status: 400,
  });
  await assert.rejects(order(s, first, { quantities: { invented: 1 } }), {
    status: 400,
  });
  await assert.rejects(order(s, first, { estimate: 100 }), { status: 409 });
  await assert.rejects(order(s, first, { revision: 'stale' }), { status: 409 });
  const quote = await order(s, first, { wholesale: true, estimate: 420 });
  assert.equal(quote.orders[0].estimate, 420);
});
test('Only one of two concurrent requests can reserve the final slot', async () => {
  const { publish, order, read } = shop();
  const s = await publish();
  const results = await Promise.allSettled([order(s), order(s, second)]);
  assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
  assert.equal(results.find((r) => r.status === 'rejected').reason.status, 409);
  assert(!(await read()).slots.includes(s.slots[0]));
});
test('Collection earns stamps once and cancelling a claim restores the balance', async () => {
  const { store, publish, order, stage, read } = shop();
  let snapshot = await publish();
  for (let i = 0; i < 2; i++) {
    const {
      orders: [ticket],
    } = await order(snapshot);
    await assert.rejects(stage(ticket.id, 'Collected'), { status: 409 });
    for (const next of ['Confirmed', 'Preparing', 'Ready', 'Collected']) await stage(ticket.id, next);
    await assert.rejects(stage(ticket.id, 'Collected'), { status: 409 });
    snapshot = await read();
  }
  assert.equal(snapshot.stamps, 2);
  const redeemed = await order(snapshot, first, { redeem: true });
  assert.equal(redeemed.stamps, 0);
  const restored = await endpoint(store, first, {
    action: 'stage',
    id: redeemed.orders[0].id,
    stage: 'Cancelled',
  });
  assert.equal(restored.stamps, 2);
  assert(restored.slots.includes(redeemed.orders[0].slot));
});
test('Quarter kilo cuts and shop scale weights retain booking prices', async () => {
  const { store, read, order, publish, stage } = shop();
  const s = await publish();
  await assert.rejects(order(s, first, { quantities: { cubes: 0.255 } }), {
    status: 400,
  });
  const placed = await order(s, first, {
    quantities: { cubes: 0.25, eggs: 1 },
    estimate: 235,
  });
  const id = placed.orders[0].id;
  const weigh = (grams, owner = true) =>
    endpoint(store, owner ? store.owner : first, {
      action: 'weigh',
      id,
      owner,
      grams,
    });
  await assert.rejects(weigh({ cubes: 245 }), { status: 409 });
  await stage(id, 'Confirmed');
  await assert.rejects(weigh({ cubes: 245 }, false), { status: 400 });
  for (const grams of [{}, { cubes: 1.2 }, { eggs: 200 }, { cubes: 0 }, { cubes: 250, eggs: 10 }]) {
    await assert.rejects(weigh(grams), { status: 400 });
  }
  await endpoint(store, store.owner, {
    action: 'settings',
    owner: true,
    revision: s.prices.updated,
    retail: { boneless: 500 },
    wholesale: {},
    capacity: 2,
    reward: '',
    target: 3,
  });
  await weigh({ cubes: 247 });
  const [ticket] = (await read()).orders;
  const { weighedTotal } = await server.ssrLoadModule('/src/shop/model.ts');
  assert.equal(ticket.grams.cubes, 247);
  assert.equal(ticket.quantities.cubes, 0.25);
  assert.equal(weighedTotal(ticket, ticket.grams), 234.1);
  for (const next of ['Preparing', 'Ready', 'Collected']) await stage(id, next);
  await assert.rejects(weigh({ cubes: 212 }), { status: 409 });
});
