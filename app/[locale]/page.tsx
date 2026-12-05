import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import HomeHero from "@/components/home/HomeHero";
import StatsLedger from "@/components/home/StatsLedger";
import SpacesExplorer from "@/components/home/SpacesExplorer";
import CategoryIndex from "@/components/home/CategoryIndex";
import ProjectFeature from "@/components/home/ProjectFeature";
import ReferencesRow from "@/components/home/ReferencesRow";
import ContactBand from "@/components/home/ContactBand";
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
      <HomeHero />
      <StatsLedger />
      <SpacesExplorer />
      <CategoryIndex />
      <ProjectFeature />
      <ReferencesRow />
      <HomeBlogSection locale={locale} />
      <ContactBand />
    </>
  );
}
