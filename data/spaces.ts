/**
 * Ana sayfa "Mekân hikâyesi" verisi.
 * Fotoğraflar public/images/spaces/<image>-{800,1400}.webp olarak optimize edildi.
 * Hotspot konumları fotoğrafın kendi oranına göre yüzde (x: soldan, y: üstten).
 *
 * Not: Hotspot'lar şimdilik ilgili ürün KATEGORİSİNE bağlanır. Fotoğraftaki armatürün
 * birebir ürün kodu bilinirse `productId` eklenerek doğrudan ürün sayfasına bağlanabilir.
 */
export type Hotspot = {
  x: number;
  y: number;
  category: string;
  productId?: string;
};

export type Space = {
  /** messages: applications.<id> ve home.spaceNote.<id> */
  id: "residential" | "cafe" | "office" | "industrial" | "outdoor" | "custom";
  image: string;
  width: number;
  height: number;
  hotspots: Hotspot[];
  categories: string[];
};

export const HERO_PHOTO = {
  image: "lobby",
  width: 1400,
  height: 934,
  hotspots: [
    { x: 60, y: 30, category: "wall-light" },
    { x: 43, y: 57, category: "lamp-shade" },
  ] as Hotspot[],
};

export const PROJECT_PHOTO = {
  image: "restaurant",
  width: 1400,
  height: 934,
  hotspots: [{ x: 26, y: 31, category: "pendant" }] as Hotspot[],
};

export const SPACES: Space[] = [
  {
    id: "residential",
    image: "living",
    width: 1300,
    height: 652,
    hotspots: [{ x: 50, y: 15, category: "pendant" }],
    categories: ["pendant", "recessed", "wall-light", "lamp-shade"],
  },
  {
    id: "cafe",
    image: "cafe",
    width: 1400,
    height: 934,
    hotspots: [
      { x: 48, y: 21, category: "pendant" },
      { x: 89, y: 11, category: "recessed" },
    ],
    categories: ["pendant", "recessed", "ray-spot", "wall-light"],
  },
  {
    id: "office",
    image: "office",
    width: 1400,
    height: 934,
    hotspots: [
      { x: 35, y: 4, category: "linear" },
      { x: 72, y: 24, category: "linear" },
    ],
    categories: ["linear", "recessed", "surface-mounted", "magnet"],
  },
  {
    id: "industrial",
    image: "industrial",
    width: 1400,
    height: 934,
    hotspots: [{ x: 39, y: 14, category: "industrial-lighting" }],
    categories: ["industrial-lighting", "emergency-lighting", "surface-mounted"],
  },
  {
    id: "outdoor",
    image: "outdoor",
    width: 1400,
    height: 934,
    hotspots: [{ x: 13, y: 50, category: "outdoor" }],
    categories: ["outdoor", "wall-light"],
  },
  {
    id: "custom",
    image: "custom",
    width: 1400,
    height: 934,
    hotspots: [{ x: 64, y: 40, category: "pendant" }],
    categories: ["pendant", "bronze-collection", "lamp-shade"],
  },
];

/** public/images/categories/web altındaki kategori görselleri */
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
