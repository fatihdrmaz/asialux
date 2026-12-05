"use client";

/** Site footer: `surface` gri zemin; marka + iletişim, ürün grupları, kurumsal bağlantılar. */
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { CONTACT, NAV, SOCIAL } from "@/data/site";
import { localePath } from "@/lib/paths";

const linkCls = "text-ink-700 transition-colors hover:text-ink hover:underline";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tp = useTranslations("products");
  const locale = useLocale();
  const lp = (p: string) => localePath(locale, p);

  return (
    <footer className="bg-surface">
      <div className="container-page grid gap-12 pb-12 pt-16 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-4">
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-8 w-auto" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-600">{t("description")}</p>
          <address className="mt-6 space-y-1.5 text-[15px] not-italic">
            <a href={CONTACT.phoneHref} className={`tabular block ${linkCls}`}>
              <span dir="ltr">{CONTACT.phone}</span>
            </a>
            <a href={CONTACT.mobileHref} className={`tabular block ${linkCls}`}>
              <span dir="ltr">{CONTACT.mobile}</span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className={`block ${linkCls}`}>
              {CONTACT.email}
            </a>
            <p className="whitespace-pre-line pt-2 leading-relaxed text-ink-600">{t("addressValue")}</p>
          </address>
        </div>

        <nav className="md:col-span-5" aria-labelledby="footer-products">
          <h2 id="footer-products" className="text-[13px] font-medium text-ink-600">
            {t("products")}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={lp(`/products/${c.id}`)} className={linkCls}>
                  {tp(c.key as never)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-10 sm:grid-cols-2 md:col-span-3 md:grid-cols-1">
          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="text-[13px] font-medium text-ink-600">
              {t("company")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {NAV.filter((n) => n.href !== "/products").map((n) => (
                <li key={n.href}>
                  <Link href={lp(n.href)} className={linkCls}>
                    {tn(n.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-[13px] font-medium text-ink-600">{t("follow")}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${linkCls}`}>
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="container-page">
        <p className="border-t border-line py-6 text-[13px] text-ink-600">
          © {new Date().getFullYear()} Asialux. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
