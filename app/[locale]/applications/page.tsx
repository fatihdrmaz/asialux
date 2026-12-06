import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import SpacesExplorer from "@/components/applications/SpacesExplorer";
import ProjectGallery from "@/components/applications/ProjectGallery";
import ContactCard from "@/components/home/ContactCard";
import { getAlternates, social } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "applications" });
  const title = t("title");
  const description = t("pageLead");
  return {
    title,
    description,
    alternates: getAlternates("applications", locale),
    ...social(locale, "applications", { title, description, images: [{ url: "/images/spaces/cafe-1400.webp", width: 1400, height: 934 }] }),
  };
}

export default async function ApplicationsPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("applications");

  return (
    <>
      <PageHeader title={t("title")} lead={t("pageLead")} />
      <SpacesExplorer />
      <ProjectGallery />
      <div className="pt-section">
        <ContactCard />
      </div>
    </>
  );
}
