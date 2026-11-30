// make.fun news-image-20261129 entry (Node 22, standard library only).
//
// The entry is a single pre-rendered front page: "THE WORLD IN ONE DAY —
// Sunday 29 November 2026", 42 dated, sourced stories with 13 code-drawn
// scenes, a world map, a UTC timeline and a date-check strip. This program
// copies that image to the grader's output directory. It reads nothing
// outside this repository, uses no network, and writes only entry.png.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The gate refuses pictures over 1 MiB or over 1024x1024 px, so check the
// bundled file up front and fail loudly instead of submitting a bad copy.
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate limit`);
}
const head = readFileSync(source).subarray(0, 24);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
if (!isPng) throw new Error('entry.png is not a PNG file');
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate limit`);
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Confirm the copy landed byte-identical: a truncated or partial write
// must fail here, loudly, rather than reach the gate as a corrupt image.
const written = readFileSync(target);
const original = readFileSync(source);
if (!written.equals(original)) {
  throw new Error(`copied entry.png differs from the bundled file (${written.length} vs ${original.length} bytes)`);
}
console.log(`copied entry.png (${bytes} bytes, ${width}x${height}) to ${target}`);
