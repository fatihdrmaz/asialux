"use client";

/**
 * YÖN A — "Stüdyo"
 * Beyaz zemin, Onest (kalın, sıkı grotesk), yuvarlak köşeli medya çerçeveleri.
 * Hero: solda büyük başlık + eylem, sağda döngü video ve üzerinde süzülen ürün kartı.
 * Ürün grupları: kesit karoları, hover'da ışık yanar. Projeler: sürüklenebilir Embla şeridi.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, MessageCircle, Search, X } from "lucide-react";
import { localePath } from "@/lib/paths";
import { CATEGORIES, CONTACT, NAV, PROJECTS, STATS, TOTAL_PRODUCTS } from "./data";
import { LightTile, LoopVideo, RiseLines, useScrolled, useReducedMotionSafe } from "./shared";

const INK = "#0f1115";

function HeaderA() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-500 ${
        scrolled ? "shadow-[0_1px_0_#e6e8ec]" : ""
      }`}
    >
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
                  className="block rounded-full px-4 py-2 text-[14px] font-medium text-[#3b404a] transition-colors hover:bg-white hover:text-[#0f1115]"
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
          <a
            href={CONTACT.whatsapp}
            className="hidden rounded-full bg-[#0f1115] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2f38] sm:block"
          >
            Teklif alın
          </a>
          <button
            type="button"
            className="rounded-full p-2.5 lg:hidden"
            aria-label="Menü"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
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

function HeroA() {
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-5 pb-16 pt-[104px] md:px-10 md:pb-24 md:pt-[120px]">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:pb-6">
          <h1 className="text-[clamp(2.75rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0f1115]">
            <RiseLines lines={["Işığı mimariyle", "birlikte", "tasarlayın."]} />
          </h1>
          <p className="fade-up mt-7 max-w-[44ch] text-[17px] leading-relaxed text-[#5b616e]" style={{ animationDelay: "0.35s" }}>
            Ray spottan sarkıta, sıva altından dış mekâna {TOTAL_PRODUCTS} armatür. Projeniz için doğru ışığı teknik ekibimizle
            birlikte seçin.
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.45s" }}>
            <Link
              href={localePath(locale, "/products")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#0f1115] py-2 pe-2 ps-6 text-[15px] font-medium text-white transition-colors hover:bg-[#2a2f38]"
            >
              Ürünleri keşfedin
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#019ee2] transition-transform duration-500 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </span>
            </Link>
            <Link href={localePath(locale, "/applications")} className="text-[15px] font-medium underline decoration-[#cfd3da] underline-offset-[7px] hover:decoration-[#0f1115]">
              Uygulamalarımız
            </Link>
          </div>
          <dl className="fade-up mt-12 grid max-w-md grid-cols-3 border-t border-[#e6e8ec] pt-6" style={{ animationDelay: "0.55s" }}>
            {[
              [String(TOTAL_PRODUCTS), "ürün"],
              ["12", "ürün grubu"],
              ["50+", "ülke"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-[28px] font-semibold tabular-nums tracking-[-0.02em]">{v}</dd>
                <p className="text-[13px] text-[#5b616e]">{l}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-7">
          <div className="stage-in relative aspect-[4/3.2] overflow-hidden rounded-[32px] bg-[#e9ebee]">
            <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: videoScale }}>
              <LoopVideo src="/media/hero-light.mp4" poster="/media/hero-light-poster.webp" className="h-full w-full object-cover" />
            </motion.div>
          </div>
          <motion.div style={reduce ? undefined : { y: cardY }} className="absolute -bottom-8 start-4 md:start-[-36px]">
            <Link
              href={localePath(locale, "/products/ray-spot/mr-1001")}
              className="fade-up group flex items-center gap-4 rounded-[22px] bg-white p-3 pe-6 shadow-[0_24px_60px_-24px_rgba(15,17,21,0.35)]"
              style={{ animationDelay: "0.8s" }}
            >
              <span className="relative block h-20 w-20 overflow-hidden rounded-2xl bg-[#f2f0f3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/categories/web/ray-spot.webp" alt="" className="h-full w-full object-cover mix-blend-multiply" />
              </span>
              <span>
                <span className="block text-[15px] font-semibold">LUCA · MR 1001</span>
                <span className="block text-[13px] text-[#5b616e]">Ray spot · 20–27 W</span>
              </span>
              <ArrowUpRight className="ms-2 h-5 w-5 text-[#5b616e] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#019ee2]" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CategoriesA() {
  const t = useTranslations("products");
  const locale = useLocale();
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28" aria-labelledby="a-cat">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="a-cat" className="max-w-[16ch] text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]" data-reveal="rise">
          Her mekân için bir ürün grubu.
        </h2>
        <Link href={localePath(locale, "/products")} className="group inline-flex items-center gap-2 rounded-full border border-[#e6e8ec] px-5 py-3 text-[14px] font-medium hover:border-[#0f1115]">
          Tüm ürünler
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden />
        </Link>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} data-reveal="rise" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
            <LightTile href={localePath(locale, `/products/${c.id}`)} img={c.img} className="" imgClassName="aspect-[4/3]">
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{t(c.key as never)}</h3>
                <span className="text-[13px] tabular-nums text-[#5b616e]">{c.count}</span>
              </div>
            </LightTile>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectsA() {
  const ta = useTranslations("applications");
  const locale = useLocale();
  const [ref, embla] = useEmblaCarousel({ align: "start", dragFree: true, direction: locale === "ar" ? "rtl" : "ltr" });
  const [progress, setProgress] = useState(0);
  const onScroll = useCallback(() => embla && setProgress(Math.max(0, Math.min(1, embla.scrollProgress()))), [embla]);
  useEffect(() => {
    if (!embla) return;
    onScroll();
    embla.on("scroll", onScroll).on("reInit", onScroll);
  }, [embla, onScroll]);

  return (
    <section className="bg-[#f4f5f7] py-20 md:py-28" aria-labelledby="a-proj">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <div>
          <h2 id="a-proj" className="text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">Uygulamalardan</h2>
          <p className="mt-3 max-w-[48ch] text-[17px] text-[#5b616e]">Konuttan üretim tesisine, ışığın mekânla kurduğu ilişki.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => embla?.scrollPrev()} aria-label="Önceki" className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0f1115] hover:text-white">
            <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" />
          </button>
          <button type="button" onClick={() => embla?.scrollNext()} aria-label="Sonraki" className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-colors hover:bg-[#0f1115] hover:text-white">
            <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
      <div className="mt-12 overflow-hidden ps-5 md:ps-10 xl:ps-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]" ref={ref}>
        <div className="flex gap-5">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              href={localePath(locale, `/products/${p.cat}`)}
              className="group relative min-w-0 flex-[0_0_82%] overflow-hidden rounded-[28px] sm:flex-[0_0_56%] lg:flex-[0_0_40%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/spaces/${p.img}-800.webp`}
                  srcSet={`/images/spaces/${p.img}-800.webp 800w, /images/spaces/${p.img}-1400.webp 1400w`}
                  sizes="(min-width:1024px) 40vw, 82vw"
                  alt={ta(p.id)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between text-white">
                  <span className="text-[22px] font-semibold tracking-[-0.02em]">{ta(p.id)}</span>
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
          <div className="h-full origin-left bg-[#0f1115] rtl:origin-right" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
      </div>
    </section>
  );
}

function StatsA() {
  const t = useTranslations("stats");
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24" aria-label="Rakamlarla Asialux">
      <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.key} className={`${i > 0 ? "lg:border-s lg:border-[#e6e8ec] lg:ps-8" : ""}`} data-reveal="rise" style={{ transitionDelay: `${i * 80}ms` }}>
            <dd className="text-[clamp(2.75rem,5vw,4.5rem)] font-bold tabular-nums leading-none tracking-[-0.04em]">{s.value}</dd>
            <dt className="mt-3 text-[15px] text-[#5b616e]">{t(s.key)}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ContactA() {
  return (
    <section className="px-5 pb-20 md:px-10" aria-labelledby="a-cta">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#0f1115] px-6 py-16 text-white md:px-16 md:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/spaces/lobby-800.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1115] via-[#0f1115]/80 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative max-w-xl">
          <h2 id="a-cta" className="text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">Projeniz için teklif alın.</h2>
          <p className="mt-4 text-pretty text-[17px] text-white/75">Ürün, adet ve mekân bilgisini paylaşın; teknik ekibimiz aynı gün dönüş yapsın.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CONTACT.whatsapp} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-[#0f1115] hover:bg-[#e9ebee]">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <a href={CONTACT.phoneHref} className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-medium hover:border-white">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterA() {
  const t = useTranslations("products");
  const tn = useTranslations("nav");
  const locale = useLocale();
  return (
    <footer className="bg-[#f4f5f7]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-8 w-auto" />
          <p className="mt-5 max-w-xs text-[15px] text-[#5b616e]">Karaköy, Beyoğlu / İstanbul</p>
          <p className="mt-2 text-[15px]">
            <a href={CONTACT.phoneHref} className="hover:underline">{CONTACT.phone}</a>
            <br />
            <a href={`mailto:${CONTACT.email}`} className="hover:underline">{CONTACT.email}</a>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] md:col-span-5">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={localePath(locale, `/products/${c.id}`)} className="text-[#3b404a] hover:text-[#0f1115]">
                {t(c.key as never)}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5 text-[15px] md:col-span-3">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={localePath(locale, n.href)} className="text-[#3b404a] hover:text-[#0f1115]">
                {tn(n.key)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-[1440px] border-t border-[#e1e4e9] px-5 py-6 text-[13px] text-[#5b616e] md:px-10">© {new Date().getFullYear()} Asialux</div>
    </footer>
  );
}

export default function DirectionA({ fontClass }: { fontClass: string }) {
  return (
    <div className={`${fontClass} min-h-screen bg-white [font-family:var(--font-pa),system-ui,sans-serif]`} style={{ color: INK }}>
      <HeaderA />
      <main>
        <HeroA />
        <CategoriesA />
        <ProjectsA />
        <StatsA />
        <ContactA />
      </main>
      <FooterA />
    </div>
  );
}
