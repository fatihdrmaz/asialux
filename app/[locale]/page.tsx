import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Hero from "@/components/home/Hero";
import { Suspense } from "react";
import ProductGroups, { GroupsBento, ProductGroupsVariant } from "@/components/home/ProductGroups";
import ProjectStrip from "@/components/home/ProjectStrip";
import StatsBand from "@/components/home/StatsBand";
import ContactCard from "@/components/home/ContactCard";
import HomeBlogSection from "@/components/HomeBlogSection";
import { getAlternates, getBaseUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { allProducts } from "@/data/products";

type Props = { params: { locale: string } };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const th = await getTranslations({ locale, namespace: "home" });
  const title = t("title");
  const description = th("heroLead", { count: allProducts.length });
  return {
    title,
    description,
    alternates: getAlternates("", locale),
    openGraph: { title, description },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  const base = getBaseUrl();
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: "Asialux",
    url: base,
    logo: `${base}/images/logo-w.webp`,
    description: "Premium LED lighting solutions: track spot, recessed, surface-mounted, pendant, outdoor and industrial lighting.",
    sameAs: [
      "https://instagram.com/asialux",
      "https://facebook.com/asialux",
      "https://linkedin.com/company/asialux",
    ],
  };
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Asialux",
    url: base,
    publisher: { "@id": `${base}/#organization` },
    inLanguage: ["tr", "en", "ar"],
  };

  return (
    <>
      <JsonLd data={[organizationLd, websiteLd]} />
      <Hero />
      {/* Ürün grupları: ?groups=1 (Bento, varsayılan) | ?groups=2 (Liste + sahne). Sahip seçince tek varyant kalır. */}
      <ProductGroups>
        <Suspense fallback={<GroupsBento />}>
          <ProductGroupsVariant />
        </Suspense>
      </ProductGroups>
      <ProjectStrip />
      <StatsBand />
      <HomeBlogSection locale={locale} />
      <ContactCard />
    </>
  );
}
