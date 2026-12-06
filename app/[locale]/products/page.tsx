import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import ProductGroups from "@/components/home/ProductGroups";
import ProductCodeSearch from "@/components/ProductCodeSearch";
import { PRODUCT_CATEGORY_IDS } from "@/data/products";
import { PRODUCT_TOTAL } from "@/data/claims";
import { getAlternates, social } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "catalog" });
  const ts = await getTranslations({ locale, namespace: "seo" });
  const title = ts("productsTitle");
  const description = t("productsLead", { count: PRODUCT_TOTAL.label, groups: PRODUCT_CATEGORY_IDS.length });
  return {
    title,
    description,
    alternates: getAlternates("products", locale),
    ...social(locale, "products", { title, description, images: [{ url: "/images/categories/web/ray-spot-1200.webp", width: 1200, height: 800 }] }),
  };
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const tp = await getTranslations("products");

  return (
    <>
      <PageHeader
        title={t("productsTitle")}
        lead={t("productsLead", { count: PRODUCT_TOTAL.label, groups: PRODUCT_CATEGORY_IDS.length })}
      >
        <div className="mt-8 max-w-xl">
          <ProductCodeSearch />
          <p className="mt-3 text-label text-ink-600">{tp("searchByCodeHint")}</p>
        </div>
      </PageHeader>
      <ProductGroups heading={false} label={t("groupsLabel")} />
    </>
  );
}
