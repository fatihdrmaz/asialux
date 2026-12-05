import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProjectStrip from "@/components/home/ProjectStrip";
import StatsBand, { type StatsBandVariant } from "@/components/home/StatsBand";
import ContactCard from "@/components/home/ContactCard";
import HomeBlogSection from "@/components/HomeBlogSection";
import { getAlternates, getBaseUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { allProducts } from "@/data/products";

type Props = { params: { locale: string } };

/**
 * Rakam + referans bandı: 1 "Künye" | 2 "Işık altında". Sahibin seçimi gelene kadar 2.
 * Ayrıntı: components/home/StatsBand.tsx
 */
const STATS_BAND_VARIANT: StatsBandVariant = 2;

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
      <CategoryGrid />
      <ProjectStrip />
      <StatsBand variant={STATS_BAND_VARIANT} />
      <HomeBlogSection locale={locale} />
      <ContactCard />
    </>
  );
}
