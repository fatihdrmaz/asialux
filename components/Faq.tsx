"use client";

/** Sık sorulan sorular: düz akordeon (içerik JS olmadan da erişilebilir; ilk soru açık). */
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";

export default function Faq() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [1, 2, 3, 4].map((n) => ({ q: t(`q${n}` as never), a: t(`a${n}` as never) }));

  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-headline-sm font-bold">
        {t("title")}
      </h2>
      <div className="mt-8 border-t border-ink">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-start text-title font-semibold transition-colors hover:text-ink-700"
                >
                  {f.q}
                  <ChevronDown className={`h-5 w-5 shrink-0 text-ink-600 transition-transform duration-500 ease-out-expo ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </h3>
              <div id={`faq-${i}`} hidden={!isOpen} className="max-w-[68ch] pb-6 text-pretty text-body text-ink-700">
                {f.a}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
