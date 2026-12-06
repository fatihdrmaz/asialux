/**
 * Ürün kartı verisi ve filtre yüzleri (sunucuda üretilir; istemciye yalnız bu hafif liste gider,
 * productDetails JSON'u tarayıcıya taşınmaz).
 *
 * Kart metni gerçek veriden gelir: ürün kodu, seri adı, güç (W), renk sıcaklığı (K), IP, gövde renkleri.
 */
import type { Product } from "@/data/products";
import { getProductDetail } from "@/data/productDetails";
import { getKeySpecs } from "@/lib/specs";

export type BodyColor = "black" | "white" | "copper" | "gold" | "silver" | "ral";

export type ProductCardData = {
  id: string;
  categorySlug: string;
  /** "MR 1001" */
  code: string;
  /** "LUCA" (yoksa boş) */
  series: string;
  image: string;
  /** [min, max] W */
  watts: [number, number] | null;
  kelvins: number[];
  ip: string | null;
  bodyColors: BodyColor[];
  /** Katalog sırası (varsayılan sıralama) */
  order: number;
};

const SERIES_RE = /^(.+?)\s+SER(?:İ|İ|I)S(?:İ|İ|I)\b/i;

/** "LUCA SERİSİ MR 1001 RAY SPOT" → "LUCA"; "Özel Koleksiyon Sarkıt | MS 150" → "" (seri adı yok) */
export function seriesOf(name: string): string {
  const m = name.match(SERIES_RE);
  if (!m) return "";
  const s = m[1].replace(/\|/g, "").trim();
  return /[a-zçğıöşü]/.test(s) ? "" : s; // yalnız büyük harfli özel seri adları
}

function parseWatts(v: string | undefined): [number, number] | null {
  if (!v) return null;
  const nums = [...v.matchAll(/(\d+(?:[.,]\d+)?)\s*W\b/gi)].map((m) => parseFloat(m[1].replace(",", ".")));
  if (!nums.length) return null;
  return [Math.min(...nums), Math.max(...nums)];
}

function parseKelvins(v: string | undefined): number[] {
  if (!v) return [];
  return [...v.matchAll(/(\d{4})\s*K\b/g)].map((m) => parseInt(m[1], 10));
}

export function buildCard(p: Product, order: number): ProductCardData {
  // Kart verisi dilden bağımsız (kod, sayılar); detay TR kaynağından okunur.
  const d = getProductDetail(p.categorySlug, p.id);
  const specs = getKeySpecs(d);
  const power = specs.find((s) => s.id === "power")?.value;
  const cct = specs.find((s) => s.id === "cct")?.value;
  const ip = specs.find((s) => s.id === "ip")?.value?.replace(/\s+/g, "").toUpperCase() ?? null;
  const kelvins = d?.lightColorOptions?.length
    ? d.lightColorOptions.map((o) => o.kelvin)
    : parseKelvins(cct);
  const bodyColors = (d?.bodyColorOptions ?? []).map((o) => o.value as BodyColor);
  return {
    id: p.id,
    categorySlug: p.categorySlug,
    code: p.code ?? d?.code ?? p.id.toUpperCase(),
    series: seriesOf(p.name),
    image: d?.images?.[0] ?? p.listImagePath ?? "/images/categories/web/ray-spot-640.webp",
    watts: parseWatts(power),
    kelvins: [...new Set(kelvins)].sort((a, b) => a - b),
    ip,
    bodyColors: [...new Set(bodyColors)],
    order,
  };
}

export function buildCards(products: Product[]): ProductCardData[] {
  return products.map((p, i) => buildCard(p, i));
}

/** Kart alt satırı: "20–27 W · 2700–6500 K · IP20" (veride olanlar) */
export function specLine(c: Pick<ProductCardData, "watts" | "kelvins" | "ip">): string {
  const parts: string[] = [];
  if (c.watts) parts.push(c.watts[0] === c.watts[1] ? `${c.watts[0]} W` : `${c.watts[0]}–${c.watts[1]} W`);
  if (c.kelvins.length) {
    const a = c.kelvins[0];
    const b = c.kelvins[c.kelvins.length - 1];
    parts.push(a === b ? `${a} K` : `${a}–${b} K`);
  }
  if (c.ip) parts.push(c.ip);
  return parts.join(" · ");
}

/** Güç filtresi aralıkları (W) */
export const WATT_BUCKETS: { id: string; min: number; max: number }[] = [
  { id: "w0", min: 0, max: 10 },
  { id: "w1", min: 10, max: 20 },
  { id: "w2", min: 20, max: 40 },
  { id: "w3", min: 40, max: Infinity },
];

export function wattBucketLabel(id: string): string {
  const b = WATT_BUCKETS.find((x) => x.id === id)!;
  return b.max === Infinity ? `${b.min}+ W` : `${b.min}–${b.max} W`;
}

export function inBucket(c: ProductCardData, bucketId: string): boolean {
  const b = WATT_BUCKETS.find((x) => x.id === bucketId);
  if (!b || !c.watts) return false;
  // aralık kesişiyorsa (ürün 20–27 W ise 20–40 kovasında)
  return c.watts[1] >= b.min && c.watts[0] < b.max;
}

export type Facets = {
  watts: string[];
  kelvins: number[];
  ips: string[];
  bodyColors: BodyColor[];
};

/** Kategoride en az iki farklı değer varsa o filtre gösterilir. */
export function facetsOf(cards: ProductCardData[]): Facets {
  const watts = WATT_BUCKETS.filter((b) => cards.some((c) => inBucket(c, b.id))).map((b) => b.id);
  const kelvins = [...new Set(cards.flatMap((c) => c.kelvins))].sort((a, b) => a - b);
  const ips = [...new Set(cards.map((c) => c.ip).filter((x): x is string => !!x))].sort();
  const bodyColors = [...new Set(cards.flatMap((c) => c.bodyColors))];
  return {
    watts: watts.length > 1 ? watts : [],
    kelvins: kelvins.length > 1 ? kelvins : [],
    ips: ips.length > 1 ? ips : [],
    bodyColors: bodyColors.length > 1 ? bodyColors : [],
  };
}
