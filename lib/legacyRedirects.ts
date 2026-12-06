/**
 * Eski WordPress / WooCommerce sitesinin (2026 başına kadar asialux.com.tr) ürün adresleri.
 * Örnek: /urun/ozel-koleksiyon-ms-182-1/  ->  /products/pendant/ms-182-1
 *
 *          /urun-kategori/sarkit/      ->  /products/pendant
 *
 * Eski slug ürün adından türetilmişti; kod içinde bir yerde geçer. Slug'da tire sınırlarıyla geçen en uzun ürün
 * kimliği seçilir (ms-182-1, ms-182'den önce). Ürün artık yoksa slug'daki grup sözcüğüyle grup sayfası, o da yoksa
 * ürünler sayfası. Sayfa adresleri (hakkimizda, iletisim …): next.config.js › redirects.
 */
import { allProducts } from "@/data/products";

const BY_LENGTH = [...allProducts].sort((a, b) => b.id.length - a.id.length);

const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-");

/** Slug sözcüğü -> grup (ilk eşleşen; özelden genele). */
const GROUP_HINTS: [RegExp, string][] = [
  [/-bronz-/, "bronze-collection"],
  [/-acil-|-yonlendirme-|-exit-/, "emergency-lighting"],
  [/-magnet-/, "magnet"],
  [/-dis-mekan-|-kazikli-|-projektor-|-bahce-/, "outdoor"],
  [/-endustriyel-|-etanj-|-yuksek-tavan-|-high-bay-|-led-bar-|-sensorlu-/, "industrial-lighting"],
  [/-abajur-|-lambader-|-masa-lambasi-/, "lamp-shade"],
  [/-lineer-|-linear-/, "linear"],
  [/-sarkit-|-ozel-koleksiyon-|-pendant-/, "pendant"],
  [/-aplik-|-duvar-/, "wall-light"],
  [/-ray-spot-|-rayspot-|-ray-/, "ray-spot"],
  [/-siva-alti-|-gomme-|-downlight-|-panel-/, "recessed"],
  [/-siva-ustu-/, "surface-mounted"],
];

function groupOf(folded: string): string | undefined {
  return GROUP_HINTS.find(([re]) => re.test(folded))?.[1];
}

export function legacyCategoryTarget(pathname: string): string {
  const g = groupOf(`-${fold(safeDecode(pathname.replace(/^\/urun-kategori\/?/, "")))}-`);
  return g ? `/products/${g}` : "/products";
}

function safeDecode(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

export function legacyProductTarget(pathname: string): string {
  let slug = pathname.replace(/^\/urun\/?/, "").replace(/\/+$/, "");
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* bozuk kodlama: olduğu gibi */
  }
  const s = `-${fold(slug)}-`;
  const hit = BY_LENGTH.find((p) => s.includes(`-${p.id}-`));
  if (hit) return `/products/${hit.categorySlug}/${hit.id}`;
  const g = groupOf(s);
  return g ? `/products/${g}` : "/products";
}
