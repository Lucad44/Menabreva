#!/usr/bin/env node
/**
 * Copies the production build (dist/) into the release repository, ready to upload to
 * Hostinger's public_html. Stale files from earlier builds are removed; the release repo's
 * .git folder and README.md are kept.
 *
 *   npm run release                         # builds, then copies to ../../MenabrevaRelease
 *   RELEASE_DIR=/path/to/folder npm run release
 */
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const target = resolve(process.env.RELEASE_DIR ?? join(root, '..', '..', 'MenabrevaRelease'));
const KEEP = new Set(['.git', 'README.md']);

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ is missing: run "npm run build" first.');
  process.exit(1);
}
if (!existsSync(target)) {
  console.error(`Release folder not found: ${target}`);
  process.exit(1);
}

for (const entry of readdirSync(target)) {
  if (!KEEP.has(entry)) rmSync(join(target, entry), { recursive: true, force: true });
}
cpSync(dist, target, { recursive: true });
console.log(`Release copied to ${target}`);
