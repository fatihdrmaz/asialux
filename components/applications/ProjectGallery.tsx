"use client";

/**
 * Projelerden kareler: sürüklenebilir şerit (Embla, ataletli) + ilerleme çizgisi; tıklayınca büyük görünüm
 * (diyalog: Esc / kapat düğmesi, odak tuzağı, önceki / sonraki).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { setScrollLock } from "@/components/motion/hooks";

/** public/images/projects/<ad>-{800,1400}.webp; w/h: 800 genişlikteki oran */
export const PROJECT_PHOTOS = [
  { id: "proje-1", w: 800, h: 533 },
  { id: "proje-5", w: 800, h: 533 },
  { id: "proje-6", w: 800, h: 533 },
  { id: "proje-7", w: 800, h: 533 },
  { id: "proje-8", w: 800, h: 533 },
  { id: "proje-10", w: 800, h: 533 },
  { id: "proje-11", w: 800, h: 533 },
  { id: "proje-12", w: 800, h: 533 },
  { id: "proje-3", w: 800, h: 533 },
  { id: "proje-4", w: 800, h: 533 },
  { id: "proje-9", w: 800, h: 533 },
  { id: "ozel-tasarim-3", w: 800, h: 401 },
  { id: "ozel-tasarim-4", w: 800, h: 401 },
  { id: "ozel-tasarim-5", w: 800, h: 401 },
] as const;

export default function ProjectGallery() {
  const t = useTranslations("applications");
  const locale = useLocale();
  const rtl = locale === "ar";
  const [ref, embla] = useEmblaCarousel({ align: "start", dragFree: true, duration: 30, containScroll: "trimSnaps", direction: rtl ? "rtl" : "ltr" });
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const onScroll = useCallback(() => embla && setProgress(Math.max(0, Math.min(1, embla.scrollProgress()))), [embla]);
  useEffect(() => {
    if (!embla) return;
    onScroll();
    embla.on("scroll", onScroll).on("reInit", onScroll);
    return () => {
      embla.off("scroll", onScroll).off("reInit", onScroll);
    };
  }, [embla, onScroll]);

  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + PROJECT_PHOTOS.length) % PROJECT_PHOTOS.length)), []);

  useEffect(() => {
    if (open === null) return;
    setScrollLock(true);
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      setScrollLock(false);
    };
  }, [open, close, step, rtl]);

  return (
    <section className="bg-surface py-section md:py-28" aria-labelledby="gallery-title" aria-roledescription="carousel">
      <div className="container-page flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="gallery-title" className="text-headline font-bold">
            {t("galleryTitle")}
          </h2>
          <p className="mt-3 max-w-[48ch] text-pretty text-body text-ink-600">{t("galleryLead")}</p>
        </div>
        <div className="flex gap-2">
          {[
            { label: t("prev"), Icon: ChevronLeft, fn: () => embla?.scrollPrev() },
            { label: t("next"), Icon: ChevronRight, fn: () => embla?.scrollNext() },
          ].map(({ label, Icon, fn }) => (
            <button
              key={label}
              type="button"
              onClick={fn}
              aria-label={label}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-paper transition-colors hover:bg-ink hover:text-paper"
            >
              <Icon className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="mt-12 cursor-grab overflow-hidden ps-gutter active:cursor-grabbing md:ps-gutter-md xl:ps-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
        <ul className="flex gap-5">
          {PROJECT_PHOTOS.map((p, i) => (
            <li key={p.id} className="min-w-0 flex-[0_0_78%] sm:flex-[0_0_46%] lg:flex-[0_0_32%]" aria-roledescription="slide">
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpen(i);
                }}
                className="group relative block w-full overflow-hidden rounded-card"
                aria-label={t("openPhoto", { n: i + 1 })}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/projects/${p.id}-800.webp`}
                  srcSet={`/images/projects/${p.id}-800.webp 800w, /images/projects/${p.id}-1400.webp 1400w`}
                  sizes="(min-width:1024px) 32vw, (min-width:640px) 46vw, 78vw"
                  alt=""
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                />
                <span className="absolute bottom-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 shadow-chip transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </li>
          ))}
          <li className="w-gutter shrink-0 md:w-gutter-md" aria-hidden />
        </ul>
      </div>
      <div className="container-page mt-10">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-line" aria-hidden>
          <div className="h-full origin-left bg-ink transition-transform duration-150 rtl:origin-right" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
      </div>

      {open !== null && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={t("photoDialog", { n: open + 1, total: PROJECT_PHOTOS.length })} className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/90 p-4 md:p-10">
          <button type="button" onClick={close} aria-label={t("close")} className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <X className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => step(rtl ? 1 : -1)} aria-label={t("prev")} className="absolute start-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/projects/${PROJECT_PHOTOS[open].id}-1400.webp`}
            alt=""
            className="max-h-full max-w-full rounded-frame object-contain"
          />
          <button type="button" onClick={() => step(rtl ? -1 : 1)} aria-label={t("next")} className="absolute end-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}
