"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface ProductImageGalleryProps {
  images: string[];
  alt: string;
}

/**
 * Ürün galerisi: kaydırılabilir (Embla; dokunmatikte parmakla, masaüstünde oklar/küçük resimler).
 * Ürün fotoğrafları beyaz zeminli olduğu için taş zemin üzerinde multiply ile oturtulur.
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
      <div className="relative bg-stone-100" aria-roledescription="carousel" aria-label={t("galleryLabel")}>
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
                <Image
                  src={src}
                  alt={i === 0 ? alt : `${alt} – ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  priority={i === 0}
                  className="object-cover mix-blend-multiply"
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
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-[0_6px_18px_-8px_rgba(28,26,24,0.5)] transition-opacity duration-300 disabled:opacity-0"
              >
                <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => embla?.scrollNext()}
                disabled={index === images.length - 1}
                aria-label={t("nextImage")}
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-[0_6px_18px_-8px_rgba(28,26,24,0.5)] transition-opacity duration-300 disabled:opacity-0"
              >
                <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
              </button>
            </div>
            <p className="tabular absolute bottom-3 end-4 text-[12px] text-stone-600" aria-live="polite">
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
                className={`relative block aspect-square w-full bg-stone-100 outline outline-1 -outline-offset-1 transition-[outline-color] duration-300 ${
                  index === i ? "outline-ink" : "outline-transparent hover:outline-stone-300"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" width={160} height={160} className="absolute inset-0 h-full w-full object-cover mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
