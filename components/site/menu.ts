/**
 * Header açılır menü verisi (masaüstü mega menü + mobil akordeon ortak).
 * Ürünler: tüm ürünler + 12 grup (sayılarla, kesit görseliyle). Uygulamalar: veride olan mekânlar
 * (data/home.ts › PROJECTS). Kurumsal: sitede olan sayfalar.
 */
import { CATEGORIES } from "@/data/categories";
import { PROJECTS } from "@/data/home";
import { PRODUCT_TOTAL } from "@/data/claims";

export type MenuItem = {
  href: string;
  /** messages anahtarı: "<namespace>.<key>" */
  label: { ns: "products" | "applications" | "nav" | "menu"; key: string };
  count?: number | string;
  /** önizleme görseli ve biçimi: kesit (açık zemin) ya da fotoğraf */
  img: string;
  imgKind: "cutout" | "photo";
};

export type MenuGroup = {
  id: "products" | "applications" | "corporate";
  /** messages: nav.<label> */
  label: string;
  /** aktif sayfa tespiti için yol önekleri */
  match: string[];
  items: MenuItem[];
};

export const MENU: MenuGroup[] = [
  {
    id: "products",
    label: "products",
    match: ["/products"],
    items: [
      { href: "/products", label: { ns: "menu", key: "allProducts" }, count: PRODUCT_TOTAL.label, img: "/images/categories/web/ray-spot-640.webp", imgKind: "cutout" },
      ...CATEGORIES.map((c) => ({
        href: `/products/${c.id}`,
        label: { ns: "products" as const, key: c.key },
        count: c.count,
        img: c.img,
        imgKind: "cutout" as const,
      })),
    ],
  },
  {
    id: "applications",
    label: "applications",
    match: ["/applications"],
    items: [
      { href: "/applications", label: { ns: "menu", key: "allApplications" }, img: "/images/spaces/cafe-800.webp", imgKind: "photo" },
      ...PROJECTS.map((p) => ({
        href: `/applications?space=${p.id}`,
        label: { ns: "applications" as const, key: p.id },
        img: `/images/spaces/${p.image}-800.webp`,
        imgKind: "photo" as const,
      })),
    ],
  },
  {
    id: "corporate",
    label: "corporate",
    match: ["/about", "/blog"],
    items: [
      { href: "/about", label: { ns: "nav", key: "about" }, img: "/images/aboutus/about-hero-800.webp", imgKind: "photo" },
      { href: "/about#certificates", label: { ns: "menu", key: "certificates" }, img: "/images/certificates/iso-9001-aydinlatma-1-746x1024-1.webp", imgKind: "cutout" },
      { href: "/blog", label: { ns: "nav", key: "blog" }, img: "/images/aboutus/about-quality-800.webp", imgKind: "photo" },
    ],
  },
];
