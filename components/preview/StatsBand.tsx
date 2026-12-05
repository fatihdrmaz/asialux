"use client";

/**
 * A2 — rakamlar + referans markalar bandı, iki varyant (?band=1 | ?band=2).
 *
 * 1 "Künye": Hero ile aynı 5/7 ızgara. Solda 2×2 büyük rakam (mürekkep üst çizgi, etiket, kısa bağlam),
 *   sağda optik olarak eşitlenmiş tek renk logolar sabit ızgarada; hover'da orijinal renk.
 * 2 "Işık altında": Tam genişlik koyu proje bandı; raydaki spot bant görünür olunca yanar, huzmesi
 *   rakamların üstüne düşer, rakamlar sayar. Altında aynı konteynerde etiket + yavaş, hover'da duran
 *   logo şeridi (kenarlar soluyor).
 *
 * Rakamlar ve etiketler sahibin metinleriyle aynı (50+ / 1000+ / 20+ / 500+).
 */
import { useRef, useState, useEffect, type Key } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/ui/reactbits/CountUp";
import LogoLoop, { type LogoItem } from "@/components/ui/reactbits/LogoLoop";
import { localePath } from "@/lib/paths";
import { STATS } from "./data";
import { BRAND_LOGOS } from "./logos";
import { LightRig } from "./LightRig";
import { useReducedMotionSafe } from "./shared";

/** Rakamın yanında kısa, doğrulanabilir bağlam (sitede zaten bulunan bilgiler). */
const CONTEXT: Record<(typeof STATS)[number]["key"], string> = {
  countries: "İstanbul'dan ihracat",
  projects: "Konuttan üretim tesisine",
  years: "2005'ten bu yana",
  products: "12 ürün grubunda",
};

function Logo({ slug, name, w, h, size = 1 }: { slug: string; name: string; w: number; h: number; size?: number }) {
  const W = Math.round(w * size);
  const H = Math.round(h * size);
  return (
    <span className="relative inline-block" style={{ width: W, height: H }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/references/norm/${slug}-mono.webp`}
        alt={name}
        width={W}
        height={H}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-out group-hover/logo:opacity-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/references/norm/${slug}-color.webp`}
        alt=""
        aria-hidden
        width={W}
        height={H}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 ease-out group-hover/logo:opacity-100"
      />
    </span>
  );
}

function Figure({ k, value, i, dark = false }: { k: (typeof STATS)[number]["key"]; value: string; i: number; dark?: boolean }) {
  const t = useTranslations("stats");
  const n = parseInt(value, 10);
  return (
    <div className={`flex flex-col border-t pt-5 ${dark ? "border-white/25" : "border-[#0f1115]"}`}>
      <dt className={`order-2 mt-3 text-[15px] font-semibold ${dark ? "text-white" : "text-[#0f1115]"}`}>{t(k)}</dt>
      <dd className="order-1 block h-[1em] overflow-hidden text-[clamp(3rem,5.4vw,5.25rem)] font-bold tabular-nums leading-none tracking-[-0.045em]">
        <CountUp to={n} suffix="+" duration={2} delay={0.12 * i} trigger="view" />
      </dd>
      <dd className={`order-3 mt-1 text-[14px] ${dark ? "text-white/65" : "text-[#5b616e]"}`}>{CONTEXT[k]}</dd>
    </div>
  );
}

/* --------------------------------------------------------------- band 1 */

export function BandOne() {
  const locale = useLocale();
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28" aria-label="Rakamlar ve referanslar">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal="soft">
          <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">Rakamlarla Asialux</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10">
            {STATS.map((s, i) => (
              <Figure key={s.key} k={s.key} value={s.value} i={i} />
            ))}
          </dl>
        </div>

        <div className="flex flex-col lg:col-span-7" data-reveal="soft" style={{ transitionDelay: "120ms" }}>
          <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">Birlikte çalıştığımız markalar</h2>
          <ul className="mt-10 grid flex-1 grid-cols-2 border-s border-t border-[#e6e8ec] sm:grid-cols-3 lg:grid-cols-4 lg:grid-rows-2">
            {BRAND_LOGOS.map((l) => (
              <li key={l.slug} className="group/logo flex aspect-[3/2] items-center justify-center lg:aspect-auto border-b border-e border-[#e6e8ec] px-4 transition-colors duration-500 hover:bg-[#f7f8f9]">
                <Logo {...l} />
              </li>
            ))}
            <li className="border-b border-e border-[#e6e8ec]">
              <Link
                href={localePath(locale, "/applications")}
                className="group flex h-full min-h-[96px] flex-col justify-between p-5 text-[15px] font-semibold transition-colors duration-500 hover:bg-[#0f1115] hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full bg-[#019ee2] text-white transition-transform duration-500 group-hover:rotate-[-8deg]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
                Uygulamalarımız
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- band 2 */

// LogoLoop `logos` dizisini efekt bağımlılığında izliyor: referans sabit olmalı (yoksa sonsuz yenileme döngüsü).
const LOOP_LOGOS = BRAND_LOGOS.map((l) => ({ src: `/images/references/norm/${l.slug}-mono.webp`, alt: l.name, title: l.name }));
function renderLoopLogo(item: LogoItem, key: Key) {
  const alt = "alt" in item ? item.alt : undefined;
  const l = BRAND_LOGOS.find((b) => b.name === alt) ?? BRAND_LOGOS[0];
  return (
    <span key={key} className="group/logo flex h-14 items-center">
      <Logo {...l} size={1.05} />
    </span>
  );
}

export function BandTwo() {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduce) setOn(true);
    else if (inView) {
      const id = window.setTimeout(() => setOn(true), 250);
      return () => window.clearTimeout(id);
    }
  }, [inView, reduce]);

  return (
    <section aria-label="Rakamlar ve referanslar">
      <div ref={ref} className="relative isolate overflow-hidden bg-[#0f1115] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/spaces/restaurant-1400.webp"
          srcSet="/images/spaces/restaurant-800.webp 800w, /images/spaces/restaurant-1400.webp 1400w"
          sizes="100vw"
          alt=""
          loading="lazy"
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-[opacity,filter] duration-[1600ms] ease-out ${on ? "opacity-30" : "opacity-10"} saturate-[0.6]`}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0f1115]/40 via-[#0f1115]/70 to-[#0f1115]" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 transition-opacity duration-[1600ms]"
          style={{ opacity: on ? 1 : 0, background: "linear-gradient(to top, rgba(255,196,120,0.14), rgba(255,196,120,0) 55%)" }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48">
          <LightRig onDark on={on} className="-top-[2%] start-[2%] w-[300px] sm:w-[380px] md:start-[18%] md:w-[460px]" beamLength="230%" beamWidth="92%" />
          <h2 className="relative max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            Rakamlarla Asialux
          </h2>
          <dl className="relative mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Figure key={s.key} k={s.key} value={s.value} i={i} dark />
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-14 md:px-10 lg:grid-cols-12 lg:py-16">
        <h2 className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-bold leading-[1.1] tracking-[-0.02em] lg:col-span-3">Birlikte çalıştığımız markalar</h2>
        <div className="min-w-0 overflow-hidden lg:col-span-9">
          <LogoLoop
            logos={LOOP_LOGOS}
            speed={22}
            gap={72}
            logoHeight={56}
            pauseOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Birlikte çalıştığımız markalar"
            renderItem={renderLoopLogo}
          />
        </div>
      </div>
    </section>
  );
}
