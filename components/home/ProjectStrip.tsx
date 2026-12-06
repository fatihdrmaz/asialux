"use client";

/**
 * Uygulamalardan: kenara akan, sürüklenebilir proje şeridi (82 / 56 / 40 %) ve ilerleme çizgisi.
 * Embla `dragFree` + `duration: 30` ile ataletli. Kart başlığı ürün grubuna, fotoğraftaki armatür
 * noktaları (Hotspot) eşleşen ürüne veya kategoriye bağlanır. Bağlantılar iç içe değil, kardeş.
 */
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Magnet from "@/components/ui/reactbits/Magnet";
import Hotspot, { coverPosition } from "@/components/home/Hotspot";
import { PROJECTS } from "@/data/home";
import { localePath } from "@/lib/paths";

const FRAME_RATIO = 4 / 3;

export default function ProjectStrip() {
  const t = useTranslations("home");
  const ta = useTranslations("applications");
  const locale = useLocale();
  const rtl = locale === "ar";
  const [ref, embla] = useEmblaCarousel({ align: "start", dragFree: true, duration: 30, containScroll: "trimSnaps", direction: rtl ? "rtl" : "ltr" });
  const [progress, setProgress] = useState(0);
  const onScroll = useCallback(() => embla && setProgress(Math.max(0, Math.min(1, embla.scrollProgress()))), [embla]);
  useEffect(() => {
    if (!embla) return;
    onScroll();
    embla.on("scroll", onScroll).on("reInit", onScroll);
    return () => {
      embla.off("scroll", onScroll).off("reInit", onScroll);
    };
  }, [embla, onScroll]);

  const arrows = [
    { label: t("prev"), Icon: ChevronLeft, fn: () => embla?.scrollPrev() },
    { label: t("next"), Icon: ChevronRight, fn: () => embla?.scrollNext() },
  ];

  return (
    <section className="bg-surface py-section md:py-28" aria-labelledby="home-projects" aria-roledescription="carousel">
      <div className="container-page flex flex-wrap items-end justify-between gap-6">
        <div data-reveal="soft">
          <h2 id="home-projects" className="text-headline font-bold">
            {t("projectsTitle")}
          </h2>
          <p className="mt-3 max-w-[48ch] text-pretty text-body text-ink-600">{t("projectsLead")}</p>
        </div>
        <div className="flex gap-2">
          {arrows.map(({ label, Icon, fn }) => (
            <Magnet key={label} padding={24} magnetStrength={3} maxOffset={6}>
              <button
                type="button"
                onClick={fn}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-paper transition-colors hover:bg-ink hover:text-paper"
              >
                <Icon className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
            </Magnet>
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className="mt-12 cursor-grab overflow-hidden ps-gutter active:cursor-grabbing md:ps-gutter-md xl:ps-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]"
      >
        <ul className="flex gap-5">
          {PROJECTS.map((p) => {
            const name = ta(p.id);
            return (
              <li key={p.id} className="group relative min-w-0 flex-[0_0_82%] overflow-hidden rounded-card sm:flex-[0_0_56%] lg:flex-[0_0_40%]" aria-roledescription="slide">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/spaces/${p.image}-800.webp`}
                    srcSet={`/images/spaces/${p.image}-800.webp 800w, /images/spaces/${p.image}-1400.webp 1400w`}
                    sizes="(min-width:1024px) 40vw, (min-width:640px) 56vw, 82vw"
                    alt={t("projectPhotoAlt", { name })}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                </div>
                {p.hotspots.map((s) => {
                  const pos = coverPosition(s.x, s.y, p.width / p.height, FRAME_RATIO);
                  return <Hotspot key={`${s.x}-${s.y}`} spot={s} left={pos.x} top={pos.y} />;
                })}
                <Link
                  href={localePath(locale, `/products/${p.category}`)}
                  draggable={false}
                  className="absolute inset-x-6 bottom-5 z-10 flex items-end justify-between gap-4 rounded-2xl text-paper"
                >
                  <span className="text-title-lg font-semibold tracking-[-0.02em] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1">{name}</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper/15 backdrop-blur transition-colors duration-500 group-hover:bg-accent">
                    <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="w-gutter shrink-0 md:w-gutter-md" aria-hidden />
        </ul>
      </div>

      <div className="container-page mt-10">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-line" aria-hidden>
          <div className="h-full origin-left bg-ink transition-transform duration-150 rtl:origin-right" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
      </div>
    </section>
  );
}
