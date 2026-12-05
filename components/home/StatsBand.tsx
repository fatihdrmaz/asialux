"use client";

/**
 * Rakamlar + referans markalar bandı. Sahip iki varyant arasında seçim yapacak; seçim
 * app/[locale]/page.tsx'teki `STATS_BAND_VARIANT` sabitiyle tek satırda değişir.
 *
 * 1 "Künye": Hero ile aynı 5/7 ızgara. Solda 2×2 büyük rakam, sağda optik olarak eşitlenmiş tek renk
 *   logolar sabit ızgarada (hover'da orijinal renk) ve son hücrede "Uygulamalarımız".
 * 2 "Işık altında": Tam genişlik koyu bant; raydaki spot bant görünür olunca yanar, huzmesi sayan
 *   rakamların üstüne düşer. Altında aynı konteynerde etiket + yavaş, hover'da duran logo şeridi.
 *
 * Bağlam satırları yalnız sitede zaten yazan bilgiye dayanır (data/site.ts › STATS, kaynaklar
 * docs/design/phase-1/README.md). Doğrulanamayan satır gösterilmez.
 */
import { useEffect, useRef, useState, type Key } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/ui/reactbits/CountUp";
import LogoLoop, { type LogoItem } from "@/components/ui/reactbits/LogoLoop";
import { LightRig } from "@/components/light/LightRig";
import { useReducedMotionSafe } from "@/components/motion/hooks";
import { REFERENCE_LOGOS, STATS } from "@/data/site";
import { PRODUCT_CATEGORY_IDS } from "@/data/products";
import { localePath } from "@/lib/paths";

export type StatsBandVariant = 1 | 2;

type Logo = (typeof REFERENCE_LOGOS)[number];

function BrandLogo({ slug, name, w, h, size = 1 }: Pick<Logo, "slug" | "name" | "w" | "h"> & { size?: number }) {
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

function Figure({ stat, i, dark = false }: { stat: (typeof STATS)[number]; i: number; dark?: boolean }) {
  const t = useTranslations("stats");
  const th = useTranslations("home");
  return (
    <div className={`flex flex-col border-t pt-5 ${dark ? "border-paper/25" : "border-ink"}`}>
      <dt className={`order-2 mt-3 text-[15px] font-semibold ${dark ? "text-paper" : "text-ink"}`}>{t(stat.key)}</dt>
      <dd className="order-1 block h-[1em] overflow-hidden text-figure font-bold tabular">
        <CountUp to={stat.value} suffix="+" duration={2} delay={0.12 * i} trigger="view" />
      </dd>
      {stat.context && (
        <dd className={`order-3 mt-1 text-[14px] ${dark ? "text-paper/70" : "text-ink-600"}`}>
          {th(`statContext.${stat.key}` as never, { groups: PRODUCT_CATEGORY_IDS.length })}
        </dd>
      )}
    </div>
  );
}

function BandOne() {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <section className="container-page py-section md:py-28" aria-labelledby="home-stats">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal="soft">
          <h2 id="home-stats" className="text-headline-sm font-bold">
            {t("statsTitle")}
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10">
            {STATS.map((s, i) => (
              <Figure key={s.key} stat={s} i={i} />
            ))}
          </dl>
        </div>

        <div className="flex flex-col lg:col-span-7" data-reveal="soft" style={{ transitionDelay: "120ms" }}>
          <h2 className="text-headline-sm font-bold">{t("referencesTitle")}</h2>
          <ul className="mt-10 grid flex-1 grid-cols-2 border-s border-t border-line sm:grid-cols-3 lg:grid-cols-4 lg:grid-rows-2">
            {REFERENCE_LOGOS.map((l) => (
              <li
                key={l.slug}
                className="group/logo flex aspect-[3/2] items-center justify-center border-b border-e border-line px-4 transition-colors duration-500 hover:bg-surface lg:aspect-auto"
              >
                <BrandLogo {...l} />
              </li>
            ))}
            <li className="border-b border-e border-line">
              <Link
                href={localePath(locale, "/applications")}
                className="group flex h-full min-h-[96px] flex-col justify-between p-5 text-[15px] font-semibold transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full bg-accent text-paper transition-transform duration-500 group-hover:rotate-[-8deg]">
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </span>
                {t("applicationsLink")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// LogoLoop `logos` dizisini efekt bağımlılığında izliyor: referans sabit olmalı (yoksa sonsuz yenileme döngüsü).
const LOOP_LOGOS = REFERENCE_LOGOS.map((l) => ({ src: `/images/references/norm/${l.slug}-mono.webp`, alt: l.name, title: l.name }));
function renderLoopLogo(item: LogoItem, key: Key) {
  const alt = "alt" in item ? item.alt : undefined;
  const l = REFERENCE_LOGOS.find((b) => b.name === alt) ?? REFERENCE_LOGOS[0];
  return (
    <span key={key} className="group/logo flex h-14 items-center">
      <BrandLogo {...l} size={1.05} />
    </span>
  );
}

function BandTwo() {
  const t = useTranslations("home");
  const locale = useLocale();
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
    <section aria-labelledby="home-stats">
      <div ref={ref} className="relative isolate overflow-hidden bg-ink text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/spaces/restaurant-1400.webp"
          srcSet="/images/spaces/restaurant-800.webp 800w, /images/spaces/restaurant-1400.webp 1400w"
          sizes="100vw"
          alt=""
          loading="lazy"
          className={`absolute inset-0 -z-10 h-full w-full object-cover saturate-[0.6] transition-opacity duration-[1600ms] ease-out ${on ? "opacity-30" : "opacity-10"}`}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 transition-opacity duration-[1600ms]"
          style={{ opacity: on ? 1 : 0, background: "linear-gradient(to top, rgb(var(--light) / 0.14), rgb(var(--light) / 0) 55%)" }}
        />

        <div className="container-page relative pb-16 pt-40 md:pb-24 md:pt-48">
          <LightRig
            onDark
            on={on}
            flip={locale === "ar"}
            className="-top-[2%] start-[2%] w-[300px] sm:w-[380px] md:start-[18%] md:w-[460px]"
            beamLength="230%"
            beamWidth="92%"
          />
          <h2 id="home-stats" className="relative max-w-[18ch] text-headline font-bold">
            {t("statsTitle")}
          </h2>
          <dl className="relative mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Figure key={s.key} stat={s} i={i} dark />
            ))}
          </dl>
        </div>
      </div>

      <div className="container-page grid grid-cols-1 items-center gap-8 py-14 lg:grid-cols-12 lg:py-16">
        <h2 className="text-headline-sm font-bold lg:col-span-3">{t("referencesTitle")}</h2>
        <div className="min-w-0 overflow-hidden lg:col-span-9">
          <LogoLoop
            logos={LOOP_LOGOS}
            speed={22}
            gap={72}
            logoHeight={56}
            direction={locale === "ar" ? "right" : "left"}
            pauseOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel={t("referencesTitle")}
            renderItem={renderLoopLogo}
          />
        </div>
      </div>
    </section>
  );
}

export default function StatsBand({ variant = 2 }: { variant?: StatsBandVariant }) {
  return variant === 1 ? <BandOne /> : <BandTwo />;
}
