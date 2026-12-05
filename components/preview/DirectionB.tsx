"use client";

/**
 * YÖN B — "Sinema"
 * Tam ekran koyu video hero (yalnız hero koyu), ardından beyaz sayfa.
 * Geologica ince kesimler (200/300) büyük ölçekte; ince çizgi düğmeler.
 * İmleç ışığı (hero'da fareyi izleyen sıcak hale), kelime kelime aydınlanan cümle,
 * dikey kaydırmayla yatay ilerleyen ürün kesitleri şeridi, tam genişlik proje kaydırıcısı.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { localePath } from "@/lib/paths";
import { CATEGORIES, CONTACT, NAV, PROJECTS, STATS, TOTAL_PRODUCTS } from "./data";
import { LightTile, LoopVideo, RiseLines, useScrolled, useReducedMotionSafe } from "./shared";

function HeaderB() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const scrolled = useScrolled(window_h());
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
        solid ? "bg-white text-[#111] shadow-[0_1px_0_#ececec]" : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-12">
        <Link href={localePath(locale, "/")} aria-label="Asialux" className="relative h-8 w-[186px] shrink-0">
          <Image src="/images/logo-negative.webp" alt="" width={405} height={70} priority className={`absolute inset-0 h-8 w-auto transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`} />
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} priority className={`absolute inset-0 h-8 w-auto transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`} />
        </Link>
        <nav className="hidden lg:block" aria-label="Ana menü">
          <ul className="flex items-center gap-10">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={localePath(locale, n.href)} className="text-[14px] font-light tracking-[0.02em] opacity-90 transition-opacity hover:opacity-100">
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={CONTACT.whatsapp}
            className={`hidden rounded-full border px-5 py-2 text-[13px] font-normal tracking-[0.02em] transition-colors sm:block ${
              solid ? "border-[#111] hover:bg-[#111] hover:text-white" : "border-white/60 hover:bg-white hover:text-[#111]"
            }`}
          >
            Teklif alın
          </a>
          <button type="button" className="p-2 lg:hidden" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="bg-white px-5 pb-8 text-[#111] lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={localePath(locale, n.href)} className="block border-b border-[#eee] py-4 text-3xl font-extralight">
              {t(n.key)}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

// Header, hero geçilince katılaşır (SSR'da 600).
function window_h() {
  return typeof window === "undefined" ? 600 : Math.max(400, window.innerHeight - 90);
}

function HeroB() {
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.62);
  const my = useMotionValue(0.38);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const bg = useTransform([sx, sy] as MotionValue<number>[], ([x, y]: number[]) =>
    `radial-gradient(520px 420px at ${x * 100}% ${y * 100}%, rgba(255,206,140,0.28), rgba(255,206,140,0) 70%)`
  );
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#0d0d0d] text-white"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
    >
      <LoopVideo src="/media/hero-dark.mp4" poster="/media/hero-dark-poster.webp" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,0)_55%,rgba(0,0,0,0.7)_100%)]" />
      {!reduce && <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: bg }} />}

      <motion.div style={reduce ? undefined : { y: titleY, opacity: fade }} className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-14 md:px-12 md:pb-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(3.25rem,9vw,8.5rem)] font-extralight leading-[0.92] tracking-[-0.04em] lg:col-span-8">
            <RiseLines lines={["Işığın", "mimarisi."]} delay={0.15} />
          </h1>
          <div className="fade-up lg:col-span-4 lg:pb-4" style={{ animationDelay: "0.6s" }}>
            <p className="max-w-[38ch] text-pretty text-[16px] font-light leading-relaxed text-white/80">
              Otel lobisinden restorana, ofisten konuta; {TOTAL_PRODUCTS} armatürle mekânın karakterini ışıkla kuruyoruz.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={localePath(locale, "/products")} className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[14px] text-[#111] transition-colors hover:bg-[#e8e8e8]">
                Ürünleri keşfedin
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden />
              </Link>
              <Link href={localePath(locale, "/applications")} className="inline-flex items-center rounded-full border border-white/50 px-6 py-3 text-[14px] transition-colors hover:border-white">
                Projeler
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
      <div className="absolute bottom-6 start-1/2 hidden h-12 w-px -translate-x-1/2 overflow-hidden bg-white/20 md:block" aria-hidden>
        <span className="block h-1/2 w-px animate-[scroll-cue_2.2s_cubic-bezier(0.16,1,0.3,1)_infinite] bg-white motion-reduce:animate-none" />
      </div>
    </section>
  );
}

const STATEMENT =
  "Ray spottan sarkıta, sıva altından dış mekâna; on iki ürün grubunda her mekân için ölçülü, sessiz ve uzun ömürlü ışık.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity: o }} className="inline-block pe-[0.25em]">
      {word}
    </motion.span>
  );
}

function StatementB() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-12 md:py-40">
      <p ref={ref} className="max-w-[24ch] text-[clamp(1.9rem,4.4vw,4.1rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#111]">
        {reduce
          ? STATEMENT
          : words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
      </p>
    </section>
  );
}

function CategoryReelB() {
  const t = useTranslations("products");
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [pin, setPin] = useState(false);

  useEffect(() => {
    const measure = () => {
      const ok = !reduce && window.innerWidth >= 768;
      setPin(ok);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const isRtl = locale === "ar";
  const x = useTransform(scrollYProgress, [0, 1], [0, isRtl ? dist : -dist]);

  const cards = CATEGORIES.map((c) => (
    <div key={c.id} className="w-[72vw] shrink-0 sm:w-[44vw] md:w-[30vw] lg:w-[24vw]">
      <LightTile href={localePath(locale, `/products/${c.id}`)} img={c.img} rounded="rounded-none" imgClassName="aspect-[4/5]" glow="50% 45%">
        <div className="mt-4 flex items-baseline justify-between border-t border-[#e4e4e4] pt-3">
          <h3 className="text-[19px] font-light tracking-[-0.01em]">{t(c.key as never)}</h3>
          <span className="text-[13px] font-light tabular-nums text-[#666]">{c.count}</span>
        </div>
      </LightTile>
    </div>
  ));

  return (
    <section ref={section} aria-labelledby="b-cat" style={pin ? { height: `calc(100vh + ${dist}px)` } : undefined} className="relative">
      <div className={pin ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-10"}>
        <div className="mx-auto mb-10 flex w-full max-w-[1600px] items-end justify-between px-5 md:px-12">
          <h2 id="b-cat" className="text-[clamp(2.25rem,4.5vw,4.25rem)] font-extralight leading-none tracking-[-0.04em]">
            Ürün grupları
          </h2>
          <Link href={localePath(locale, "/products")} className="text-[14px] font-light underline decoration-[#bbb] underline-offset-[6px] hover:decoration-[#111]">
            Tümü ({TOTAL_PRODUCTS})
          </Link>
        </div>
        {pin ? (
          <motion.div ref={track} style={{ x }} className="flex gap-6 px-12 will-change-transform">
            {cards}
          </motion.div>
        ) : (
          <div ref={track} className="flex gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-12">
            {cards}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectsB() {
  const ta = useTranslations("applications");
  const locale = useLocale();
  const [ref, embla] = useEmblaCarousel({ loop: true, align: "center", direction: locale === "ar" ? "rtl" : "ltr" });
  const [idx, setIdx] = useState(0);
  const onSel = useCallback(() => embla && setIdx(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSel();
    embla.on("select", onSel);
  }, [embla, onSel]);

  return (
    <section className="py-24 md:py-32" aria-labelledby="b-proj">
      <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-5 md:px-12">
        <h2 id="b-proj" className="text-[clamp(2.25rem,4.5vw,4.25rem)] font-extralight leading-none tracking-[-0.04em]">Projeler</h2>
        <p className="text-[14px] font-light tabular-nums text-[#666]">
          {String(idx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
        </p>
      </div>
      <div className="overflow-hidden" ref={ref}>
        <div className="flex">
          {PROJECTS.map((p, i) => (
            <div key={p.id} className="min-w-0 flex-[0_0_86%] px-2 md:flex-[0_0_72%] md:px-3">
              <Link href={localePath(locale, `/products/${p.cat}`)} className="group relative block aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/spaces/${p.img}-1400.webp`}
                  srcSet={`/images/spaces/${p.img}-800.webp 800w, /images/spaces/${p.img}-1400.webp 1400w`}
                  sizes="(min-width:768px) 72vw, 86vw"
                  alt={ta(p.id)}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                    i === idx ? "" : "brightness-[0.55] saturate-[0.6]"
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-6 text-white md:p-10">
                  <span className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight tracking-[-0.03em]">{ta(p.id)}</span>
                  <span className="hidden text-[13px] font-light tracking-[0.04em] text-white/80 md:block">Ürünleri gör →</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1600px] gap-2 px-5 md:px-12" role="tablist" aria-label="Projeler">
        {PROJECTS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={ta(p.id)}
            onClick={() => embla?.scrollTo(i)}
            className="group h-6 flex-1"
          >
            <span className={`block h-px w-full transition-colors duration-500 ${i === idx ? "bg-[#111]" : "bg-[#d6d6d6] group-hover:bg-[#999]"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

function StatsB() {
  const t = useTranslations("stats");
  return (
    <section className="border-y border-[#ececec]" aria-label="Rakamlarla Asialux">
      <dl className="mx-auto grid max-w-[1600px] grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.key} className={`px-5 py-12 md:px-12 ${i % 2 ? "border-s border-[#ececec]" : ""} ${i === 2 ? "lg:border-s" : ""} ${i > 1 ? "border-t border-[#ececec] lg:border-t-0" : ""}`}>
            <dd className="text-[clamp(3rem,6vw,5.5rem)] font-extralight tabular-nums leading-none tracking-[-0.05em]">{s.value}</dd>
            <dt className="mt-3 text-[14px] font-light text-[#666]">{t(s.key)}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FooterB() {
  const t = useTranslations("products");
  const tn = useTranslations("nav");
  const locale = useLocale();
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 md:px-12">
        <p className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.5rem)] font-extralight leading-[1] tracking-[-0.04em]">
          Bir sonraki projenizi <a href={CONTACT.whatsapp} className="underline decoration-[#019ee2] decoration-2 underline-offset-[0.18em] hover:text-[#019ee2]">konuşalım</a>.
        </p>
        <div className="mt-20 grid gap-10 border-t border-[#ececec] pt-10 text-[14px] font-light md:grid-cols-12">
          <div className="md:col-span-4">
            <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-7 w-auto" />
            <p className="mt-4 text-[#666]">Karaköy, Beyoğlu / İstanbul</p>
            <p className="mt-1">{CONTACT.phone} · {CONTACT.email}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:col-span-5">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={localePath(locale, `/products/${c.id}`)} className="text-[#444] hover:text-[#111]">{t(c.key as never)}</Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2 md:col-span-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={localePath(locale, n.href)} className="text-[#444] hover:text-[#111]">{tn(n.key)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 text-[12px] font-light text-[#666]">© {new Date().getFullYear()} Asialux</p>
      </div>
    </footer>
  );
}

export default function DirectionB({ fontClass }: { fontClass: string }) {
  return (
    <div className={`${fontClass} min-h-screen bg-white text-[#111] [font-family:var(--font-pb),system-ui,sans-serif]`}>
      <HeaderB />
      <main>
        <HeroB />
        <StatementB />
        <CategoryReelB />
        <ProjectsB />
        <StatsB />
      </main>
      <FooterB />
    </div>
  );
}
