import { PRODUCT_CATEGORY_IDS, getProductCountByCategory } from "@/data/products";

/**
 * public/images/categories/web/<ad>-{640,1200}.webp: ürün kesitleri, temiz tek ton zemin (#f4f3f5 = --cutout).
 * Kaynak PNG'ler yayın klasöründen çıkarıldı (git geçmişinde: 60219b9); zemin grenini ve vinyeti temizleyen
 * işlem docs/design/phase-1/README.md'de anlatılıyor. Dış mekân kesiti MO 132 (JIWA) ürün fotoğrafından.
 */
export const CATEGORY_IMAGES: Record<string, string> = {
  "ray-spot": "ray-spot",
  "surface-mounted": "sivaustu1",
  recessed: "sivalati1",
  "wall-light": "aplik1",
  pendant: "sarkit1",
  outdoor: "dismekan",
  linear: "lineer",
  magnet: "magnet1",
  "lamp-shade": "abajur",
  "bronze-collection": "bronz",
  "industrial-lighting": "endustriyel",
  "emergency-lighting": "acil-yonlendirme",
};

/** "wall-light" → "wallLight" (messages: products.<key>) */
export function categoryMessageKey(id: string): string {
  return id
    .split("-")
    .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join("");
}

export const CATEGORIES = PRODUCT_CATEGORY_IDS.map((id) => ({
  id,
  key: categoryMessageKey(id),
  count: getProductCountByCategory(id),
  img: `/images/categories/web/${CATEGORY_IMAGES[id]}-640.webp`,
  img2x: `/images/categories/web/${CATEGORY_IMAGES[id]}-1200.webp`,
}));

/**
 * Bento karosunda hover'da geçilen uygulama fotoğrafı (public/images/spaces/<ad>-{800,1400}.webp).
 * Yalnız fotoğrafta o ürün tipi gerçekten görünüyorsa eklenir; diğer gruplarda yalnız ürün ışığı yanar.
 */
export const APPLICATION_PHOTOS: Partial<Record<string, string>> = {
  "ray-spot": "store", // raylı spotlar, mağaza
  recessed: "corridor", // tavanda gömme spotlar, koridor
  pendant: "restaurant", // hasır sarkıtlar, restoran
  outdoor: "outdoor", // cephe aplikleri
  "wall-light": "lobby", // duvar aplikleri, lobi
  "lamp-shade": "lobby", // abajurlar, lobi
  linear: "office", // halka / lineer sarkıtlar, ofis
  "industrial-lighting": "industrial", // üretim tesisi
};
