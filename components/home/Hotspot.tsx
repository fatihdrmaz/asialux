"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { getProductCountByCategory } from "@/data/products";
import { categoryMessageKey, type Hotspot as HotspotData } from "@/data/spaces";
import { localePath } from "@/lib/paths";

/**
 * Fotoğraf üstünde armatür noktası. Kategori (veya ürün) sayfasına bağlanır.
 * Etiket fareyle üzerine gelince / klavye odağında açılır; dokunmatik ekranlarda daima görünür.
 */
export default function Hotspot({ spot, flip = false }: { spot: HotspotData; flip?: boolean }) {
  const t = useTranslations("products");
  const th = useTranslations("home");
  const locale = useLocale();
  const name = t(categoryMessageKey(spot.category) as never);
  const count = getProductCountByCategory(spot.category);
  const href = localePath(
    locale,
    spot.productId ? `/products/${spot.category}/${spot.productId}` : `/products/${spot.category}`
  );
  const labelLeft = flip || spot.x > 62;

  return (
    <Link
      href={href}
      aria-label={th("hotspotAria", { name, count })}
      className="group/spot absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-2 outline-none"
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/70 motion-safe:animate-hotspot-pulse" />
        <span className="relative h-4 w-4 rounded-full border-2 border-white bg-accent shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out-expo group-hover/spot:scale-125 group-focus-visible/spot:scale-125" />
      </span>
      <span
        className={`pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-paper/95 px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-[0_6px_24px_-8px_rgba(28,26,24,0.45)] transition-[opacity,transform] duration-500 ease-out-expo [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/spot:opacity-100 [@media(hover:hover)]:group-focus-visible/spot:opacity-100 ${
          labelLeft ? "end-full me-1" : "start-full ms-1"
        }`}
      >
        {name}
        <span className="tabular text-stone-600">{count}</span>
        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
      </span>
    </Link>
  );
}
