"use client";

/**
 * YÖN A + ışık — A1 / A2 varyantları ve ince dokunuşlar.
 *
 * A1: Ray spot video çerçevesinin üst kenarındaki rayda; huzme sola, çerçeveye ve başlığa düşer.
 *     Işık kapalıyken video loş, açılınca aydınlanır.
 * A2: Ray spot başlığın üstündeki rayda; huzme başlığa düşer. Işık kapalıyken başlık gri, açılınca netleşir.
 *     Video çerçevesi A'daki gibi kalır.
 *
 * İnce dokunuşlar (React Bits): BlurText başlık girişi, Magnet hap düğmeler, SpotlightCard + Magnet eğimli
 * ürün kartı, CountUp rakamlar, LogoLoop referans şeridi. Kendi yazdıklarımız: iki aşamalı ışık yanması
 * (kategori karoları), yumuşak reveal (bulanıklıktan netliğe), ataletli proje şeridi.
 */
import { useCallback, useEffect, useRef, useState, type Key } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, Search, X } from "lucide-react";
import { localePath } from "@/lib/paths";
import BlurText from "@/components/ui/reactbits/BlurText";
import CountUp from "@/components/ui/reactbits/CountUp";
import Magnet from "@/components/ui/reactbits/Magnet";
import SpotlightCard from "@/components/ui/reactbits/SpotlightCard";
import LogoLoop, { type LogoItem } from "@/components/ui/reactbits/LogoLoop";
import { CATEGORIES, CONTACT, CUTOUT_BG, NAV, PROJECTS, STATS, TOTAL_PRODUCTS } from "./data";
import { LoopVideo, useReducedMotionSafe, useScrolled } from "./shared";
import { LightRig, LightSwitch } from "./LightRig";
import { FooterA } from "./DirectionA";
import { BandOne, BandTwo } from "./StatsBand";

export type AVariant = "a1" | "a2";

const INK = "#0f1115";

/* ------------------------------------------------------------------ header */

function HeaderPlus() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-500 ${scrolled ? "shadow-[0_1px_0_#e6e8ec]" : ""}`}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-8 px-5 md:px-10">
        <Link href={localePath(locale, "/")} className="shrink-0" aria-label="Asialux">
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} priority className="h-8 w-auto" />
        </Link>
        <nav className="hidden flex-1 justify-center lg:flex" aria-label="Ana menü">
          <ul className="flex items-center gap-1 rounded-full bg-[#f4f5f7] p-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={localePath(locale, n.href)}
                  className="block rounded-full px-4 py-2 text-[14px] font-medium text-[#3b404a] transition-[background-color,color,box-shadow] duration-300 hover:bg-white hover:text-[#0f1115] hover:shadow-[0_1px_2px_rgba(15,17,21,0.06)]"
                >
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Link
            href={localePath(locale, "/products/search")}
            className="hidden items-center gap-2 rounded-full border border-[#e6e8ec] px-4 py-2.5 text-[14px] text-[#5b616e] transition-colors hover:border-[#0f1115] md:flex"
          >
            <Search className="h-4 w-4" aria-hidden />
            Ürün kodu ara
          </Link>
          <div className="hidden sm:block">
            <Magnet padding={40} magnetStrength={4} maxOffset={8}>
              <a href={CONTACT.whatsapp} className="block whitespace-nowrap rounded-full bg-[#0f1115] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2f38]">
                Teklif alın
              </a>
            </Magnet>
          </div>
          <button type="button" className="rounded-full p-2.5 lg:hidden" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-[#e6e8ec] bg-white px-5 pb-8 pt-4 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={localePath(locale, n.href)} className="block border-b border-[#eef0f3] py-4 text-2xl font-semibold tracking-tight">
              {t(n.key)}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

/* -------------------------------------------------------------------- hero */

function useLight() {
  const reduce = useReducedMotionSafe();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduce) {
      setOn(true);
      return;
    }
    const id = window.setTimeout(() => setOn(true), 900);
    return () => window.clearTimeout(id);
  }, [reduce]);
  return [on, setOn] as const;
}

const HEADLINE = "Işığı mimariyle birlikte tasarlayın.";
const HEADLINE_LINES = ["Işığı mimariyle", "birlikte", "tasarlayın."];

function HeroText({ variant, on, setOn }: { variant: AVariant; on: boolean; setOn: (v: boolean) => void }) {
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  return (
    <>
      <h1
        className="text-[clamp(2.75rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] transition-colors duration-[1200ms] ease-out"
        style={{ color: variant === "a2" && !on ? "#868c96" : INK }}
      >
        {reduce ? (
          HEADLINE_LINES.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))
        ) : (
          <>
            <span className="sr-only">{HEADLINE}</span>
            {HEADLINE_LINES.map((l, i) => (
              <span key={l} className="block" aria-hidden>
                <BlurText text={l} animateBy="words" direction="bottom" trigger="load" delay={90} stepDuration={0.45 + i * 0.08} blur={12} distance={22} />
              </span>
            ))}
          </>
        )}
      </h1>
      <p className="fade-up mt-7 max-w-[44ch] text-pretty text-[17px] leading-relaxed text-[#5b616e]" style={{ animationDelay: "0.45s" }}>
        Ray spottan sarkıta, sıva altından dış mekâna {TOTAL_PRODUCTS} armatür. Projeniz için doğru ışığı teknik ekibimizle birlikte seçin.
      </p>
      <div className="fade-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-4" style={{ animationDelay: "0.55s" }}>
        <Magnet padding={60} magnetStrength={3} maxOffset={10}>
          <Link
            href={localePath(locale, "/products")}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0f1115] py-2 pe-2 ps-6 text-[15px] font-medium text-white transition-colors hover:bg-[#2a2f38]"
          >
            Ürünleri keşfedin
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#019ee2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:rotate-[-8deg]">
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            </span>
          </Link>
        </Magnet>
        <LightSwitch on={on} onChange={setOn} />
      </div>
      <dl className="fade-up mt-12 grid max-w-md grid-cols-3 border-t border-[#e6e8ec] pt-6" style={{ animationDelay: "0.65s" }}>
        {[
          [TOTAL_PRODUCTS, "", "ürün"],
          [12, "", "ürün grubu"],
          [50, "+", "ülke"],
        ].map(([v, suf, l]) => (
          <div key={l as string}>
            <dt className="sr-only">{l}</dt>
            <dd className="block h-[34px] overflow-hidden text-[28px] font-semibold leading-[34px] tabular-nums tracking-[-0.02em]">
              <CountUp to={v as number} suffix={suf as string} duration={1.6} delay={0.6} trigger="load" />
            </dd>
            <p className="text-[13px] text-[#5b616e]">{l}</p>
          </div>
        ))}
      </dl>
    </>
  );
}

function ProductCard() {
  const locale = useLocale();
  return (
    <Magnet padding={50} magnetStrength={6} maxOffset={10} tilt={5}>
      <SpotlightCard theme="light" spotlightColor="#ffb85c" intensity={0.55} spotlightSize={220} borderGlow={0.5} className="!rounded-[22px] !p-0">
        <Link href={localePath(locale, "/products/ray-spot/mr-1001")} className="group flex items-center gap-4 p-3 pe-6">
          <span className="relative block h-20 w-20 overflow-hidden rounded-2xl" style={{ background: CUTOUT_BG }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/categories/web/ray-spot.webp" alt="" className="h-full w-full object-cover mix-blend-multiply" />
          </span>
          <span>
            <span className="block text-[15px] font-semibold">LUCA · MR 1001</span>
            <span className="block text-[13px] text-[#5b616e]">Ray spot · 20–27 W</span>
          </span>
          <ArrowUpRight className="ms-2 h-5 w-5 text-[#5b616e] transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#019ee2]" aria-hidden />
        </Link>
      </SpotlightCard>
    </Magnet>
  );
}

function HeroPlus({ variant }: { variant: AVariant }) {
  const reduce = useReducedMotionSafe();
  const [on, setOn] = useLight();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const beamScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  const frame = (
    <div className="stage-in relative aspect-[4/3.2] overflow-hidden rounded-[32px] bg-[#e9ebee]">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: videoScale }}>
        <LoopVideo
          src="/media/hero-light.mp4"
          poster="/media/hero-light-poster.webp"
          className={`h-full w-full object-cover transition-[filter] duration-[1400ms] ease-out ${
            variant === "a1" && !on ? "brightness-[0.55] saturate-[0.7]" : ""
          }`}
        />
      </motion.div>
    </div>
  );

  return (
    <section ref={ref} className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-[104px] md:px-10 md:pb-24 md:pt-[120px]" aria-label="Giriş">
      {/* ışığın düştüğü yerde sıcak havuz */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-[1400ms]"
        style={{
          opacity: on ? 1 : 0,
          background:
            variant === "a1"
              ? "radial-gradient(42% 46% at 42% 40%, rgba(255,214,160,0.32), rgba(255,226,190,0) 70%)"
              : "radial-gradient(38% 40% at 22% 42%, rgba(255,214,160,0.38), rgba(255,226,190,0) 70%)",
        }}
      />
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={`relative lg:col-span-5 lg:pb-6 ${variant === "a2" ? "pt-[128px] sm:pt-[160px] lg:pt-[196px]" : ""}`}>
          {variant === "a2" && (
            <LightRig
              on={on}
              className="-start-[34%] -top-[6%] w-[118%] sm:-start-[26%] sm:w-[92%] lg:-start-[30%] lg:-top-[2%] lg:w-[88%]"
              beamLength="170%"
              beamWidth="96%"
              beamScale={reduce ? undefined : beamScale}
            />
          )}
          <div className="relative">
            <HeroText variant={variant} on={on} setOn={setOn} />
          </div>
        </div>

        <div className={`relative lg:col-span-7 ${variant === "a1" ? "pt-[30%] sm:pt-[24%] lg:pt-[150px]" : ""}`}>
          {frame}
          {variant === "a1" && (
            <LightRig
              on={on}
              flip
              className="start-[2%] top-0 w-[62%] sm:w-[48%] lg:-start-[14%] lg:w-[54%]"
              beamLength="210%"
              beamWidth="78%"
              beamScale={reduce ? undefined : beamScale}
            />
          )}
          <motion.div style={reduce ? undefined : { y: cardY }} className="fade-up absolute -bottom-8 start-4 z-30 md:start-[-36px]">
            <ProductCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- categories */

/** Rafine "ışık yanması": önce çekirdek (hızlı), ardından ortam ışığı (yavaş) ve sıcak gölge. */
function GlowTile({ href, img, name, count, glow = "50% 38%" }: { href: string; img: string; name: string; count: number; glow?: string }) {
  return (
    <Link href={href} className="group block">
      <div className="relative isolate overflow-hidden rounded-[22px]" style={{ background: CUTOUT_BG }}>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity delay-100 duration-[1300ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: `radial-gradient(75% 70% at ${glow}, rgba(255,218,168,0.55), rgba(255,232,205,0) 72%)` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 scale-75 opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
          style={{ background: `radial-gradient(26% 24% at ${glow}, rgba(255,184,92,0.85), rgba(255,200,130,0) 70%)` }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt=""
          loading="lazy"
          decoding="async"
          width={640}
          height={480}
          className="relative aspect-[4/3] w-full object-cover mix-blend-multiply transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
        />
        <span className="absolute bottom-3 end-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#0f1115] opacity-0 shadow-[0_6px_16px_-8px_rgba(15,17,21,0.4)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{name}</h3>
        <span className="text-[13px] tabular-nums text-[#5b616e]">{count}</span>
      </div>
    </Link>
  );
}

function CategoriesPlus() {
  const t = useTranslations("products");
  const locale = useLocale();
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28" aria-labelledby="ap-cat">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="ap-cat" className="max-w-[16ch] text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]" data-reveal="soft">
          Her mekân için bir ürün grubu.
        </h2>
        <Magnet padding={30} magnetStrength={4} maxOffset={6}>
          <Link href={localePath(locale, "/products")} className="group inline-flex items-center gap-2 rounded-full border border-[#e6e8ec] px-5 py-3 text-[14px] font-medium transition-colors hover:border-[#0f1115]">
            Tüm ürünler
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden />
          </Link>
        </Magnet>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} data-reveal="soft" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
            <GlowTile href={localePath(locale, `/products/${c.id}`)} img={c.img} name={t(c.key as never)} count={c.count} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- projects */

function ProjectsPlus() {
  const ta = useTranslations("applications");
  const locale = useLocale();
  const [ref, embla] = useEmblaCarousel({ align: "start", dragFree: true, duration: 30, containScroll: "trimSnaps", direction: locale === "ar" ? "rtl" : "ltr" });
  const [progress, setProgress] = useState(0);
  const onScroll = useCallback(() => embla && setProgress(Math.max(0, Math.min(1, embla.scrollProgress()))), [embla]);
  useEffect(() => {
    if (!embla) return;
    onScroll();
    embla.on("scroll", onScroll).on("reInit", onScroll);
  }, [embla, onScroll]);

  return (
    <section className="bg-[#f4f5f7] py-20 md:py-28" aria-labelledby="ap-proj">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <div data-reveal="soft">
          <h2 id="ap-proj" className="text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">Uygulamalardan</h2>
          <p className="mt-3 max-w-[48ch] text-[17px] text-[#5b616e]">Konuttan üretim tesisine, ışığın mekânla kurduğu ilişki. Sürükleyin.</p>
        </div>
        <div className="flex gap-2">
          {[
            { label: "Önceki", Icon: ChevronLeft, fn: () => embla?.scrollPrev() },
            { label: "Sonraki", Icon: ChevronRight, fn: () => embla?.scrollNext() },
          ].map(({ label, Icon, fn }) => (
            <Magnet key={label} padding={24} magnetStrength={3} maxOffset={6}>
              <button type="button" onClick={fn} aria-label={label} className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0f1115] hover:text-white">
                <Icon className="h-5 w-5 rtl:-scale-x-100" />
              </button>
            </Magnet>
          ))}
        </div>
      </div>
      <div className="mt-12 cursor-grab overflow-hidden ps-5 active:cursor-grabbing md:ps-10 xl:ps-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]" ref={ref}>
        <div className="flex gap-5">
          {PROJECTS.map((p) => (
            <Link key={p.id} href={localePath(locale, `/products/${p.cat}`)} className="group relative min-w-0 flex-[0_0_82%] overflow-hidden rounded-[28px] sm:flex-[0_0_56%] lg:flex-[0_0_40%]" draggable={false}>
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/spaces/${p.img}-800.webp`}
                  srcSet={`/images/spaces/${p.img}-800.webp 800w, /images/spaces/${p.img}-1400.webp 1400w`}
                  sizes="(min-width:1024px) 40vw, 82vw"
                  alt={ta(p.id)}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between text-white">
                  <span className="text-[22px] font-semibold tracking-[-0.02em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">{ta(p.id)}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors duration-500 group-hover:bg-[#019ee2]">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          ))}
          <div className="w-5 shrink-0 md:w-10" aria-hidden />
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1440px] px-5 md:px-10">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#e1e4e9]">
          <div className="h-full origin-left bg-[#0f1115] transition-transform duration-150 rtl:origin-right" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ stats + refs */

function StatsPlus() {
  const t = useTranslations("stats");
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24" aria-label="Rakamlarla Asialux">
      <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {STATS.map((s, i) => {
          const n = parseInt(s.value, 10);
          return (
            <div key={s.key} className={`${i > 0 ? "lg:border-s lg:border-[#e6e8ec] lg:ps-8" : ""}`} data-reveal="soft" style={{ transitionDelay: `${i * 80}ms` }}>
              <dd className="block h-[1em] overflow-hidden text-[clamp(2.75rem,5vw,4.5rem)] font-bold tabular-nums leading-none tracking-[-0.04em]">
                <CountUp to={n} suffix="+" duration={2} delay={0.1 * i} trigger="view" />
              </dd>
              <dt className="mt-3 text-[15px] text-[#5b616e]">{t(s.key)}</dt>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

const REFERENCES = [
  { name: "Avec", logo: "/images/references/avec.png" },
  { name: "Bambi", logo: "/images/references/bambi.jpg" },
  { name: "Bluemint", logo: "/images/references/bluemint.png" },
  { name: "Chamada Hotels", logo: "/images/references/chamada_hotels.png" },
  { name: "Giovanni Gentile", logo: "/images/references/giovanni%20gentile.png" },
  { name: "Gratis", logo: "/images/references/gratis.png" },
  { name: "Kronotrop", logo: "/images/references/kronotrop.jpeg" },
];

// LogoLoop için sabit referanslar (efekt bağımlılığı; her render'da yeni dizi döngüye sokar).
const REF_LOOP = REFERENCES.map((r) => ({ src: r.logo, alt: r.name, title: r.name }));
function renderRefLogo(item: LogoItem, key: Key) {
  const src = "src" in item ? item.src : "";
  const alt = "alt" in item ? item.alt ?? "" : "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={key}
      src={src}
      alt={alt}
      className="h-11 w-auto max-w-[140px] object-contain mix-blend-multiply opacity-70 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0"
      loading="lazy"
    />
  );
}

function ReferencesPlus() {
  return (
    <section className="border-y border-[#eef0f3] py-14" aria-labelledby="ap-ref">
      <div className="mx-auto mb-8 max-w-[1440px] px-5 md:px-10">
        <h2 id="ap-ref" className="text-[15px] font-medium text-[#5b616e]">Birlikte çalıştığımız markalar</h2>
      </div>
      <LogoLoop
        logos={REF_LOOP}
        speed={36}
        gap={72}
        logoHeight={44}
        pauseOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Referans markalar"
        renderItem={renderRefLogo}
      />
    </section>
  );
}

function ContactPlus() {
  return (
    <section className="px-5 pb-20 pt-16 md:px-10" aria-labelledby="ap-cta">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#0f1115] px-6 py-16 text-white md:px-16 md:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/spaces/lobby-800.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1115] via-[#0f1115]/80 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative max-w-xl" data-reveal="soft">
          <h2 id="ap-cta" className="text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">Projeniz için teklif alın.</h2>
          <p className="mt-4 text-pretty text-[17px] text-white/75">Ürün, adet ve mekân bilgisini paylaşın; teknik ekibimiz size dönüş yapsın.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnet padding={40} magnetStrength={4} maxOffset={8}>
              <a href={CONTACT.whatsapp} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-[#0f1115] transition-colors hover:bg-[#e9ebee]">
                WhatsApp ile yazın
              </a>
            </Magnet>
            <a href={CONTACT.phoneHref} className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-white">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- page */

export default function DirectionAPlus({ fontClass, variant, band }: { fontClass: string; variant: AVariant; band?: 1 | 2 }) {
  return (
    <div className={`${fontClass} min-h-screen overflow-x-clip bg-white [font-family:var(--font-pa),system-ui,sans-serif]`} style={{ color: INK }}>
      <HeaderPlus />
      <main>
        <HeroPlus variant={variant} />
        <CategoriesPlus />
        <ProjectsPlus />
        {band === 1 ? (
          <BandOne />
        ) : band === 2 ? (
          <BandTwo />
        ) : (
          <>
            <StatsPlus />
            <ReferencesPlus />
          </>
        )}
        <ContactPlus />
      </main>
      <FooterA />
    </div>
  );
}
