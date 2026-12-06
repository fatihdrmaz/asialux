"use client";

/** Teklif kartı: koyu mürekkep kart, loş lobi fotoğrafı; WhatsApp (bağlama göre mesaj) ve telefon. */
import { useTranslations } from "next-intl";
import { ButtonOutline, ButtonPrimary } from "@/components/ui/Button";
import { CONTACT, whatsappUrl } from "@/data/site";
import { DEFAULT_MESSAGE, useWhatsAppMessage } from "@/contexts/WhatsAppMessageContext";

export default function ContactCard() {
  const t = useTranslations("home");
  const wa = useWhatsAppMessage();
  return (
    <section className="px-gutter pb-section pt-16 md:px-gutter-md" aria-labelledby="home-cta">
      <div className="relative mx-auto max-w-page overflow-hidden rounded-frame bg-ink px-6 py-16 text-paper md:px-16 md:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/spaces/lobby-800.webp" alt="" width={800} height={534} className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative max-w-xl" data-reveal="soft">
          <h2 id="home-cta" className="text-balance text-headline font-bold">
            {t("ctaTitle")}
          </h2>
          <p className="mt-4 max-w-prose text-pretty text-body text-paper/75">{t("ctaLead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonPrimary href={whatsappUrl(wa?.message ?? DEFAULT_MESSAGE)} tone="paper">
              {t("ctaWhatsApp")}
            </ButtonPrimary>
            <ButtonOutline href={CONTACT.phoneHref} tone="paper" magnet={false} icon={null}>
              <span dir="ltr" className="tabular">
                {CONTACT.phone}
              </span>
            </ButtonOutline>
          </div>
        </div>
      </div>
    </section>
  );
}
