import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import ProductCodeSearch from "@/components/ProductCodeSearch";
import ProductCard from "@/components/products/ProductCard";
import { searchProducts } from "@/data/products";
import { categoryMessageKey } from "@/data/categories";
import { buildCards } from "@/lib/catalog";
import { getAlternates, social } from "@/lib/seo";
import { localePath } from "@/lib/paths";

type Props = {
  params: { locale: string };
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = params;
  const { q } = await searchParams;
  const t = await getTranslations({ locale, namespace: "products" });
  const title = q ? t("searchResultsTitle", { query: q }) : t("searchTitle");
  return {
    title,
    // İç arama sonuçları dizine alınmaz (ince / sonsuz varyasyonlu sayfa); ürün linkleri izlenir.
    robots: { index: false, follow: true },
    alternates: getAlternates("products/search", locale),
    ...social(locale, "products/search", { title }),
  };
}

export default async function ProductSearchPage({ params, searchParams }: Props) {
  const { locale } = params;
  const { q } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const tn = await getTranslations("nav");

  const query = (q ?? "").trim();
  const products = query ? searchProducts(query) : [];
  const cards = buildCards(products);

  return (
    <>
      <PageHeader
        navLabel={tn("breadcrumb")}
        crumbs={[{ href: localePath(locale, "/products"), label: tn("products") }, { label: t("searchTitle") }]}
        title={query ? t("searchResultsTitle", { query }) : t("searchTitle")}
        lead={query ? t("searchResultsCount", { count: products.length }) : t("searchHint")}
      >
        <div className="mt-8 max-w-xl">
          <ProductCodeSearch initialQuery={query} />
        </div>
      </PageHeader>
      <section className="container-page pb-section md:pb-28" aria-label={t("searchTitle")}>
        {query && cards.length === 0 && (
          <div className="rounded-frame bg-surface px-6 py-16 text-center">
            <p className="text-title-lg font-semibold">{t("searchByCodeNotFound")}</p>
            <p className="mx-auto mt-2 max-w-prose text-body text-ink-600">{t("searchByCodeHint")}</p>
          </div>
        )}
        <h2 className="sr-only">{t("searchTitle")}</h2>
        {cards.length > 0 && (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 border-t border-line pt-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {cards.map((c, i) => (
              <li key={`${c.categorySlug}-${c.id}`}>
                <ProductCard
                  card={c}
                  href={localePath(locale, `/products/${c.categorySlug}/${c.id}`)}
                  groupName={t(categoryMessageKey(c.categorySlug) as never)}
                  priority={i < 4}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
