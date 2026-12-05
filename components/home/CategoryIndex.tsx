import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORY_IDS, getProductCountByCategory } from "@/data/products";
import { CATEGORY_IMAGES, categoryMessageKey } from "@/data/spaces";
import { localePath } from "@/lib/paths";

export default async function CategoryIndex() {
  const t = await getTranslations("home");
  const tp = await getTranslations("products");
  const locale = await getLocale();

  return (
    <section aria-labelledby="categories-title" className="bg-stone-50 py-20 md:py-section-lg">
      <div className="mx-auto max-w-page px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="categories-title" className="font-display text-display-lg font-medium" data-reveal="rise">
              {t("categoriesTitle")}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-stone-700 text-pretty" data-reveal="rise">
              {t("categoriesLead")}
            </p>
          </div>
          <Link
            href={localePath(locale, "/products")}
            className="group inline-flex items-center gap-2 text-[15px] font-medium underline decoration-stone-300 underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            {t("allProducts")}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
          {PRODUCT_CATEGORY_IDS.map((id, i) => {
            const name = tp(categoryMessageKey(id) as never);
            return (
              <li key={id} data-reveal="rise" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
                <Link href={localePath(locale, `/products/${id}`)} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/categories/web/${CATEGORY_IMAGES[id]}.webp`}
                      alt=""
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain p-[8%] mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-stone-300 pt-3">
                    <h3 className="font-display text-xl leading-tight md:text-2xl">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px] rtl:bg-right-bottom">
                        {name}
                      </span>
                    </h3>
                    <span className="tabular shrink-0 text-[13px] text-stone-600">
                      {tp("productCount", { count: getProductCountByCategory(id) })}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
