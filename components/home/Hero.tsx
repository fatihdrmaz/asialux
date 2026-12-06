"use client";

/**
 * Ana sayfa hero'su — Yön A2.
 * Ray spot başlığın üstündeki rayda; huzme başlığın üstünden geçer. Işık kapalıyken başlık `ink-500`,
 * açılınca mürekkep. Sağda 4:3.2 video çerçevesi ve sol alt köşesinden taşan ürün kartı.
 * Arapçada (RTL) düzen aynalanır: spot sağa geçer, huzme sola düşer, sıcak havuz da yer değiştirir.
 */
import { useRef, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import CountUp from "@/components/ui/reactbits/CountUp";
import Magnet from "@/components/ui/reactbits/Magnet";
import SpotlightCard from "@/components/ui/reactbits/SpotlightCard";
import { ButtonPrimary } from "@/components/ui/Button";
import LoopVideo from "@/components/motion/LoopVideo";
import { useReducedMotionSafe } from "@/components/motion/hooks";
import { LightRig, LightSwitch, useLight } from "@/components/light/LightRig";
import { FEATURED_PRODUCT } from "@/data/home";
import { PRODUCT_CATEGORY_IDS } from "@/data/products";
import { PRODUCT_TOTAL } from "@/data/claims";
import { localePath } from "@/lib/paths";
import { productVariant } from "@/lib/productImages";

const TOTAL_GROUPS = PRODUCT_CATEGORY_IDS.length;

function FeaturedCard() {
  const locale = useLocale();
  const tp = useTranslations("products");
  return (
    <Magnet padding={50} magnetStrength={6} maxOffset={10} tilt={5}>
      <SpotlightCard theme="light" spotlightColor="#ffb85c" intensity={0.55} spotlightSize={220} borderGlow={0.5} className="!rounded-tile !p-0">
        <Link href={localePath(locale, `/products/${FEATURED_PRODUCT.category}/${FEATURED_PRODUCT.id}`)} className="group flex items-center gap-4 p-3 pe-6">
          <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-cutout">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={productVariant(FEATURED_PRODUCT.image, 400)} alt="" width={80} height={80} className="h-full w-full object-cover" />
          </span>
          <span>
            <span className="block text-ui font-semibold" dir="ltr">
              {FEATURED_PRODUCT.name}
            </span>
            <span className="block text-label text-ink-600">
              {tp("raySpot")} · <span dir="ltr">{FEATURED_PRODUCT.power}</span>
            </span>
          </span>
          <ArrowUpRight
            className="ms-2 h-5 w-5 text-ink-600 transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            aria-hidden
          />
        </Link>
      </SpotlightCard>
    </Magnet>
  );
}

export default function Hero() {
  const t = useTranslations("home");
  const locale = useLocale();
  const rtl = locale === "ar";
  const reduce = useReducedMotionSafe();
  const [on, setOn] = useLight();
  const [playing, setPlaying] = useState(true);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const beamScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  const lines = t.raw("heroLines") as string[];
  const facts: [number, string, string][] = [
    [PRODUCT_TOTAL.value, PRODUCT_TOTAL.suffix, t("factProducts")],
    [TOTAL_GROUPS, "", t("factGroups")],
    [50, "+", t("factCountries")],
  ];

  return (
    <section ref={ref} className="container-page relative pb-16 pt-[104px] md:pb-24 md:pt-[120px]" aria-labelledby="hero-title">
      {/* Işığın düştüğü yerde sıcak havuz (yalnız spot yanınca) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-[1400ms]"
        style={{
          opacity: on ? 1 : 0,
          background: `radial-gradient(38% 40% at ${rtl ? "78%" : "22%"} 42%, rgb(var(--light-soft) / 0.38), rgb(var(--light-soft) / 0) 70%)`,
        }}
      />
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative pt-[128px] sm:pt-[160px] lg:col-span-5 lg:pb-6 lg:pt-[196px]">
          <LightRig
            on={on}
            flip={rtl}
            className="-start-[34%] -top-[6%] w-[118%] sm:-start-[26%] sm:w-[92%] lg:-start-[30%] lg:-top-[2%] lg:w-[88%]"
            beamLength="170%"
            beamWidth="96%"
            beamScale={reduce ? undefined : beamScale}
          />
          <div className="relative">
            <h1
              id="hero-title"
              className="text-display font-bold transition-colors duration-[1200ms] ease-out"
              style={{ color: on ? "rgb(var(--ink-950))" : "rgb(var(--ink-500))" }}
            >
              {/* Kelime kelime bulanıktan nete: saf CSS (JS'siz de görünür, ilk çizimde başlar; reduce'da animasyon yok). */}
              {lines.map((l, li) => {
                const before = lines.slice(0, li).reduce((n, x) => n + x.split(" ").length, 0);
                return (
                  <span key={l} className="block">
                    {l.split(" ").map((w, wi) => (
                      <span key={`${w}-${wi}`}>
                        {wi > 0 && " "}
                        <span className="hero-word inline-block" style={{ animationDelay: `${(before + wi) * 90}ms` }}>
                          {w}
                        </span>
                      </span>
                    ))}
                  </span>
                );
              })}
            </h1>
            <p className="fade-up mt-7 max-w-prose text-pretty text-body text-ink-600" style={{ animationDelay: "0.45s" }}>
              {t("heroLead", { count: PRODUCT_TOTAL.label })}
            </p>
            <div className="fade-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-4" style={{ animationDelay: "0.55s" }}>
              <ButtonPrimary href={localePath(locale, "/products")}>{t("heroPrimary")}</ButtonPrimary>
              <LightSwitch on={on} onChange={setOn} />
            </div>
            <dl className="fade-up mt-12 grid max-w-md grid-cols-3 border-t border-line pt-6" style={{ animationDelay: "0.65s" }}>
              {facts.map(([value, suffix, label]) => (
                <div key={label} className="flex flex-col">
                  <dt className="order-2 text-label text-ink-600">{label}</dt>
                  <dd className="order-1 block h-[34px] overflow-hidden text-fact font-semibold tabular">
                    <CountUp to={value} suffix={suffix} duration={1.6} delay={0.6} trigger="load" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="stage-in relative aspect-[4/3.2] overflow-hidden rounded-frame bg-ink-100">
            <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: videoScale }}>
              <LoopVideo src="/media/hero-light.mp4" poster="/media/hero-light-poster.webp" className="h-full w-full object-cover" playing={playing} />
            </motion.div>
            {!reduce && (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? t("videoPause") : t("videoPlay")}
                className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ink/45 text-paper backdrop-blur transition-colors hover:bg-ink/70"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              </button>
            )}
          </div>
          <motion.div style={reduce ? undefined : { y: cardY }} className="fade-up absolute -bottom-8 start-4 z-30 md:-start-9">
            <FeaturedCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
