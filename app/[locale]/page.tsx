import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Hero from "@/components/home/Hero";
import ProductGroups from "@/components/home/ProductGroups";
import ProjectStrip from "@/components/home/ProjectStrip";
import StatsBand from "@/components/home/StatsBand";
import ContactCard from "@/components/home/ContactCard";
import LightCompare from "@/components/home/LightCompare";
import ProductionBand from "@/components/home/ProductionBand";
import Reasons from "@/components/home/Reasons";
import HomeBlogSection from "@/components/HomeBlogSection";
import { getAlternates, getBaseUrl, social } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PRODUCT_TOTAL } from "@/data/claims";

type Props = { params: { locale: string } };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const th = await getTranslations({ locale, namespace: "home" });
  const title = t("title");
  const description = th("heroLead", { count: PRODUCT_TOTAL.label });
  return {
    title,
    description,
    alternates: getAlternates("", locale),
    ...social(locale, "", { title, description }),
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
      {/*
        Sıra ve gerekçe (docs/design/phase-1/homepage-order.md):
        ne (gruplar) → ışığın farkı (karşılaştırma) → nasıl üretiyoruz (koyu üretim bandı) → neden biz (nedenler)
        → kanıt (rakamlar + markalar, koyu) → nerede (projeler) → okuma → iletişim. İki koyu bant arasında açık
        "nedenler" bölümü var; art arda gelmezler.
      */}
      <Hero />
      <ProductGroups />
      <LightCompare />
      <ProductionBand />
      <Reasons locale={locale} />
      <StatsBand />
      <ProjectStrip />
      <HomeBlogSection locale={locale} />
      <ContactCard />
    </>
  );
}
