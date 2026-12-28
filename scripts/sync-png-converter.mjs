#!/usr/bin/env node
// svg-to-png and webp-to-png are one converter on two pages. Each page has its own
// text, samples and settings, and both carry the same styles and script inline, so a
// page still opens straight from disk. svg-to-png holds the original: this copies the
// blocks between its CONVERTER-*-START/END comments into webp-to-png.
//
// Run: node scripts/sync-png-converter.mjs   (or npm run build)
// check-static fails when the two differ.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = readFileSync(join(ROOT, 'svg-to-png/index.html'), 'utf8');
const file = join(ROOT, 'webp-to-png/index.html');
let to = readFileSync(file, 'utf8');

for (const part of ['CSS', 'JS']) {
  const block = new RegExp(`/\\* CONVERTER-${part}-START[\\s\\S]*?/\\* CONVERTER-${part}-END \\*/`);
  const original = from.match(block);
  if (!original || !block.test(to)) throw new Error(`CONVERTER-${part} markers are missing in svg-to-png or webp-to-png`);
  to = to.replace(block, () => original[0]);
}
writeFileSync(file, to);
console.log('[sync-png-converter] webp-to-png carries the converter of svg-to-png');
