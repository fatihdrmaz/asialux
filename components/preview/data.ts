/** Tasarım önizlemeleri (/preview/a|b|c) için ortak veri. Yalnız Asialux'un kendi görselleri. */
import { PRODUCT_CATEGORY_IDS, getProductCountByCategory, allProducts } from "@/data/products";
import { CATEGORY_IMAGES, categoryMessageKey } from "@/data/spaces";

export const NAV = [
  { href: "/products", key: "products" },
  { href: "/applications", key: "applications" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export const TOTAL_PRODUCTS = allProducts.length;

export const CATEGORIES = PRODUCT_CATEGORY_IDS.map((id) => ({
  id,
  key: categoryMessageKey(id),
  count: getProductCountByCategory(id),
  img: `/images/categories/web/${CATEGORY_IMAGES[id]}.webp`,
}));

/** Büyük ürün kesitleri (1200px, açık zemin) */
export const CUTOUTS = {
  raySpot: "/images/preview/ray-spot-1200.webp",
  pendant: "/images/preview/sarkit1-1200.webp",
  wall: "/images/preview/aplik1-1200.webp",
  linear: "/images/preview/lineer-1200.webp",
  lamp: "/images/preview/abajur-1200.webp",
  magnet: "/images/preview/magnet1-1200.webp",
  recessed: "/images/preview/sivalati1-1200.webp",
};

/** Kategori görsellerinin kendi zemin gradyanı (kesitler zemine dikişsiz oturur) */
export const CUTOUT_BG = "linear-gradient(180deg, #f1eef2 0%, #faf8fa 100%)";

/** messages: applications.<id> */
export const PROJECTS = [
  { id: "residential", img: "living", cat: "pendant" },
  { id: "cafe", img: "cafe", cat: "pendant" },
  { id: "office", img: "office", cat: "linear" },
  { id: "custom", img: "custom", cat: "pendant" },
  { id: "industrial", img: "industrial", cat: "industrial-lighting" },
  { id: "outdoor", img: "outdoor", cat: "outdoor" },
] as const;

export const STATS = [
  { key: "countries", value: "50+" },
  { key: "projects", value: "1000+" },
  { key: "years", value: "20+" },
  { key: "products", value: "500+" },
] as const;

export const CONTACT = {
  phone: "+90 212 244 06 05",
  phoneHref: "tel:+902122440605",
  mobile: "+90 533 781 65 05",
  whatsapp: "https://wa.me/905337816505",
  email: "bilgi@asialux.com.tr",
};
