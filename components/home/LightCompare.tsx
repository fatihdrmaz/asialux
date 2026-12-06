"use client";

/**
 * "Aynı mekân, doğru ışıkla": ışık açık / kapalı karşılaştırma kaydırıcısı.
 * - Görsel: Asialux'un restoran projesi. "Işık kapalı" hâli görüntü işlemeyle üretildi (temsili; notu görünür).
 * - Erişilebilirlik: tutamak role="slider" (aria-valuenow / valuetext), ok tuşları ±2, PageUp/Down ±10,
 *   Home/End. Arapçada (RTL) yön tuşları yer değiştirir.
 * - Dokunmatik: pointer capture; yatay sürükleme kaydırıcıyı, dikey hareket sayfayı kaydırır (touch-action: pan-y).
 * - JS olmadan %50'de görünür (iki hâl yan yana).
 */
import { useCallback, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";

const clamp = (v: number) => Math.max(0, Math.min(100, v));

export default function LightCompare() {
  const t = useTranslations("compare");
  const locale = useLocale();
  const rtl = locale === "ar";
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  // pos = "ışık açık" görselinin görünen genişliği (%); fiziksel soldan ölçülür
  const fromPointer = useCallback((clientX: number) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const dir = rtl ? -1 : 1;
    const map: Record<string, number> = { ArrowRight: 2 * dir, ArrowLeft: -2 * dir, ArrowUp: 2, ArrowDown: -2, PageUp: 10, PageDown: -10 };
    if (e.key in map) {
      e.preventDefault();
      setPos((p) => clamp(p + map[e.key]));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(100);
    }
  };

  return (
    <section className="container-page py-section md:py-28" aria-labelledby="compare-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="compare-title" className="max-w-[18ch] text-balance text-headline font-bold" data-reveal="soft">
          {t("title")}
        </h2>
        <p className="max-w-[40ch] text-pretty text-body text-ink-600">{t("lead")}</p>
      </div>

      <div
        ref={frameRef}
        dir="ltr"
        className="relative mt-12 aspect-[4/3] cursor-ew-resize select-none overflow-hidden rounded-frame bg-ink md:aspect-[16/9]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* Işık kapalı (alt katman) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/compare/restaurant-off-1400.webp"
          srcSet="/images/compare/restaurant-off-800.webp 800w, /images/compare/restaurant-off-1400.webp 1400w"
          sizes="100vw"
          alt={t("offAlt")}
          width={1400}
          height={934}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Işık açık (üst katman, soldan kırpılır) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/compare/restaurant-on-1400.webp"
            srcSet="/images/compare/restaurant-on-800.webp 800w, /images/compare/restaurant-on-1400.webp 1400w"
            sizes="100vw"
            alt={t("onAlt")}
            width={1400}
            height={934}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute start-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-label font-medium text-ink" dir={rtl ? "rtl" : "ltr"}>
          {t("on")}
        </span>
        <span className="pointer-events-none absolute end-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-label font-medium text-paper" dir={rtl ? "rtl" : "ltr"}>
          {t("off")}
        </span>

        {/* Ayırıcı çizgi + tutamak (slider) */}
        <div className="pointer-events-none absolute inset-y-0 w-px bg-paper/80" style={{ left: `${pos}%` }} aria-hidden />
        <div
          role="slider"
          tabIndex={0}
          aria-label={t("handle")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={t("valueText", { on: Math.round(pos) })}
          aria-orientation="horizontal"
          onKeyDown={onKey}
          className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-float outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          style={{ left: `${pos}%` }}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          <ChevronRight className="-ms-1 h-4 w-4" aria-hidden />
        </div>
      </div>
      <p className="mt-3 text-pretty text-label text-ink-600">{t("note")}</p>
    </section>
  );
}
