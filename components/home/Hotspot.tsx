"use client";

/**
 * Fotoğraf üstünde armatür noktası. Eşleşen ürün varsa ürün sayfasına, yoksa kategoriye bağlanır.
 * Etiket hover / klavye odağında açılır; dokunmatik ekranlarda daima görünür.
 * Konum fizikseldir (fotoğraf aynalanmaz); RTL'de de nokta armatürün üstünde kalır.
 */
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { getProductById, getProductCountByCategory } from "@/data/products";
import { categoryMessageKey } from "@/data/categories";
import type { Hotspot as HotspotData } from "@/data/home";
import { localePath } from "@/lib/paths";

/** Fotoğraf `object-cover` ile farklı oranlı bir çerçeveye kırpıldığında yüzde konumu çerçeveye taşır. */
export function coverPosition(x: number, y: number, photoRatio: number, frameRatio: number) {
  if (photoRatio > frameRatio) {
    const f = frameRatio / photoRatio;
    return { x: (x - ((1 - f) / 2) * 100) / f, y };
  }
  const f = photoRatio / frameRatio;
  return { x, y: (y - ((1 - f) / 2) * 100) / f };
}

export default function Hotspot({ spot, left, top }: { spot: HotspotData; left: number; top: number }) {
  const tp = useTranslations("products");
  const th = useTranslations("home");
  const locale = useLocale();
  const categoryName = tp(categoryMessageKey(spot.category) as never);
  const product = spot.productId ? getProductById(spot.category, spot.productId) : undefined;

  const href = localePath(locale, product ? `/products/${spot.category}/${product.id}` : `/products/${spot.category}`);
  const count = getProductCountByCategory(spot.category);
  const label = product ? product.code ?? product.name : categoryName;
  const meta = product ? categoryName : String(count);
  const aria = product ? th("hotspotProductAria", { code: label, name: categoryName }) : th("hotspotAria", { name: categoryName, count });
  const labelOnLeft = left > 58;

  return (
    <Link
      href={href}
      aria-label={aria}
      draggable={false}
      className="group/spot absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full p-2.5 outline-none"
      style={{ left: `${left}%`, top: `${top}%` }}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-paper/70 motion-safe:animate-hotspot-pulse" />
        <span className="relative h-4 w-4 rounded-full border-2 border-paper bg-accent shadow-[0_2px_10px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-out-expo group-hover/spot:scale-125 group-focus-visible/spot:scale-125 group-focus-visible/spot:ring-2 group-focus-visible/spot:ring-paper group-focus-visible/spot:ring-offset-2 group-focus-visible/spot:ring-offset-accent" />
      </span>
      <span
        className={`pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-paper/95 px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-chip transition-opacity duration-500 ease-out-expo [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/spot:opacity-100 [@media(hover:hover)]:group-focus-visible/spot:opacity-100 ${
          labelOnLeft ? "right-full mr-1" : "left-full ml-1"
        }`}
        aria-hidden
      >
        <span dir={product ? "ltr" : undefined}>{label}</span>
        <span className="text-ink-600 tabular">{meta}</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </span>
    </Link>
  );
}
