"use client";

/**
 * Ürün grupları: kesit karoları (2 / 3 / 4 kolon).
 * Hover / klavye odağında iki aşamalı "ışık yanması": önce çekirdek parlama (0.5 sn, 0.75 → 1),
 * sonra ortam ışığı (1.3 sn, 100 ms gecikmeli); görsel 1.045 ölçeklenir, ok halkası belirir.
 */
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { ButtonOutline } from "@/components/ui/Button";
import { CATEGORIES } from "@/data/categories";
import { localePath } from "@/lib/paths";

const AMBIENT = "radial-gradient(75% 70% at 50% 38%, rgb(var(--light-soft) / 0.55), rgb(var(--light-soft) / 0) 72%)";
const CORE = "radial-gradient(26% 24% at 50% 38%, rgb(var(--light) / 0.85), rgb(var(--light) / 0) 70%)";

function GlowTile({ href, img, name, count, countLabel }: { href: string; img: string; name: string; count: number; countLabel: string }) {
  return (
    <Link href={href} className="group block rounded-tile">
      <div className="relative isolate overflow-hidden rounded-tile bg-cutout">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity delay-100 duration-[1300ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
          style={{ background: AMBIENT }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 scale-75 opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
          style={{ background: CORE }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt=""
          loading="lazy"
          decoding="async"
          width={640}
          height={480}
          className="relative aspect-[4/3] w-full object-cover mix-blend-multiply transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045]"
        />
        <span className="absolute bottom-3 end-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-chip transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-title font-semibold">{name}</h3>
        <span className="text-label text-ink-600 tabular">
          <span aria-hidden>{count}</span>
          <span className="sr-only">{countLabel}</span>
        </span>
      </div>
    </Link>
  );
}

export default function CategoryGrid() {
  const t = useTranslations("home");
  const tp = useTranslations("products");
  const locale = useLocale();
  return (
    <section className="container-page py-section md:py-28" aria-labelledby="home-categories">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="home-categories" className="max-w-[16ch] text-balance text-headline font-bold" data-reveal="soft">
          {t("categoriesTitle")}
        </h2>
        <ButtonOutline href={localePath(locale, "/products")}>{t("allProducts")}</ButtonOutline>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} data-reveal="soft" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
            <GlowTile
              href={localePath(locale, `/products/${c.id}`)}
              img={c.img}
              name={tp(c.key as never)}
              count={c.count}
              countLabel={tp("productCount", { count: c.count })}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
