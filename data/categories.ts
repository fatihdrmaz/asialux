import { PRODUCT_CATEGORY_IDS, getProductCountByCategory } from "@/data/products";

/** public/images/categories/web altındaki kategori kesit görselleri (açık kesit zemini) */
export const CATEGORY_IMAGES: Record<string, string> = {
  "ray-spot": "ray-spot",
  "surface-mounted": "sivaustu1",
  recessed: "sivalati1",
  "wall-light": "aplik1",
  pendant: "sarkit1",
  outdoor: "dismekan1",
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
  img: `/images/categories/web/${CATEGORY_IMAGES[id]}.webp`,
}));
