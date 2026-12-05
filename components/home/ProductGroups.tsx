"use client";

/**
 * Ana sayfa "ürün grupları" bölümü — iki varyant, sahip seçecek (?groups=1 | ?groups=2, varsayılan 1).
 *
 * 1 "Bento": büyük gruplar (Sıva Altı, Sarkıt, Dış Mekan) büyük karolar. Hover / odakta ürünün ışığı yanar
 *   (iki aşamalı: çekirdek + ortam), ardından karo yavaşça grubun uygulama fotoğrafına geçer. Fotoğraf yalnız
 *   o ürün tipini gerçekten gösteren gruplarda var (data/categories.ts › APPLICATION_PHOTOS).
 * 2 "Liste + sahne": solda 12 grubun büyük tipografili listesi (ad + ürün sayısı), sağda sahne: fare / odak
 *   hangi gruptaysa o grubun kesiti büyük görünür ve ışığı ürünün kendisinden yanar (tek ray / spot: kesitin kendisi).
 *   Mobilde yatay kaydırmalı karolar.
 *
 * Varyant istemcide, mount sonrası okunur: ana sayfa statik kalır; sunucu çıktısı Bento'dur ve hydration'da
 * yeniden kurulmaz (Suspense ile değiştirmek karoları ayrı bir commit'te yeniden mount ediyordu).
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { ButtonOutline, ButtonPrimary } from "@/components/ui/Button";
import { APPLICATION_PHOTOS, CATEGORIES } from "@/data/categories";
import { localePath } from "@/lib/paths";

type Category = (typeof CATEGORIES)[number];

const AMBIENT = "radial-gradient(75% 70% at 50% 45%, rgb(var(--light-soft) / 0.55), rgb(var(--light-soft) / 0) 72%)";
const CORE = "radial-gradient(26% 24% at 50% 45%, rgb(var(--light) / 0.85), rgb(var(--light) / 0) 70%)";
/**
 * Sahne: kesit üst kenara oturur (ray tavanda). Işık ürünün kendisinden çıkar: her grubun kesitinde
 * ışığın çıktığı nokta (mercek, ampul, açıklık), sahneye göre yüzde. Çekirdek orada, ortam ışığı biraz altında.
 */
const STAGE_EMITTER: Record<string, [number, number]> = {
  "ray-spot": [52, 42],
  "surface-mounted": [50, 34],
  recessed: [50, 35],
  "wall-light": [66, 45],
  pendant: [50, 50],
  outdoor: [50, 55],
  linear: [50, 40],
  magnet: [52, 40],
  "lamp-shade": [42, 36],
  "bronze-collection": [64, 45],
  "industrial-lighting": [50, 40],
  "emergency-lighting": [50, 36],
};
function stageLight(id: string) {
  const [x, y] = STAGE_EMITTER[id] ?? [50, 40];
  return {
    core: `radial-gradient(16% 14% at ${x}% ${y}%, rgb(var(--light) / 0.95), rgb(var(--light) / 0) 70%)`,
    ambient: `radial-gradient(55% 50% at ${x}% ${y + 8}%, rgb(var(--light-soft) / 0.7), rgb(var(--light-soft) / 0) 72%)`,
  };
}

function Heading() {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <h2 id="home-categories" className="max-w-[16ch] text-balance text-headline font-bold" data-reveal="soft">
        {t("categoriesTitle")}
      </h2>
      <ButtonOutline href={localePath(locale, "/products")}>{t("allProducts")}</ButtonOutline>
    </div>
  );
}

/* ------------------------------------------------------------------ 1 · Bento */

/**
 * lg (4 kolon × 5 satır) yerleşimi; küçük ekranlarda 2 kolon, büyükler tam genişlik.
 * Büyük karolar ürün sayısına göre: Sıva Altı 140, Sarkıt 139 (2×2), Dış Mekan 73 ve Aplik 53 (2×1).
 */
const BENTO: Record<string, { cls: string; big?: boolean }> = {
  recessed: { cls: "col-span-2 row-span-2 lg:col-start-1 lg:row-start-1", big: true },
  "ray-spot": { cls: "lg:col-start-3 lg:row-start-1" },
  "surface-mounted": { cls: "lg:col-start-4 lg:row-start-1" },
  "wall-light": { cls: "col-span-2 lg:col-start-3 lg:row-start-2" },
  outdoor: { cls: "col-span-2 lg:col-start-1 lg:row-start-3", big: true },
  pendant: { cls: "col-span-2 row-span-2 lg:col-start-3 lg:row-start-3", big: true },
  linear: { cls: "lg:col-start-1 lg:row-start-4" },
  magnet: { cls: "lg:col-start-2 lg:row-start-4" },
  "lamp-shade": { cls: "lg:row-start-5" },
  "bronze-collection": { cls: "lg:row-start-5" },
  "industrial-lighting": { cls: "lg:row-start-5" },
  "emergency-lighting": { cls: "lg:row-start-5" },
};
const BENTO_ORDER = [
  "recessed",
  "ray-spot",
  "surface-mounted",
  "wall-light",
  "outdoor",
  "pendant",
  "linear",
  "magnet",
  "lamp-shade",
  "bronze-collection",
  "industrial-lighting",
  "emergency-lighting",
];

function BentoTile({ c, name, countLabel, big }: { c: Category; name: string; countLabel: string; big?: boolean }) {
  const locale = useLocale();
  const photo = APPLICATION_PHOTOS[c.id];
  // Fotoğraf yalnız ilk hover / odakta yüklenir (görünmeyen 8 fotoğraf mobil yükü artırmasın).
  const [armed, setArmed] = useState(false);
  return (
    <Link
      href={localePath(locale, `/products/${c.id}`)}
      onPointerEnter={() => setArmed(true)}
      onFocus={() => setArmed(true)}
      className="group relative isolate block h-full min-h-[11rem] overflow-hidden rounded-tile bg-cutout"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={c.img}
        srcSet={`${c.img} 640w, ${c.img2x} 1200w`}
        sizes={big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
        alt=""
        // lazy: ölçümde "eager + düşük öncelik" ilk yükte hero videosunun arkasında kuyrukta kalıp daha geç geldi.
        loading="lazy"
        decoding="async"
        width={640}
        height={427}
        className={`absolute inset-x-0 mx-auto w-full object-contain transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045] ${big ? "top-[4%] h-[78%]" : "top-0 h-[62%] md:h-[74%]"}`}
      />
      {/* Işık ürünün üstünde `multiply` ile: kesit zemini opak olduğu için arkada kalsa görünmezdi. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 mix-blend-multiply transition-opacity delay-100 duration-[1300ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100" style={{ background: AMBIENT }} />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 scale-75 mix-blend-multiply opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
        style={{ background: CORE }}
      />
      {photo && armed && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/spaces/${photo}-800.webp`}
            srcSet={`/images/spaces/${photo}-800.webp 800w, /images/spaces/${photo}-1400.webp 1400w`}
            sizes={big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
            alt=""
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity delay-[450ms] duration-[1600ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity delay-[450ms] duration-[1600ms] group-hover:opacity-100 group-focus-visible:opacity-100" />
        </>
      )}
      <span className="absolute end-3 top-3 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
      </span>
      <span
        className={`absolute inset-x-4 bottom-3.5 flex items-baseline justify-between gap-3 transition-colors delay-[450ms] duration-1000 md:inset-x-5 md:bottom-4 ${
          photo ? "group-hover:text-paper group-focus-visible:text-paper" : ""
        }`}
      >
        <span className={`font-semibold leading-tight ${big ? "text-title-lg" : "text-ui md:text-title"}`}>{name}</span>
        <span className={`text-label tabular ${photo ? "text-ink-600 transition-colors delay-[450ms] duration-1000 group-hover:text-paper/80 group-focus-visible:text-paper/80" : "text-ink-600"}`}>
          <span aria-hidden>{c.count}</span>
          <span className="sr-only">{countLabel}</span>
        </span>
      </span>
    </Link>
  );
}

function GroupsBento() {
  const tp = useTranslations("products");
  const byId = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
  return (
    <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:gap-4 lg:auto-rows-[14.5rem] lg:grid-cols-4">
      {BENTO_ORDER.map((id, i) => {
        const c = byId[id];
        const b = BENTO[id];
        return (
          <li key={id} className={b.cls} data-reveal="soft" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
            <BentoTile c={c} name={tp(c.key as never)} countLabel={tp("productCount", { count: c.count })} big={b.big} />
          </li>
        );
      })}
    </ul>
  );
}

/* --------------------------------------------------------- 2 · Liste + sahne */

function GroupsListStage() {
  const tp = useTranslations("products");
  const t = useTranslations("home");
  const locale = useLocale();
  const [active, setActive] = useState(CATEGORIES[0].id);
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0];

  return (
    <>
      {/* Masaüstü: liste + sahne */}
      <div className="mt-12 hidden gap-12 lg:grid lg:grid-cols-12">
        <ul className="lg:col-span-6">
          {CATEGORIES.map((c) => {
            const on = c.id === active;
            return (
              <li key={c.id} className="border-b border-line first:border-t">
                <Link
                  href={localePath(locale, `/products/${c.id}`)}
                  onPointerEnter={() => setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                  aria-current={on ? "true" : undefined}
                  className="group flex items-baseline justify-between gap-6 py-3.5"
                >
                  <span
                    className={`flex items-center gap-3 text-[clamp(1.5rem,2.3vw,2.125rem)] font-bold leading-tight tracking-[-0.025em] transition-colors duration-500 ${
                      on ? "text-ink" : "text-ink-500 group-hover:text-ink-700"
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full bg-accent transition-transform duration-500 ease-out-expo ${on ? "scale-100" : "scale-0"}`} aria-hidden />
                    {tp(c.key as never)}
                  </span>
                  <span className={`text-ui-sm tabular transition-colors duration-500 ${on ? "text-ink" : "text-ink-600"}`}>
                    {tp("productCount", { count: c.count })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="lg:col-span-6">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-frame bg-cutout">
              {CATEGORIES.map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={c.id}
                  src={c.img2x}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                  className={`absolute inset-x-0 top-0 w-full transition-[opacity,transform,filter] duration-700 ease-out-expo ${
                    c.id === active ? "scale-100 opacity-100 blur-0" : "scale-[0.96] opacity-0 blur-[6px]"
                  }`}
                />
              ))}
              {/* Işık ürünün kendisinden: grup değişince önce çekirdek, sonra ortam ışığı yanar. */}
              <span key={`core-${active}`} aria-hidden className="light-core pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: stageLight(active).core }} />
              <span key={`amb-${active}`} aria-hidden className="light-ambient pointer-events-none absolute inset-0 mix-blend-multiply" style={{ background: stageLight(active).ambient }} />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-title-lg font-semibold" aria-live="polite">
                {tp(current.key as never)}
                <span className="ms-3 text-ui-sm font-normal text-ink-600 tabular">{tp("productCount", { count: current.count })}</span>
              </p>
              <ButtonPrimary href={localePath(locale, `/products/${current.id}`)}>{t("seeGroup")}</ButtonPrimary>
            </div>
          </div>
        </div>
      </div>

      {/* Mobil / tablet: yatay kaydırmalı karolar */}
      <ul className="-mx-gutter mt-10 flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter pb-4 md:-mx-gutter-md md:scroll-px-gutter-md md:px-gutter-md lg:hidden">
        {CATEGORIES.map((c) => (
          <li key={c.id} className="w-[64%] shrink-0 snap-start sm:w-[40%]">
            <Link href={localePath(locale, `/products/${c.id}`)} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-tile bg-cutout">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" loading="lazy" decoding="async" width={640} height={427} className="h-full w-full object-contain" />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-title font-semibold">{tp(c.key as never)}</span>
                <span className="text-label text-ink-600 tabular">{c.count}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ------------------------------------------------------------------ bölüm */

function Variant() {
  const [v, setV] = useState<string | null>(null);
  useEffect(() => setV(new URLSearchParams(window.location.search).get("groups")), []);
  return v === "2" ? <GroupsListStage /> : <GroupsBento />;
}

/**
 * `heading=false`: /products sayfasında başlık sayfanın kendi H1'i olduğundan bölüm başlığı ve
 * "Tüm ürünler" bağlantısı gösterilmez; erişilebilir ad `label` ile verilir.
 */
export default function ProductGroups({ heading = true, label }: { heading?: boolean; label?: string }) {
  return (
    <section
      className={heading ? "container-page py-section md:py-28" : "container-page pb-section md:pb-28"}
      {...(heading ? { "aria-labelledby": "home-categories" } : { "aria-label": label })}
      data-groups
    >
      {heading && <Heading />}
      <Variant />
    </section>
  );
}
