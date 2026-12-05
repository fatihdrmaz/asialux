import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowDown, ArrowRight } from "lucide-react";
import { allProducts } from "@/data/products";
import { HERO_PHOTO } from "@/data/spaces";
import { localePath } from "@/lib/paths";
import Photo from "@/components/motion/Photo";
import Hotspot from "./Hotspot";

export default async function HomeHero() {
  const t = await getTranslations("home");
  const locale = await getLocale();
  const count = allProducts.length;

  return (
    <section className="pt-28 md:pt-36" aria-labelledby="home-hero-title">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-8 px-5 pb-10 md:px-10 md:pb-14 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1
          id="home-hero-title"
          className="font-display text-display-xl font-medium text-balance lg:col-span-7"
        >
          {t("heroTitle")}
        </h1>
        <div className="lg:col-span-4 lg:col-start-9 lg:pb-3">
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-stone-700 text-pretty">
            {t("heroLead", { count })}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={localePath(locale, "/products")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-stone-800"
            >
              {t("heroPrimary")}
              <ArrowRight
                className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                aria-hidden
              />
            </Link>
            <a
              href="#mekanlar"
              className="group inline-flex items-center gap-2 py-2 text-[15px] font-medium text-ink underline decoration-stone-300 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              {t("heroSecondary")}
              <ArrowDown className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <Photo
        name={HERO_PHOTO.image}
        alt={t("heroPhotoAlt")}
        width={HERO_PHOTO.width}
        height={HERO_PHOTO.height}
        sizes="100vw"
        priority
        parallax={4}
      >
        {HERO_PHOTO.hotspots.map((s) => (
          <Hotspot key={`${s.category}-${s.x}`} spot={s} />
        ))}
      </Photo>
    </section>
  );
}
