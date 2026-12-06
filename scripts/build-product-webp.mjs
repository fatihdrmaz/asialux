#!/usr/bin/env node
/**
 * Katalog görselleri için duyarlı WebP kopyaları üretir (özgün JPG / PNG'lere dokunmaz).
 *
 *   public/images/products/<yol>/<ad>.jpg  ->  public/images/products-web/<yol>/<ad>-400.webp
 *                                               public/images/products-web/<yol>/<ad>-800.webp
 *
 * - Kartlar 400 (1x / mobil) ve 800 (2x), ürün galerisi 800 kullanır: lib/productImages.ts.
 * - Özgün dosyalar OG / JSON-LD ve sahibin arşivi için kalır.
 * - Artımlı: çıktı varsa ve kaynaktan yeniyse atlanır. `npm run build` öncesi (prebuild) çalışır; yeni ürün
 *   görseli eklenince kopyası kendiliğinden oluşur. Ayrıca: node scripts/build-product-webp.mjs [--force]
 */
import sharp from "sharp";
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import os from "node:os";

const PUBLIC = path.resolve(fileURLToPath(import.meta.url), "../../public/images");
const SRC = path.join(PUBLIC, "products");
const OUT = path.join(PUBLIC, "products-web");
const WIDTHS = [400, 800];
const QUALITY = 72;
const FORCE = process.argv.includes("--force");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield p;
  }
}

const mtime = async (p) => {
  try {
    return (await stat(p)).mtimeMs;
  } catch {
    return 0;
  }
};

const jobs = [];
for await (const file of walk(SRC)) jobs.push(file);

let made = 0, kept = 0, bytes = 0;
const started = Date.now();
sharp.concurrency(1);
const queue = [...jobs];
async function worker() {
  for (let file; (file = queue.shift()); ) {
    const rel = path.relative(SRC, file).replace(/\.(jpe?g|png)$/i, "");
    const srcTime = await mtime(file);
    for (const w of WIDTHS) {
      const out = path.join(OUT, `${rel}-${w}.webp`);
      if (!FORCE && (await mtime(out)) >= srcTime) {
        kept++;
        continue;
      }
      await mkdir(path.dirname(out), { recursive: true });
      const info = await sharp(file)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(out);
      bytes += info.size;
      made++;
    }
  }
}
await Promise.all(Array.from({ length: Math.max(2, os.cpus().length - 1) }, worker));
console.log(
  `product webp: ${jobs.length} kaynak, ${made} yeni (${(bytes / 1048576).toFixed(1)} MB), ${kept} güncel; ${((Date.now() - started) / 1000).toFixed(1)} sn`
);
