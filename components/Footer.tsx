"use client";

/** Site footer: `surface` gri zemin; marka + iletişim, ürün grupları, kurumsal bağlantılar. */
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { locales } from "@/i18n";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { CONTACT, NAV, SOCIAL } from "@/data/site";
import { localePath } from "@/lib/paths";

const linkCls = "text-ink-700 transition-colors hover:text-ink hover:underline";

const LOCALE_NAMES: Record<string, string> = { tr: "Türkçe", en: "English", ar: "العربية" };

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tp = useTranslations("products");
  const tc = useTranslations("care");
  const locale = useLocale();
  const lp = (p: string) => localePath(locale, p);
  // Bu sayfanın diğer dillerdeki karşılığı. Üst menüdeki dil seçici yalnız açılınca DOM'a girdiği için
  // EN / AR sayfalarına sunucu HTML'inde taranabilir bir bağlantı yalnız buradan verilir (hreflang ile aynı adresler).
  // Sunucuda varsayılan dil /tr/... olarak yeniden yazılır; önek her durumda atılır.
  const barePath = (usePathname() ?? "/").replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "") || "/";

  return (
    <footer className="bg-surface">
      <div className="container-page grid gap-12 pb-12 pt-16 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-4">
          <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-8 w-auto" />
          <p className="mt-5 max-w-xs text-ui leading-relaxed text-ink-600">{t("description")}</p>
          <address className="mt-6 space-y-1.5 text-ui not-italic">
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
          <h2 id="footer-products" className="text-label font-medium text-ink-600">
            {t("products")}
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-ui">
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
            <h2 id="footer-company" className="text-label font-medium text-ink-600">
              {t("company")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-ui">
              {NAV.filter((n) => n.href !== "/products").map((n) => (
                <li key={n.href}>
                  <Link href={lp(n.href)} className={linkCls}>
                    {tn(n.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={lp("/installation-safety-warranty")} className={linkCls}>
                  {tc("nav")}
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="text-label font-medium text-ink-600">{t("follow")}</h2>
            <ul className="mt-4 space-y-2.5 text-ui">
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
        <div className="flex flex-col gap-3 border-t border-line py-6 text-label text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Asialux. {t("rights")}
          </p>
          <nav aria-label={t("languages")}>
            <ul className="flex gap-4">
              {locales.map((loc) => (
                <li key={loc}>
                  <a
                    href={localePath(loc, barePath)}
                    hrefLang={loc}
                    lang={loc}
                    aria-current={loc === locale ? "true" : undefined}
                    className={loc === locale ? "font-medium text-ink" : linkCls}
                  >
                    {LOCALE_NAMES[loc]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
