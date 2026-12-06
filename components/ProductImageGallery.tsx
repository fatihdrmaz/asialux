"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { productImg, productVariant } from "@/lib/productImages";

interface ProductImageGalleryProps {
  images: string[];
  alt: string;
}

/**
 * Ürün galerisi: kaydırılabilir (Embla; dokunmatikte parmakla, masaüstünde oklar/küçük resimler).
 * Çerçeve A2 kesit zemininde, 32 px köşeli; oklar 44 px.
 */
export default function ProductImageGallery({ images, alt }: ProductImageGalleryProps) {
  const t = useTranslations("productDetail");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [emblaRef, embla] = useEmblaCarousel({ loop: false, direction: isRtl ? "rtl" : "ltr", duration: 28 });
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setIndex(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  if (!images.length) return null;
  const many = images.length > 1;

  return (
    <div>
      <div className="relative overflow-hidden rounded-frame bg-cutout" aria-roledescription="carousel" aria-label={t("galleryLabel")}>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {images.map((src, i) => (
              <div
                key={src + i}
                className="relative aspect-square min-w-0 flex-[0_0_100%]"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${images.length}`}
              >
                {/* Katalog WebP kopyası (400 / 800); ilk görsel LCP: eager + yüksek öncelik */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...productImg(src)}
                  alt={i === 0 ? alt : `${alt} – ${i + 1}`}
                  sizes="(min-width: 1440px) 760px, (min-width: 1024px) 55vw, 100vw"
                  width={800}
                  height={800}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {many && (
          <>
            <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
              <button
                type="button"
                onClick={() => embla?.scrollPrev()}
                disabled={index === 0}
                aria-label={t("prevImage")}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink shadow-chip transition-[opacity,background-color] duration-300 hover:bg-paper disabled:opacity-0"
              >
                <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => embla?.scrollNext()}
                disabled={index === images.length - 1}
                aria-label={t("nextImage")}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink shadow-chip transition-[opacity,background-color] duration-300 hover:bg-paper disabled:opacity-0"
              >
                <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
            </div>
            <p className="tabular absolute bottom-4 end-4 rounded-full bg-paper/90 px-3 py-1 text-label text-ink-700" aria-live="polite">
              {index + 1} / {images.length}
            </p>
          </>
        )}
      </div>

      {many && (
        <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {images.map((src, i) => (
            <li key={src + i}>
              <button
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={t("showImage", { n: i + 1 })}
                aria-current={index === i ? "true" : undefined}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl bg-cutout outline outline-2 -outline-offset-2 transition-[outline-color] duration-300 ${
                  index === i ? "outline-ink" : "outline-transparent hover:outline-line-strong"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={productVariant(src, 400)} alt="" loading="lazy" decoding="async" width={160} height={160} className="absolute inset-0 h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
