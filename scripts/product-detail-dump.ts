/** Ürün detaylarını sitenin ürettiği hâliyle JSON'a döker (veri düzeltmelerinde önce / sonra karşılaştırması için).
 *   npx tsx scripts/product-detail-dump.ts <çıktı.json> [kategori/ürün ...]   (anahtar verilmezse tüm ürünler) */
import { writeFileSync } from "fs";
import { allProducts } from "@/data/products";
import { getProductDetail } from "@/data/productDetails";
const [out, ...keys] = process.argv.slice(2);
const list = keys.length ? keys : allProducts.map((p) => `${p.categorySlug}/${p.id}`);
const res: Record<string, unknown> = {};
for (const k of list) {
  const [c, id] = k.split("/");
  res[k] = Object.fromEntries((["tr", "en", "ar"] as const).map((l) => [l, getProductDetail(c, id, l)]));
}
writeFileSync(out, JSON.stringify(res, null, 1));
console.log(Object.keys(res).length, "ürün");
