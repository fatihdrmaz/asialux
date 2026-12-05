"use client";

/**
 * YÖN C — "Işığı aç"
 * Ürün odaklı, etkileşimli. Inter Tight (sıkı, modern grotesk), açık gri sahne.
 * Hero: büyük ray spot kesiti; sayfa açılınca ışık yanar (koni + sıcak zemin), ziyaretçi anahtarla aç/kapa yapar,
 * kaydırınca ürün yükselir ve küçülür. Ardından yapışkan ürün grubu anlatımı ve bento proje ızgarası.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { localePath } from "@/lib/paths";
import { CATEGORIES, CONTACT, CUTOUTS, NAV, PROJECTS, STATS, TOTAL_PRODUCTS } from "./data";
import { EASE, LightTile, RiseLines, useScrolled, useReducedMotionSafe } from "./shared";

function HeaderC() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? "bg-white/90 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1480px] items-center justify-between px-5 md:px-10">
        <Link href={localePath(locale, "/")} aria-label="Asialux">
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} priority className="h-[30px] w-auto" />
        </Link>
        <nav className="hidden lg:block" aria-label="Ana menü">
          <ul className="flex gap-8 text-[14px] font-medium">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={localePath(locale, n.href)} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#019ee2] after:transition-transform after:duration-500 hover:after:scale-x-100">
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={CONTACT.whatsapp} className="hidden rounded-full bg-[#121316] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#2b2d33] sm:block">
            Teklif alın
          </a>
          <button type="button" className="p-2 lg:hidden" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="bg-white px-5 pb-8 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={localePath(locale, n.href)} className="block border-b border-[#eee] py-4 text-3xl font-semibold tracking-[-0.03em]">
              {t(n.key)}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroC() {
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  const [on, setOn] = useState(!!reduce);
  useEffect(() => {
    if (reduce) {
      setOn(true);
      return;
    }
    const id = window.setTimeout(() => setOn(true), 700);
    return () => window.clearTimeout(id);
  }, [reduce]);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const beamScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] overflow-hidden transition-[background-color] duration-[1400ms]"
      style={{ backgroundColor: on ? "#f3efea" : "#d7d5da" }}
      aria-labelledby="c-hero"
    >
      {/* sıcak zemin havuzu */}
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-[1400ms]"
        style={{
          opacity: on ? 1 : 0,
          background: "radial-gradient(70% 55% at 72% 88%, rgba(255,198,120,0.55), rgba(255,214,160,0.15) 45%, rgba(255,230,200,0) 70%)",
        }}
      />

      {/* ürün + ışık konisi */}
      <motion.div
        className="absolute -end-[22vw] top-[7vh] w-[122vw] md:-end-[2vw] md:top-[2vh] md:w-[min(900px,78vw)]"
        style={reduce ? undefined : { y: imgY, scale: imgScale }}
      >
        <div className="relative aspect-[3/2]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CUTOUTS.raySpot}
            alt="LUCA MR 1001 ray spot"
            width={1200}
            height={800}
            className="relative h-full w-full object-contain mix-blend-multiply"
            fetchPriority="high"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 42%, #000 62%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 50% 50% at 50% 42%, #000 62%, transparent 100%)",
            }}
          />
        </div>
        {/* ışık konisi: merceğin önünden, spot ekseni boyunca (≈45°) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-[51%] top-[53%] h-[110%] w-[62%] mix-blend-multiply"
          style={{
            x: "-50%",
            rotate: -44,
            transformOrigin: "50% 0%",
            scaleY: reduce ? 1 : beamScale,
            filter: "blur(12px)",
            opacity: on ? 1 : 0,
            transition: "opacity 1.2s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              background: "linear-gradient(180deg, rgba(255,196,110,0.95) 0%, rgba(255,205,130,0.55) 30%, rgba(255,220,170,0) 85%)",
              clipPath: "polygon(46% 0%, 54% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </motion.div>
        <span
          aria-hidden
          className="absolute left-[51.5%] top-[53%] h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700"
          style={{ opacity: on ? 1 : 0, background: "radial-gradient(circle, #fff 0%, rgba(255,236,200,0.95) 30%, rgba(255,214,150,0) 70%)" }}
        />
      </motion.div>

      <div className="relative mx-auto flex h-full max-w-[1480px] flex-col justify-end px-5 pb-12 md:px-10 md:pb-16">
        <h1 id="c-hero" className="text-[clamp(3.2rem,8.6vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-[#121316]">
          <RiseLines lines={["Işığı aç."]} delay={0.1} />
          <span className="block text-[#121316]/55">
            <RiseLines lines={["Mekân değişsin."]} delay={0.2} />
          </span>
        </h1>
        <div className="fade-up mt-8 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ animationDelay: "0.5s" }}>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn(!on)}
            className="group flex items-center gap-3 text-[14px] font-medium"
          >
            <span className={`relative h-8 w-14 rounded-full transition-colors duration-500 ${on ? "bg-[#121316]" : "bg-[#b9b7bd]"}`}>
              <span
                className={`absolute top-1 h-6 w-6 rounded-full transition-[inset-inline-start,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  on ? "start-7 bg-[#019ee2] shadow-[0_0_18px_4px_rgba(1,158,226,0.45)]" : "start-1 bg-white"
                }`}
              />
            </span>
            Işık {on ? "açık" : "kapalı"}
          </button>
          <Link href={localePath(locale, "/products")} className="group inline-flex items-center gap-2 rounded-full bg-[#121316] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#2b2d33]">
            {TOTAL_PRODUCTS} ürünü keşfedin
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden />
          </Link>
          <Link href={localePath(locale, "/products/ray-spot/mr-1001")} className="text-[14px] font-medium text-[#121316]/70 underline underline-offset-[6px] hover:text-[#121316]">
            Görseldeki ürün: LUCA · MR 1001
          </Link>
        </div>
      </div>
    </section>
  );
}

const FEATURED: { id: string; img: string; note: string }[] = [
  { id: "ray-spot", img: CUTOUTS.raySpot, note: "Mağaza, ofis ve konut için yönlendirilebilir vurgu ışığı." },
  { id: "pendant", img: CUTOUTS.pendant, note: "Masanın, tezgâhın ve lobinin üstünde mekânın imzası." },
  { id: "wall-light", img: CUTOUTS.wall, note: "Duvarı çizen, koridoru taşıyan aplikler." },
  { id: "linear", img: CUTOUTS.linear, note: "Ofiste göz yormayan, kesintisiz lineer ışık." },
  { id: "lamp-shade", img: CUTOUTS.lamp, note: "Okuma köşesine, otel odasına sıcak bir nokta." },
  { id: "magnet", img: CUTOUTS.magnet, note: "Ray üzerinde serbestçe konumlanan magnet sistem." },
];

function CategoryStoryC() {
  const t = useTranslations("products");
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const meta = (id: string) => CATEGORIES.find((c) => c.id === id)!;

  return (
    <section className="mx-auto max-w-[1480px] px-5 py-24 md:px-10 md:py-32" aria-labelledby="c-cat">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id="c-cat" className="text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              On iki ürün grubu, tek bir ışık dili.
            </h2>
            <ol className="mt-10 hidden border-t border-[#e3e1e6] lg:block">
              {FEATURED.map((f, i) => (
                <li key={f.id} className="border-b border-[#e3e1e6]">
                  <button
                    type="button"
                    onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    className={`flex w-full items-baseline justify-between py-4 text-start transition-colors duration-500 ${active === i ? "text-[#121316]" : "text-[#121316]/60 hover:text-[#121316]"}`}
                  >
                    <span className="flex items-center gap-3 text-[22px] font-medium tracking-[-0.02em]">
                      <span className={`h-2 w-2 rounded-full transition-colors duration-500 ${active === i ? "bg-[#019ee2]" : "bg-transparent"}`} />
                      {t(meta(f.id).key as never)}
                    </span>
                    <span className="text-[13px] tabular-nums">{meta(f.id).count}</span>
                  </button>
                </li>
              ))}
            </ol>
            <Link href={localePath(locale, "/products")} className="group mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
              Tüm ürün grupları
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden />
            </Link>
          </div>
        </div>
        <ol className="space-y-6 lg:col-span-7 lg:space-y-10">
          {FEATURED.map((f, i) => (
            <li
              key={f.id}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
            >
              <LightTile href={localePath(locale, `/products/${f.id}`)} img={f.img} rounded="rounded-[28px]" imgClassName="aspect-[3/2]" glow="45% 55%">
                <div className="mt-4 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{t(meta(f.id).key as never)}</h3>
                    <p className="mt-1 max-w-[46ch] text-pretty text-[15px] text-[#121316]/65">{f.note}</p>
                  </div>
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d8d6db] transition-colors duration-500 group-hover:border-[#121316] group-hover:bg-[#121316] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </div>
              </LightTile>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BentoCard({ p, className, sizes }: { p: (typeof PROJECTS)[number]; className: string; sizes: string }) {
  const ta = useTranslations("applications");
  const locale = useLocale();
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <Link ref={ref} href={localePath(locale, `/products/${p.cat}`)} className={`group relative block overflow-hidden rounded-[28px] bg-[#e4e2e6] ${className}`}>
      <motion.img
        src={`/images/spaces/${p.img}-1400.webp`}
        srcSet={`/images/spaces/${p.img}-800.webp 800w, /images/spaces/${p.img}-1400.webp 1400w`}
        sizes={sizes}
        alt={ta(p.id)}
        loading="lazy"
        style={reduce ? undefined : { y, scale: 1.18 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white md:inset-x-7 md:bottom-7">
        <span className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold tracking-[-0.03em]">{ta(p.id)}</span>
        <motion.span
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#121316]"
          initial={false}
          whileHover={{ scale: 1.08 }}
          transition={{ ease: EASE, duration: 0.5 }}
        >
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </motion.span>
      </div>
    </Link>
  );
}

function ProjectsC() {
  return (
    <section className="mx-auto max-w-[1480px] px-5 pb-24 md:px-10 md:pb-32" aria-labelledby="c-proj">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 id="c-proj" className="text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">Işığın kurduğu mekânlar.</h2>
        <p className="max-w-[40ch] text-[15px] text-[#121316]/60">Konut, kafe, ofis, üretim ve dış mekân uygulamalarından seçmeler.</p>
      </div>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-6 md:gap-4">
        <BentoCard p={PROJECTS[3]} className="col-span-2 row-span-2 md:col-span-4" sizes="(min-width:768px) 66vw, 100vw" />
        <BentoCard p={PROJECTS[1]} className="col-span-1 md:col-span-2" sizes="(min-width:768px) 33vw, 50vw" />
        <BentoCard p={PROJECTS[2]} className="col-span-1 md:col-span-2" sizes="(min-width:768px) 33vw, 50vw" />
        <BentoCard p={PROJECTS[0]} className="col-span-2 md:col-span-3" sizes="(min-width:768px) 50vw, 100vw" />
        <BentoCard p={PROJECTS[5]} className="col-span-2 md:col-span-3" sizes="(min-width:768px) 50vw, 100vw" />
      </div>
    </section>
  );
}

function FooterC() {
  const t = useTranslations("stats");
  const tp = useTranslations("products");
  const tn = useTranslations("nav");
  const locale = useLocale();
  return (
    <footer className="bg-[#f3f2f4]">
      <div className="mx-auto max-w-[1480px] px-5 py-20 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">Projenizi konuşalım.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACT.whatsapp} className="rounded-full bg-[#121316] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#2b2d33]">WhatsApp ile yazın</a>
              <a href={CONTACT.phoneHref} className="rounded-full border border-[#c9c7cc] px-6 py-3.5 text-[15px] font-medium hover:border-[#121316]">{CONTACT.phone}</a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-6 lg:col-span-5 lg:col-start-8">
            {STATS.map((s) => (
              <div key={s.key}>
                <dd className="text-[40px] font-semibold tabular-nums leading-none tracking-[-0.04em]">{s.value}</dd>
                <dt className="mt-2 text-[14px] text-[#121316]/60">{t(s.key)}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-16 grid gap-10 border-t border-[#e0dee3] pt-10 text-[14px] md:grid-cols-12">
          <div className="md:col-span-4">
            <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-7 w-auto" />
            <p className="mt-4 text-[#121316]/60">Karaköy, Beyoğlu / İstanbul · {CONTACT.email}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:col-span-5">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={localePath(locale, `/products/${c.id}`)} className="text-[#121316]/70 hover:text-[#121316]">{tp(c.key as never)}</Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2 md:col-span-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={localePath(locale, n.href)} className="text-[#121316]/70 hover:text-[#121316]">{tn(n.key)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-[12px] text-[#121316]/65">© {new Date().getFullYear()} Asialux</p>
      </div>
    </footer>
  );
}

export default function DirectionC({ fontClass }: { fontClass: string }) {
  return (
    <div className={`${fontClass} min-h-screen bg-white text-[#121316] [font-family:var(--font-pc),system-ui,sans-serif]`}>
      <HeaderC />
      <main>
        <HeroC />
        <CategoryStoryC />
        <ProjectsC />
      </main>
      <FooterC />
    </div>
  );
}
