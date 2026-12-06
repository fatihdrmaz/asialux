import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/site/PageHeader";
import ContactCard from "@/components/home/ContactCard";
import { getAlternates, social } from "@/lib/seo";

/**
 * Montaj, güvenlik ve garanti: ürün sayfalarında tekrar eden uyarı / garanti metninin tek ve özgün sürümü
 * (docs/seo/care-page.md). Bilgi bütün ürün gruplarında aynıydı; ürün sayfalarında özet + bu sayfaya bağlantı kalır.
 */
type Props = { params: { locale: string } };
type Section = { title: string; items: string[] };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "care" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  return {
    title,
    description,
    alternates: getAlternates("installation-safety-warranty", locale),
    ...social(locale, "installation-safety-warranty", { title, description }),
  };
}

export default async function CarePage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("care");
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="container-page grid gap-12 pb-section md:pb-28 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          {sections.map((s, i) => (
            <section key={s.title} aria-labelledby={`care-${i}`}>
              <h2 id={`care-${i}`} className="text-headline-sm font-bold">
                {s.title}
              </h2>
              <ul className="mt-6 space-y-4 border-t border-ink pt-6 text-pretty text-body text-ink-700">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <ContactCard />
    </>
  );
}
