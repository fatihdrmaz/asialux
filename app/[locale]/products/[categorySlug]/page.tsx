import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import PageHeader from "@/components/site/PageHeader";
import CategoryBrowser from "@/components/products/CategoryBrowser";
import SetWhatsAppCategoryMessage from "@/components/SetWhatsAppCategoryMessage";
import JsonLd from "@/components/JsonLd";
import { PRODUCT_CATEGORY_IDS, getProductsByCategory } from "@/data/products";
import { CATEGORY_IMAGES, categoryMessageKey } from "@/data/categories";
import { buildCards } from "@/lib/catalog";
import { breadcrumbLd, getAlternates, getBaseUrl, social, WEBSITE_ID } from "@/lib/seo";
import { localePath } from "@/lib/paths";

type Props = { params: { locale: string; categorySlug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, categorySlug } = params;
  const tp = await getTranslations({ locale, namespace: "products" });
  const tc = await getTranslations({ locale, namespace: "catalog" });
  const ts = await getTranslations({ locale, namespace: "seo" });
  const key = categoryMessageKey(categorySlug);
  const title = tp(key as never);
  // <title>: grup adı + arama terimleri (H1 kısa kalır); açıklama: grup girişi + doküman / teklif cümlesi
  const seoTitle = ts.has(`categoryTitle.${key}` as never) ? ts(`categoryTitle.${key}` as never) : title;
  const description = `${tc(`lead.${key}` as never, { count: getProductsByCategory(categorySlug).length })} ${ts("categoryDescSuffix")}`;
  return {
    title: seoTitle,
    description,
    alternates: getAlternates(`products/${categorySlug}`, locale),
    ...social(locale, `products/${categorySlug}`, {
      title: seoTitle,
      description,
      images: [{ url: `/images/categories/web/${CATEGORY_IMAGES[categorySlug]}-1200.webp`, width: 1200, height: 800, alt: title }],
    }),
  };
}

export default async function CategoryProductsPage({ params }: Props) {
  const { locale, categorySlug } = params;
  setRequestLocale(locale);
  const tp = await getTranslations("products");
  const tc = await getTranslations("catalog");
  const tn = await getTranslations("nav");

  const products = getProductsByCategory(categorySlug);
  if (products.length === 0) notFound();

  const key = categoryMessageKey(categorySlug);
  const title = tp(key as never);
  const cards = buildCards(products);
  const img = CATEGORY_IMAGES[categorySlug];
  const base = getBaseUrl();

  const listLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${base}${localePath(locale, `/products/${categorySlug}`)}`,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID() },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: cards.length,
      itemListElement: cards.slice(0, 50).map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${base}${localePath(locale, `/products/${categorySlug}/${c.id}`)}`,
        name: c.code,
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          listLd,
          breadcrumbLd(locale, [
            { name: tn("products"), path: "/products" },
            { name: title, path: `/products/${categorySlug}` },
          ]),
        ]}
      />
      <SetWhatsAppCategoryMessage categoryName={title} />
      <PageHeader
        navLabel={tn("breadcrumb")}
        crumbs={[{ href: localePath(locale, "/products"), label: tn("products") }, { label: title }]}
        title={title}
        lead={tc(`lead.${key}` as never, { count: products.length })}
        aside={
          <div className="relative hidden overflow-hidden rounded-frame bg-cutout md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/categories/web/${img}-1200.webp`}
              srcSet={`/images/categories/web/${img}-640.webp 640w, /images/categories/web/${img}-1200.webp 1200w`}
              sizes="(min-width:1024px) 40vw, 100vw"
              alt=""
              width={1200}
              height={800}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-contain lg:aspect-[16/10]"
            />
          </div>
        }
      />
      <section className="container-page pb-section md:pb-28" aria-label={tc("listLabel", { name: title })}>
        <CategoryBrowser cards={cards} groupName={title} />
      </section>
    </>
  );
}

export function generateStaticParams() {
  return PRODUCT_CATEGORY_IDS.map((categorySlug) => ({ categorySlug }));
}
