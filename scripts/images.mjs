// Copia docs/img/* para public/img/ e gera variantes WebP + AVIF responsivas.
// Rode de novo (`npm run images`) sempre que trocar/adicionar fotos em docs/img/
// mantendo os mesmos nomes. Gera também src/data/images.json (dimensões + larguras)
// usado para montar srcset/width/height.
import sharp from 'sharp';
import { readdir, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';

const SRC = 'docs/img';
const OUT = 'public/img';
const WIDTHS = [480, 800, 1200, 1800];

await mkdir(OUT, { recursive: true });
await mkdir('src/data', { recursive: true });

const manifest = {};
for (const file of (await readdir(SRC)).sort()) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const { name } = parse(file);
  const input = join(SRC, file);
  // Só a logo vai como arquivo original; as fotos são servidas em AVIF/WebP
  if (name === 'logo') { await copyFile(input, join(OUT, file)); manifest[name] = { file }; continue; }

  const { width, height } = await sharp(input).metadata();
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), width])];
  for (const w of widths) {
    const img = sharp(input).resize({ width: w });
    await img.clone().webp({ quality: 80 }).toFile(join(OUT, `${name}-${w}.webp`));
    await img.clone().avif({ quality: 55 }).toFile(join(OUT, `${name}-${w}.avif`));
  }
  manifest[name] = { file, width, height, widths };
  console.log(`✓ ${file}  ${width}×${height}  → ${widths.join(', ')}`);
}

await writeFile('src/data/images.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('manifesto: src/data/images.json');
