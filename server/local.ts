import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync, readFileSync, renameSync, mkdirSync, lstatSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Connect, Plugin } from 'vite';
import { endpoint, ShopError, initialState, type Store, type State } from './shop';

// The development store stays outside Vite's static file tree.
function localStore(): Store {
  const directory = join(tmpdir(), 'vijetha-shop-' + process.getuid?.());
  if (!existsSync(directory)) mkdirSync(directory, { mode: 0o700 });
  const stat = lstatSync(directory);
  if (!stat.isDirectory() || stat.mode & 0o077 || (process.getuid && stat.uid !== process.getuid()))
    throw new Error('Private shop directory required');
  const path = join(directory, 'orders.json');
  const key = join(directory, 'owner.key');
  if (!existsSync(key))
    writeFileSync(key, randomBytes(24).toString('hex') + '\n', { mode: 0o600, flag: 'wx' });
  const read = (): State =>
    existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : structuredClone(initialState);
  return {
    local: true,
    owner: readFileSync(key, 'utf8').trim(),
    read: async () => read(),
    async save(state, expected) {
      if (read().version !== expected) return false;
      writeFileSync(path + '.tmp', JSON.stringify(state), { mode: 0o600 });
      renameSync(path + '.tmp', path);
      return true;
    },
  };
}
function install({ middlewares }: { middlewares: Connect.Server }) {
  const store = localStore();
  middlewares.use('/api/shop', async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    try {
      if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
        throw new ShopError('POST JSON only', 405);
      if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host)
        throw new ShopError('Invalid origin', 403);
      req.setEncoding('utf8');
      let data = '';
      for await (const chunk of req) {
        data += chunk;
        if (data.length > 8192) throw new ShopError('Request too large', 413);
      }
      const result = await endpoint(store, req.headers.authorization?.slice(7) || '', JSON.parse(data));
      res.end(JSON.stringify(result));
    } catch (e) {
      res.statusCode = e instanceof ShopError ? e.status : 400;
      res.end(JSON.stringify({ error: e instanceof ShopError ? e.message : 'Invalid request' }));
    }
  });
}
export const localShop: Plugin = {
  name: 'local-shop',
  configureServer: install,
  configurePreviewServer: install,
};
