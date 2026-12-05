"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Instagram, Facebook, Linkedin } from "lucide-react";
import { PRODUCT_CATEGORY_IDS } from "@/data/products";
import { categoryMessageKey } from "@/data/spaces";
import { localePath } from "@/lib/paths";

const SOCIAL = [
  { href: "https://instagram.com/asialux", label: "Instagram", Icon: Instagram },
  { href: "https://facebook.com/asialux", label: "Facebook", Icon: Facebook },
  { href: "https://linkedin.com/company/asialux", label: "LinkedIn", Icon: Linkedin },
];

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tProducts = useTranslations("products");
  const locale = useLocale();
  const lp = (p: string) => localePath(locale, p);
  const pathname = usePathname();

  const linkCls = "text-stone-700 transition-colors hover:text-ink hover:underline";

  if (pathname.includes("/preview/")) return null;

  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-page px-5 pb-10 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-8 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-stone-700">{t("description")}</p>
            <ul className="mt-6 flex gap-2">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-colors hover:border-ink hover:text-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="md:col-span-5" aria-label={t("products")}>
            <h2 className="text-[13px] font-medium text-stone-600">{t("products")}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
              {PRODUCT_CATEGORY_IDS.map((id) => (
                <li key={id}>
                  <Link href={lp(`/products/${id}`)} className={linkCls}>
                    {tProducts(categoryMessageKey(id) as never)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-10 sm:grid-cols-2 md:col-span-3 md:grid-cols-1">
            <nav aria-label={t("about")}>
              <h2 className="text-[13px] font-medium text-stone-600">{t("about")}</h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <Link href={lp("/about")} className={linkCls}>
                    {tNav("about")}
                  </Link>
                </li>
                <li>
                  <Link href={lp("/applications")} className={linkCls}>
                    {tNav("applications")}
                  </Link>
                </li>
                <li>
                  <Link href={lp("/blog")} className={linkCls}>
                    {t("blog")}
                  </Link>
                </li>
                <li>
                  <Link href={lp("/contact")} className={linkCls}>
                    {t("contact")}
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className="text-[13px] font-medium text-stone-600">{t("contact")}</h2>
              <address className="mt-4 space-y-2.5 text-[15px] not-italic">
                <a href="tel:+902122440605" className={`tabular block ${linkCls}`}>
                  <span dir="ltr">{t("phoneValue1")}</span>
                </a>
                <a href="tel:+905337816505" className={`tabular block ${linkCls}`}>
                  <span dir="ltr">{t("phoneValue2")}</span>
                </a>
                <a href={`mailto:${t("emailValue")}`} className={`block ${linkCls}`}>
                  {t("emailValue")}
                </a>
                <p className="whitespace-pre-line pt-1 leading-relaxed text-stone-600">{t("addressValue")}</p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 text-[13px] text-stone-600">
          <p>
            &copy; {new Date().getFullYear()} Asialux. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
