"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";

interface AccordionSection {
  title?: string;
  intro?: string;
  items: string[];
}

interface ProductWarningsAccordionProps {
  mountingTitle?: string;
  importantTitle?: string;
  warrantyTitle?: string;
  mounting?: { intro?: string; items: string[] };
  important?: { items: string[] };
  warranty?: { title?: string; items: string[] };
}

export default function ProductWarningsAccordion({
  mountingTitle,
  importantTitle,
  warrantyTitle,
  mounting,
  important,
  warranty,
}: ProductWarningsAccordionProps) {
  const t = useTranslations("productDetail");
  const [openId, setOpenId] = useState<string | null>(null);

  const sections: { id: string; title: string; section: AccordionSection }[] = [];
  if (mounting && mounting.items.length > 0) {
    sections.push({
      id: "montaj",
      title: mountingTitle ?? t("mountingWarnings"),
      section: { intro: mounting.intro, items: mounting.items },
    });
  }
  if (important && important.items.length > 0) {
    sections.push({
      id: "onemli",
      title: importantTitle ?? t("importantWarnings"),
      section: { items: important.items },
    });
  }
  if (warranty && warranty.items.length > 0) {
    sections.push({
      id: "garanti",
      title: warranty.title ?? warrantyTitle ?? t("warrantyTerms"),
      section: { items: warranty.items },
    });
  }

  if (sections.length === 0) return null;

  return (
    <div className="border-t border-ink-300">
      {sections.map(({ id, title, section }) => {
        const isOpen = openId === id;
        const panelId = `warn-panel-${id}`;
        return (
          <div key={id} className="border-b border-ink-300">
            <h2>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-start text-xl transition-colors hover:text-ink-700 md:text-2xl font-semibold tracking-[-0.02em]"
              >
                {title}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-500 transition-transform duration-500 ease-out-expo ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </h2>
            <div
              id={panelId}
              hidden={!isOpen}
              className="pb-8 text-[15px] leading-relaxed text-ink-700"
            >
              {section.intro && <p className="mb-4 max-w-[72ch] font-medium text-ink">{section.intro}</p>}
              <ul className="max-w-[72ch] space-y-2.5">
                {section.items.map((item, i) => (
                  <li key={i} className="relative ps-5 before:absolute before:start-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-ink-400">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
