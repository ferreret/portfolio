#!/usr/bin/env node
// Writes the narrower copies of the images in public/ that the site offers in a
// `srcset`, so a phone does not download a 1440px capture for a 300px card.
// Run it (`npm run images`) after adding or replacing a project capture and
// commit what it writes: the build does not run it, only checks nothing is missing.
import { readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const PUBLIC = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public');

// Every .webp of 1440×900 directly in public/ is a project capture (lib/images.ts).
const CAPTURE = { width: 1440, height: 900, widths: [720, 1080], quality: 80 };

// Images with a layout of their own.
const OTHERS = [
  { file: 'profile.webp', widths: [120], quality: 80 }, // the author's photo on articles, 40px
  { file: 'verify-without-an-llm.webp', widths: [480, 720, 900], quality: 70 }, // article cover, 448px at most
];

async function writeVariants(file, widths, quality) {
  for (const width of widths) {
    const out = file.replace(/\.webp$/, `-${width}.webp`);
    const { size } = await sharp(resolve(PUBLIC, file)).resize(width).webp({ quality, effort: 6 }).toFile(resolve(PUBLIC, out));
    console.log(`${out}  ${Math.round(size / 1024)} kB`);
  }
}

for (const file of (await readdir(PUBLIC)).filter(name => name.endsWith('.webp'))) {
  const { width, height } = await sharp(resolve(PUBLIC, file)).metadata();
  if (width === CAPTURE.width && height === CAPTURE.height) await writeVariants(file, CAPTURE.widths, CAPTURE.quality);
}
for (const { file, widths, quality } of OTHERS) await writeVariants(file, widths, quality);
