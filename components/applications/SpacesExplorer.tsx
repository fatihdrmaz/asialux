"use client";

/**
 * Uygulamalar: mekâna göre filtre + büyük fotoğraflar. Fotoğraftaki armatür noktaları ana sayfadakiyle aynı
 * eşleşmeyi kullanır (data/home.ts › PROJECTS, docs/design/hotspot-map.md). Kart başlığı ürün grubuna gider.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import Hotspot, { coverPosition } from "@/components/home/Hotspot";
import { PROJECTS, type Project } from "@/data/home";
import { categoryMessageKey } from "@/data/categories";
import { localePath } from "@/lib/paths";

const FRAME = 3 / 2;

export default function SpacesExplorer() {
  const t = useTranslations("applications");
  const tp = useTranslations("products");
  const locale = useLocale();
  const [space, setSpace] = useState<Project["id"] | "all">("all");
  // Menüden / bağlantıdan gelen ?space=<id> ön seçimi (sunucu çıktısı "Tümü"; JS'siz de tüm mekânlar görünür)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("space");
    if (q && PROJECTS.some((p) => p.id === q)) setSpace(q as Project["id"]);
  }, []);
  const list = space === "all" ? PROJECTS : PROJECTS.filter((p) => p.id === space);

  return (
    <section className="container-page pb-section md:pb-28" aria-labelledby="spaces-title">
      <h2 id="spaces-title" className="sr-only">
        {t("spacesTitle")}
      </h2>
      <div className="flex flex-wrap gap-2 border-b border-line pb-6" role="group" aria-label={t("filterLabel")}>
        {(["all", ...PROJECTS.map((p) => p.id)] as const).map((id) => {
          const on = space === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setSpace(id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-ui-sm font-medium transition-colors duration-300 ${
                on ? "border-ink bg-ink text-paper" : "border-line text-ink-700 hover:border-ink hover:text-ink"
              }`}
            >
              {id === "all" ? t("filterAll") : t(id)}
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
        {list.map((p, i) => {
          const name = t(p.id);
          const group = tp(categoryMessageKey(p.category) as never);
          return (
            <li key={p.id} className={list.length > 1 && i === 0 ? "md:col-span-2" : ""}>
              <div className="group relative overflow-hidden rounded-card">
                <div className={`relative overflow-hidden ${list.length > 1 && i === 0 ? "aspect-[16/9]" : "aspect-[3/2]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/spaces/${p.image}-1400.webp`}
                    srcSet={`/images/spaces/${p.image}-800.webp 800w, /images/spaces/${p.image}-1400.webp 1400w`}
                    sizes={i === 0 ? "100vw" : "(min-width:768px) 50vw, 100vw"}
                    alt={t("photoAlt", { name })}
                    width={1400}
                    height={934}
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                  {/* 16:9 kırpımda noktalar fotoğraf oranına göre yeniden konumlanır */}
                  {p.hotspots.map((s) => {
                    const frame = list.length > 1 && i === 0 ? 16 / 9 : FRAME;
                    const pos = coverPosition(s.x, s.y, p.width / p.height, frame);
                    if (pos.y < 4 || pos.y > 96) return null;
                    return <Hotspot key={`${s.x}-${s.y}`} spot={s} left={pos.x} top={pos.y} />;
                  })}
                </div>
                <Link
                  href={localePath(locale, `/products/${p.category}`)}
                  className="absolute inset-x-6 bottom-5 z-10 flex items-end justify-between gap-4 rounded-2xl text-paper"
                >
                  <span>
                    <span className="block text-title-lg font-semibold">{name}</span>
                    <span className="mt-1 block text-ui-sm text-paper/80">{t("seeGroup", { group })}</span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper/15 backdrop-blur transition-colors duration-500 group-hover:bg-accent">
                    <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                  </span>
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
