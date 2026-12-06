"use client";

/**
 * Sertifikalar (A2): belge karoları kesit zemininde, tıklayınca büyük görünüm (diyalog; Esc, odak tuzağı,
 * önceki / sonraki). Belgeler kardeş üretim firmasının unvanını taşıyabilir (sahip onayı, 2026-12-05);
 * sitede Masialux adının görünebildiği tek yer burasıdır.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { setScrollLock } from "@/components/motion/hooks";

const CERTIFICATES_PATH = "/images/certificates";

/** Etiket dilden bağımsız (standart / belge adı) */
const CERTIFICATES: { file: string; label: string }[] = [
  { file: "ce-1-725x1024-1.webp", label: "CE" },
  { file: "ce-2-725x1024-1.webp", label: "CE" },
  { file: "iso-725x1024-1.webp", label: "ISO" },
  { file: "iso-9001-aydinlatma-1-746x1024-1.webp", label: "ISO 9001" },
  { file: "original-certificate-1-1-724x1024-1.webp", label: "Original Certificate" },
  { file: "original-certificate-1-2-724x1024-1.webp", label: "Original Certificate" },
  { file: "interior-applique-1-724x1024-1.webp", label: "Interior Applique" },
  { file: "pendant-1-724x1024-1.webp", label: "Pendant" },
  { file: "recessed-1-724x1024-1.webp", label: "Recessed" },
  { file: "surface-mounted-1-724x1024-1.webp", label: "Surface Mounted" },
  { file: "track-spot-1-724x1024-1.webp", label: "Track Spot" },
];

export default function Certificates() {
  const t = useTranslations("certificates");
  const ta = useTranslations("applications");
  const locale = useLocale();
  const rtl = locale === "ar";
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + CERTIFICATES.length) % CERTIFICATES.length)), []);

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
    <section className="container-page py-section md:py-28" id="certificates" aria-labelledby="certificates-title">
      <div className="max-w-2xl">
        <h2 id="certificates-title" className="text-headline font-bold">
          {t("title")}
        </h2>
        <p className="mt-3 text-pretty text-body text-ink-600">{t("subtitle")}</p>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4 xl:grid-cols-6">
        {CERTIFICATES.map((c, i) => (
          <li key={c.file}>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setOpen(i);
              }}
              className="group block w-full text-start"
              aria-label={t("open", { name: c.label })}
            >
              <span className="relative block overflow-hidden rounded-tile bg-cutout p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CERTIFICATES_PATH}/${c.file}`}
                  alt=""
                  width={362}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[724/1024] w-full rounded-md bg-paper object-contain shadow-chip transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden />
                </span>
              </span>
              <span className="mt-3 block text-ui-sm font-medium" dir="ltr">
                {c.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={CERTIFICATES[open].label} className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/90 p-4 md:p-10">
          <button type="button" onClick={close} aria-label={ta("close")} className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <X className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => step(rtl ? 1 : -1)} aria-label={ta("prev")} className="absolute start-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${CERTIFICATES_PATH}/${CERTIFICATES[open].file}`} alt={CERTIFICATES[open].label} className="max-h-full max-w-full rounded-md bg-paper object-contain" />
          <button type="button" onClick={() => step(rtl ? -1 : 1)} aria-label={ta("next")} className="absolute end-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20">
            <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}
