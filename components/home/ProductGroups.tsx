"use client";

/**
 * Ürün grupları — "Bento" (sahip kararı 2026-12-06).
 * Büyük gruplar (Sıva Altı, Sarkıt, Dış Mekan) büyük karolar. Hover / odakta ürünün ışığı yanar
 * (iki aşamalı: çekirdek + ortam), ardından karo yavaşça grubun uygulama fotoğrafına geçer. Fotoğraf yalnız
 * o ürün tipini gerçekten gösteren gruplarda var (data/categories.ts › APPLICATION_PHOTOS).
 */
import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { ButtonOutline } from "@/components/ui/Button";
import { APPLICATION_PHOTOS, CATEGORIES } from "@/data/categories";
import { localePath } from "@/lib/paths";

type Category = (typeof CATEGORIES)[number];

const AMBIENT = "radial-gradient(75% 70% at 50% 45%, rgb(var(--light-soft) / 0.55), rgb(var(--light-soft) / 0) 72%)";
const CORE = "radial-gradient(26% 24% at 50% 45%, rgb(var(--light) / 0.85), rgb(var(--light) / 0) 70%)";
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

/* ------------------------------------------------------------------ Bento */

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

/* ------------------------------------------------------------------ bölüm */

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
      <GroupsBento />
    </section>
  );
}
