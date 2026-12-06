import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import StatsBand from "@/components/home/StatsBand";
import Certificates from "@/components/Certificates";
import ContactCard from "@/components/home/ContactCard";
import { getAlternates, social } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const title = t("title");
  const description = t("storyIntro");
  return {
    title,
    description,
    alternates: getAlternates("about", locale),
    ...social(locale, "about", { title, description, images: [{ url: "/images/aboutus/about-hero-1600.webp", width: 1300, height: 652 }] }),
  };
}

function Photo({ name, priority = false, className = "" }: { name: string; priority?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/aboutus/${name}-1600.webp`}
      srcSet={`/images/aboutus/${name}-800.webp 800w, /images/aboutus/${name}-1600.webp 1600w`}
      sizes="(min-width:1024px) 50vw, 100vw"
      alt=""
      width={1536}
      height={1024}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`w-full rounded-frame object-cover ${className}`}
    />
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");

  return (
    <>
      <PageHeader title={t("title")} lead={t("storyIntro")} />

      <div className="container-page">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aboutus/about-hero-1600.webp"
          srcSet="/images/aboutus/about-hero-800.webp 800w, /images/aboutus/about-hero-1600.webp 1300w"
          sizes="100vw"
          alt=""
          width={1300}
          height={652}
          fetchPriority="high"
          className="aspect-[16/9] w-full rounded-frame object-cover md:aspect-[21/9]"
        />
      </div>

      <section className="container-page grid gap-10 py-section md:py-28 lg:grid-cols-12 lg:gap-14" aria-labelledby="about-story">
        <div className="lg:col-span-5">
          <h2 id="about-story" className="text-headline font-bold">
            {t("storyTitle")}
          </h2>
        </div>
        <div className="max-w-[52ch] space-y-5 text-pretty text-body text-ink-700 lg:col-span-7">
          <p>{t("storyP1")}</p>
          <p>{t("storyP2")}</p>
        </div>
      </section>

      <StatsBand />

      <section className="container-page grid items-center gap-10 py-section md:py-28 lg:grid-cols-12 lg:gap-14" aria-labelledby="about-quality">
        <div className="lg:col-span-6">
          <Photo name="about-quality" />
        </div>
        <div className="lg:col-span-6">
          <h2 id="about-quality" className="text-headline font-bold">
            {t("qualityTitle")}
          </h2>
          <p className="mt-6 max-w-[56ch] text-pretty text-title-lg font-semibold leading-snug">{t("qualityIntro")}</p>
          <div className="mt-5 max-w-[52ch] space-y-5 text-pretty text-body text-ink-700">
            <p>{t("qualityP1")}</p>
            <p>{t("qualityP2")}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface" aria-labelledby="about-production">
        <div className="container-page grid items-center gap-10 py-section md:py-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:order-2 lg:col-span-6">
            <Photo name="about-production" />
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <h2 id="about-production" className="text-headline font-bold">
              {t("productionTitle")}
            </h2>
            <div className="mt-6 max-w-[52ch] space-y-5 text-pretty text-body text-ink-700">
              <p>{t("productionP1")}</p>
              <p>{t("productionP2")}</p>
            </div>
          </div>
        </div>
      </section>

      <Certificates />
      <ContactCard />
    </>
  );
}
