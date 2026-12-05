/**
 * Ana sayfa verisi: hero'daki öne çıkan ürün ve uygulama fotoğrafları (armatür noktalarıyla).
 *
 * Armatür noktaları (hotspot): fotoğraftaki armatür katalogla görsel olarak karşılaştırıldı.
 * Emin olunanlar `productId` ile doğrudan ürün sayfasına, emin olunmayanlar kategoriye bağlanır.
 * Eşleşme tablosu ve gerekçeler: docs/design/hotspot-map.md
 * Konum: fotoğrafın kendi oranına göre yüzde (x: soldan, y: üstten). Arapçada x aynalanmaz:
 * fotoğraf aynalanmadığı için nokta armatürün üstünde kalmalı.
 */
export type Hotspot = {
  x: number;
  y: number;
  category: string;
  productId?: string;
};

export type Project = {
  /** messages: applications.<id> */
  id: "residential" | "cafe" | "office" | "industrial" | "outdoor" | "custom";
  /** public/images/spaces/<image>-{800,1400}.webp */
  image: string;
  /** Fotoğrafın doğal oranı; kart 4:3 `object-cover` kırptığında nokta konumu buna göre düzeltilir. */
  width: number;
  height: number;
  /** Kartın bağlandığı ürün grubu */
  category: string;
  hotspots: Hotspot[];
};

export const FEATURED_PRODUCT = {
  category: "ray-spot",
  id: "mr-1001",
  name: "LUCA · MR 1001",
  power: "20–27 W",
  image: "/images/categories/web/ray-spot-640.webp",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "cafe",
    image: "cafe",
    width: 1400,
    height: 934,
    category: "pendant",
    hotspots: [
      { x: 36, y: 16, category: "pendant", productId: "ms-181" },
      { x: 89.3, y: 10.8, category: "recessed" },
    ],
  },
  {
    id: "residential",
    image: "living",
    width: 1300,
    height: 652,
    category: "pendant",
    hotspots: [{ x: 50.2, y: 15.3, category: "pendant" }],
  },
  {
    id: "office",
    image: "office",
    width: 1400,
    height: 934,
    category: "linear",
    hotspots: [{ x: 72.4, y: 23.8, category: "linear" }],
  },
  {
    id: "custom",
    image: "custom",
    width: 1400,
    height: 934,
    category: "pendant",
    hotspots: [{ x: 64.3, y: 45, category: "pendant" }],
  },
  {
    id: "industrial",
    image: "industrial",
    width: 1400,
    height: 934,
    category: "industrial-lighting",
    hotspots: [{ x: 62, y: 20.3, category: "industrial-lighting" }],
  },
  {
    id: "outdoor",
    image: "outdoor",
    width: 1400,
    height: 934,
    category: "outdoor",
    hotspots: [{ x: 41.4, y: 69, category: "outdoor" }],
  },
];
