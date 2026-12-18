import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

try {
  console.log(readFileSync(join(tmpdir(), 'vijetha-shop-' + process.getuid?.(), 'owner.key'), 'utf8').trim());
} catch {
  console.log('Start the local shop with npm run dev first.');
}
