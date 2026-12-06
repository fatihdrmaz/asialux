/**
 * Katalog görselleri: public/images/products/**.jpg için üretilmiş WebP kopyaları
 * (scripts/build-product-webp.mjs, prebuild'de çalışır): -400.webp ve -800.webp.
 * Başka yoldaki görsel (kategori kesiti, uygulama fotoğrafı, Unsplash) olduğu gibi döner.
 * Özgün JPG'ler OG / JSON-LD'de kalır.
 */
const PREFIX = "/images/products/";
const EXT = /\.(jpe?g|png)$/i;

export function productVariant(src: string, w: 400 | 800): string {
  if (!src.startsWith(PREFIX) || !EXT.test(src)) return src;
  return `/images/products-web/${src.slice(PREFIX.length).replace(EXT, "")}-${w}.webp`;
}

/** <img> için src + srcSet (katalog görseli değilse srcSet yok). */
export function productImg(src: string): { src: string; srcSet?: string } {
  if (!src.startsWith(PREFIX) || !EXT.test(src)) return { src };
  return { src: productVariant(src, 800), srcSet: `${productVariant(src, 400)} 400w, ${productVariant(src, 800)} 800w` };
}
