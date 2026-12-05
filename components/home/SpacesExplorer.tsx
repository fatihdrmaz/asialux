"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { SPACES, categoryMessageKey } from "@/data/spaces";
import { getProductCountByCategory } from "@/data/products";
import { localePath } from "@/lib/paths";
import Photo from "@/components/motion/Photo";
import Hotspot from "./Hotspot";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function SpacesExplorer() {
  const t = useTranslations("home");
  const ta = useTranslations("applications");
  const tp = useTranslations("products");
  const locale = useLocale();
  const reduce = useReducedMotion();
  const isRtl = locale === "ar";
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const space = SPACES[active];

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const next = isRtl ? "ArrowLeft" : "ArrowRight";
    const prev = isRtl ? "ArrowRight" : "ArrowLeft";
    let i = active;
    if (e.key === next) i = (active + 1) % SPACES.length;
    else if (e.key === prev) i = (active - 1 + SPACES.length) % SPACES.length;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = SPACES.length - 1;
    else return;
    e.preventDefault();
    setActive(i);
    tabRefs.current[i]?.focus();
  };

  // Yeni fotoğraf okuma yönünde perde gibi açılır.
  const hidden = isRtl ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

  return (
    <section id="mekanlar" aria-labelledby="spaces-title" className="scroll-mt-24 py-20 md:py-section-lg">
      <div className="mx-auto max-w-page px-5 md:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="spaces-title" className="font-display text-display-lg font-medium lg:col-span-6" data-reveal="rise">
            {t("spacesTitle")}
          </h2>
          <p className="max-w-[48ch] text-[17px] leading-relaxed text-stone-700 text-pretty lg:col-span-5 lg:col-start-8" data-reveal="rise">
            {t("spacesLead")}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t("spacesTitle")}
          onKeyDown={onKeyDown}
          className="-mx-5 mt-10 flex gap-7 overflow-x-auto border-b border-stone-200 px-5 [scrollbar-width:none] md:mx-0 md:mt-14 md:gap-10 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {SPACES.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`${baseId}-tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative shrink-0 whitespace-nowrap pb-4 pt-1 font-display text-xl transition-colors duration-300 md:text-2xl ${
                  selected ? "text-ink" : "text-stone-600 hover:text-ink"
                }`}
              >
                {ta(s.id)}
                {selected && (
                  <motion.span
                    layoutId={reduce ? undefined : `${baseId}-underline`}
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${space.id}`}
          className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="relative lg:col-span-8">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={space.id}
                initial={reduce ? { opacity: 0 } : { clipPath: hidden }}
                animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.2 : 1, ease: EASE }}
              >
                <Photo
                  name={space.image}
                  alt={ta(space.id)}
                  width={space.width}
                  height={space.height}
                  sizes="(min-width: 1024px) 62vw, 100vw"
                >
                  {space.hotspots.map((h) => (
                    <Hotspot key={`${h.category}-${h.x}-${h.y}`} spot={h} />
                  ))}
                </Photo>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={space.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <p className="font-display text-2xl leading-snug text-pretty md:text-[1.75rem]">
                  {t(`spaceNote.${space.id}` as never)}
                </p>
                <h3 className="mt-8 text-[13px] font-medium text-stone-600">{t("spacesInThisSpace")}</h3>
                <ul className="mt-3 border-t border-stone-200">
                  {space.categories.map((c) => (
                    <li key={c} className="border-b border-stone-200">
                      <Link
                        href={localePath(locale, `/products/${c}`)}
                        className="group flex items-center justify-between gap-4 py-3.5 text-[15px] transition-colors hover:text-ink"
                      >
                        <span className="font-medium">{tp(categoryMessageKey(c) as never)}</span>
                        <span className="flex items-center gap-3 text-stone-600">
                          <span className="tabular text-[13px]">{getProductCountByCategory(c)}</span>
                          <ArrowRight
                            className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                            aria-hidden
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
