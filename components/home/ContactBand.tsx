import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { localePath } from "@/lib/paths";

const WHATSAPP = "905337816505";

export default async function ContactBand() {
  const t = await getTranslations("home");
  const tf = await getTranslations("footer");
  const tc = await getTranslations("contact");
  const tpd = await getTranslations("productDetail");
  const locale = await getLocale();
  const waText = tpd("whatsappQuote");

  return (
    <section aria-labelledby="contact-band-title" className="bg-stone-100">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-band-title" className="font-display text-display-lg font-medium text-balance" data-reveal="rise">
            {t("ctaTitle")}
          </h2>
          <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-stone-700" data-reveal="rise">
            {t("ctaLead")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-stone-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t("ctaWhatsApp")}
            </a>
            <a
              href="tel:+902122440605"
              className="inline-flex items-center gap-2.5 rounded-full border border-stone-400 px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {t("ctaCall")}
            </a>
            <Link
              href={localePath(locale, "/contact")}
              className="group inline-flex items-center gap-2 px-2 py-3.5 text-[15px] font-medium underline decoration-stone-400 underline-offset-[6px] hover:decoration-ink"
            >
              {t("ctaForm")}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
        <dl className="grid content-end gap-6 text-[15px] sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          <div>
            <dt className="text-[13px] font-medium text-stone-600">{tf("contact")}</dt>
            <dd className="mt-2 space-y-1">
              <a href="tel:+902122440605" className="tabular block hover:underline">
                <span dir="ltr">{tf("phoneValue1")}</span>
              </a>
              <a href="tel:+905337816505" className="tabular block hover:underline">
                <span dir="ltr">{tf("phoneValue2")}</span>
              </a>
              <a href={`mailto:${tf("emailValue")}`} className="block hover:underline">
                {tf("emailValue")}
              </a>
            </dd>
          </div>
          <div>
            <dt className="sr-only">{tc("address")}</dt>
            <dd className="whitespace-pre-line leading-relaxed text-stone-700">{tf("addressValue")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
