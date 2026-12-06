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
import { getAlternates, getBaseUrl, social, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PRODUCT_TOTAL } from "@/data/claims";
import { CONTACT, POSTAL_ADDRESS, SOCIAL } from "@/data/site";

type Props = { params: { locale: string } };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const th = await getTranslations({ locale, namespace: "home" });
  const ts = await getTranslations({ locale, namespace: "seo" });
  // Ana sayfa başlığı marka + ana terimlerle başlar ("| Asialux" şablonu eklenmez)
  const title = ts("homeTitle");
  const description = th("heroLead", { count: PRODUCT_TOTAL.label });
  return {
    title: { absolute: title },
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
    "@id": ORGANIZATION_ID(),
    name: "Asialux",
    alternateName: ["Asialux Aydınlatma", "Asialux Lighting"],
    url: base,
    // Google logo kuralı: en az 112×112 px. logo-w.webp 405×70 olduğu için beyaz zeminli kare türevi kullanılır.
    logo: { "@type": "ImageObject", url: `${base}/images/logo-square.png`, width: 480, height: 480 },
    description: "Premium LED lighting solutions: track spot, recessed, surface-mounted, pendant, outdoor and industrial lighting.",
    foundingDate: "2022",
    email: CONTACT.email,
    telephone: CONTACT.phone.replace(/\s+/g, ""),
    address: { "@type": "PostalAddress", ...POSTAL_ADDRESS },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: CONTACT.phone.replace(/\s+/g, ""),
        email: CONTACT.email,
        availableLanguage: ["Turkish", "English", "Arabic"],
      },
    ],
    sameAs: SOCIAL.map((s) => s.href),
  };
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    name: "Asialux",
    alternateName: ["Asialux Aydınlatma", "Asialux Lighting"],
    url: `${base}/`,
    publisher: { "@id": ORGANIZATION_ID() },
    inLanguage: ["tr", "en", "ar"],
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${base}/products/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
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
