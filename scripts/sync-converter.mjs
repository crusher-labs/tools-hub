#!/usr/bin/env node
// svg-to-png, webp-to-png, webp-to-jpg and jfif-to-jpg are one converter on four pages.
// Each page has its own text, samples and settings, and all carry the same styles and script
// inline, so a page still opens straight from disk. svg-to-png holds the original: this
// copies the blocks between its CONVERTER-*-START/END comments into the others.
//
// Run: node scripts/sync-converter.mjs   (or npm run build)
// check-static fails when they differ.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = readFileSync(join(ROOT, 'svg-to-png/index.html'), 'utf8');
const COPIES = ['webp-to-png', 'webp-to-jpg', 'jfif-to-jpg'];

for (const slug of COPIES) {
  const file = join(ROOT, slug, 'index.html');
  let to = readFileSync(file, 'utf8');
  for (const part of ['CSS', 'JS']) {
    const block = new RegExp(`/\\* CONVERTER-${part}-START[\\s\\S]*?/\\* CONVERTER-${part}-END \\*/`);
    const original = from.match(block);
    if (!original || !block.test(to)) throw new Error(`CONVERTER-${part} markers are missing in svg-to-png or ${slug}`);
    to = to.replace(block, () => original[0]);
  }
  writeFileSync(file, to);
}
console.log(`[sync-converter] ${COPIES.join(', ')} carry the converter of svg-to-png`);
