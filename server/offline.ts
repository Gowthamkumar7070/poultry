import type { Plugin } from 'vite';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const offline: Plugin = {
  name: 'shop-offline',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter(
      (name) => name.endsWith('.css') || (name.endsWith('.js') && !name.includes('/stage-')),
    );
    const code = readFileSync('server/worker.js', 'utf8');
    const revision = createHash('sha256')
      .update(code + files.join())
      .digest('hex')
      .slice(0, 12);
    this.emitFile({
      type: 'asset',
      fileName: 'sw.js',
      source:
        'const revision=' + JSON.stringify(revision) + ', files=' + JSON.stringify(files) + ';\n' + code,
    });
  },
};
