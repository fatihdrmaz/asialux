"use client";

/**
 * Koyu üretim bandı: solda anlatım + dört teknik nokta (iddialar data/claims.ts'ten; onaylanmamış olan
 * özgül değer yerine genel ama doğru ifade gösterilir), sağda üst üste binen iki kare: Asialux kafe projesi
 * (fotoğraftaki sarkıt MS 181, eşleşme tablosuna göre doğrudan) ve LUCA MR 1001 kesiti. Kod kartları gerçek
 * ürün sayfalarına gider. Band 2 (rakamlar) ile art arda gelmez.
 */
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { CLAIMS, claimKey, type Claim } from "@/data/claims";
import { localePath } from "@/lib/paths";
import { productVariant } from "@/lib/productImages";

function CodeChip({ href, img, code, meta, className = "" }: { href: string; img: string; code: string; meta: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`group absolute z-10 flex items-center gap-3 rounded-2xl bg-paper p-2 pe-4 text-ink shadow-float transition-transform duration-500 ease-out-expo hover:-translate-y-0.5 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={productVariant(img, 400)} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-xl bg-cutout object-cover" />
      <span className="min-w-0">
        <bdi className="block text-ui font-semibold tabular">{code}</bdi>
        <span className="block truncate text-label text-ink-600">{meta}</span>
      </span>
      <ArrowUpRight className="ms-1 h-4 w-4 shrink-0 text-ink-600 transition-colors group-hover:text-ink rtl:-scale-x-100" aria-hidden />
    </Link>
  );
}

export default function ProductionBand() {
  const t = useTranslations("production");
  const tp = useTranslations("products");
  const locale = useLocale();
  const points: Claim[] = [CLAIMS.cri, CLAIMS.aluminium, CLAIMS.macadam, CLAIMS.ownProduction];

  return (
    <section className="bg-ink text-paper" aria-labelledby="production-title">
      <div className="container-page grid items-center gap-14 py-section md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="production-title" className="max-w-[16ch] text-balance text-headline font-bold" data-reveal="soft">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-[52ch] text-pretty text-body text-paper/75">{t("lead")}</p>
          <dl className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {points.map((c) => {
              const k = claimKey(c);
              return (
                <div key={c.key} className="flex flex-col border-t border-paper/20 pt-4">
                  <dt className="text-title font-semibold">{t(`${k}.title` as never, { value: c.value ?? "" })}</dt>
                  <dd className="mt-2 text-pretty text-ui-sm leading-relaxed text-paper/70">{t(`${k}.text` as never, { value: c.value ?? "" })}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative ms-auto w-[86%] overflow-hidden rounded-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/spaces/cafe-1400.webp"
              srcSet="/images/spaces/cafe-800.webp 800w, /images/spaces/cafe-1400.webp 1400w"
              sizes="(min-width:1024px) 42vw, 86vw"
              alt={t("photoAlt")}
              width={1400}
              height={934}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="relative -mt-[22%] w-[52%] overflow-hidden rounded-card border-4 border-ink bg-cutout">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/categories/web/ray-spot-640.webp" alt="" width={640} height={427} loading="lazy" decoding="async" className="aspect-square w-full object-contain" />
          </div>
          <CodeChip
            href={localePath(locale, "/products/pendant/ms-181")}
            img="/images/products/sarkit/MS%20181/001-ms-181.jpg"
            code="MS 181"
            meta={tp("pendant")}
            className="end-0 top-6 md:-end-4"
          />
          <CodeChip
            href={localePath(locale, "/products/ray-spot/mr-1001")}
            img="/images/products/ray-spot/MR%201001/001-luca-serisi-mr-1001-ray-spot.jpg"
            code="MR 1001"
            meta={`LUCA · ${tp("raySpot")}`}
            className="bottom-4 start-[34%]"
          />
        </div>
      </div>
    </section>
  );
}
