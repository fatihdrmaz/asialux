"use client";

import { useTranslations } from "next-intl";

/** Harita: yuvarlak çerçeve, tembel yüklenen Google Maps gömmesi. */
export default function ContactMap() {
  const t = useTranslations("contact");
  return (
    <section aria-labelledby="map-title">
      <h2 id="map-title" className="text-headline-sm font-bold">
        {t("location")}
      </h2>
      <div className="mt-8 aspect-[4/3] overflow-hidden rounded-frame bg-surface md:aspect-[21/9]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d24079.553131321598!2d28.971789000000005!3d41.026478!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9297112b487%3A0x93840e0d68faef17!2sAsialux%20Ayd%C4%B1nlatma!5e0!3m2!1str!2str!4v1772242286512!5m2!1str!2str"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t("mapTitle")}
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
