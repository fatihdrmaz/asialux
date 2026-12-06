import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import ContactForm from "@/components/ContactForm";
import ContactMap from "@/components/ContactMap";
import Faq from "@/components/Faq";
import { ButtonPrimary } from "@/components/ui/Button";
import { CONTACT, whatsappUrl } from "@/data/site";
import { getAlternates, social } from "@/lib/seo";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "contact" });
  const title = t("title");
  const description = t("pageLead");
  return {
    title,
    description,
    alternates: getAlternates("contact", locale),
    ...social(locale, "contact", { title, description }),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const th = await getTranslations("home");

  const row = "flex items-start gap-4 border-t border-paper/15 py-5";
  const icon = "mt-0.5 h-5 w-5 shrink-0 text-paper/70";

  return (
    <>
      <PageHeader title={t("title")} lead={t("pageLead")} />

      <section className="container-page grid gap-10 pb-section lg:grid-cols-12 lg:gap-14" aria-labelledby="form-title">
        <div className="lg:col-span-7">
          <h2 id="form-title" className="mb-8 text-headline-sm font-bold">
            {t("formTitle")}
          </h2>
          <ContactForm />
        </div>

        <aside className="lg:col-span-5" aria-labelledby="info-title">
          <div className="rounded-frame bg-ink p-6 text-paper md:p-10">
            <h2 id="info-title" className="text-title-lg font-semibold">
              {t("infoTitle")}
            </h2>
            <div className="mt-6">
              <ButtonPrimary href={whatsappUrl()} tone="paper" icon={<MessageCircle className="h-4 w-4" aria-hidden />}>
                {th("ctaWhatsApp")}
              </ButtonPrimary>
            </div>
            <dl className="mt-8">
              <div className={row}>
                <Phone className={icon} aria-hidden />
                <div>
                  <dt className="text-label text-paper/70">{t("phoneLabel")}</dt>
                  <dd className="mt-1 space-y-1 text-ui tabular">
                    <a href={CONTACT.phoneHref} className="block hover:underline" dir="ltr">
                      {CONTACT.phone}
                    </a>
                    <a href={CONTACT.mobileHref} className="block hover:underline" dir="ltr">
                      {CONTACT.mobile}
                    </a>
                  </dd>
                </div>
              </div>
              <div className={row}>
                <Mail className={icon} aria-hidden />
                <div>
                  <dt className="text-label text-paper/70">{t("emailLabel")}</dt>
                  <dd className="mt-1 text-ui">
                    <a href={`mailto:${CONTACT.email}`} className="hover:underline">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className={row}>
                <MapPin className={icon} aria-hidden />
                <div>
                  <dt className="text-label text-paper/70">{t("address")}</dt>
                  <dd className="mt-1 whitespace-pre-line text-ui">{t("addressValue")}</dd>
                </div>
              </div>
              <div className={`${row} pb-0`}>
                <Clock className={icon} aria-hidden />
                <div>
                  <dt className="text-label text-paper/70">{t("workingHoursTitle")}</dt>
                  <dd className="mt-1 space-y-1 text-ui">
                    <p>{t("workingHoursWeekday")}</p>
                    <p>{t("workingHoursSaturday")}</p>
                    <p>{t("workingHoursSunday")}</p>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      <div className="container-page pb-section">
        <ContactMap />
      </div>
      <div className="container-page grid pb-section md:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Faq />
        </div>
      </div>
    </>
  );
}
