"use client";

/**
 * Site header (DESIGN.md › Navigation): beyaz, 76 px, sabit.
 * Ortada gri kapsül menü (hover'da beyaz hap, aktif sayfa beyaz hap + camgöbeği nokta),
 * sağda "Ürün kodu ara" hapı (⌘K / Ctrl+K), dil seçici ve mürekkep "Teklif alın" (WhatsApp).
 * Mobilde tam ekran menü.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { locales, type Locale } from "@/i18n";
import ProductCodeSearch from "@/components/ProductCodeSearch";
import Magnet from "@/components/ui/reactbits/Magnet";
import { localePath as toLocalePath } from "@/lib/paths";
import { whatsappUrl } from "@/data/site";
import MegaMenu, { useMenuLabel } from "@/components/site/MegaMenu";
import { MENU } from "@/components/site/menu";
import { DEFAULT_MESSAGE, useWhatsAppMessage } from "@/contexts/WhatsAppMessageContext";
import { setScrollLock, useScrolled } from "@/components/motion/hooks";

const LOCALE_NAMES: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  ar: "العربية",
};

function switchLocaleHref(current: Locale, next: Locale): string {
  const path = window.location.pathname;
  const withoutLocale = current === "tr" ? path : path.replace(new RegExp(`^/${current}(?=/|$)`), "") || "/";
  return toLocalePath(next, withoutLocale || "/") + window.location.search;
}

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const scrolled = useScrolled(12);
  const wa = useWhatsAppMessage();
  const quoteHref = whatsappUrl(wa?.message ?? DEFAULT_MESSAGE);

  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuLabel = useMenuLabel();
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);
  const searchTriggerRef = useRef<HTMLElement | null>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);

  // Arama penceresi açıkken Tab / Shift+Tab pencerenin içinde döner (focus trap).
  const trapFocus = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !searchDialogRef.current) return;
    const items = Array.from(
      searchDialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !searchDialogRef.current.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !searchDialogRef.current.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  };

  useEffect(() => setMounted(true), []);

  // ⌘K / Ctrl+K: ürün kodu araması
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchTriggerRef.current = document.activeElement as HTMLElement;
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Dil menüsü: dışarı tıklama ve Esc ile kapanır
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!langMenuRef.current?.contains(target) && !langButtonRef.current?.contains(target)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        langButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  // Menü veya arama açıkken kaydırma kilidi; Esc kapatır ve odağı geri verir
  useEffect(() => {
    setScrollLock(menuOpen || searchOpen);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
        searchTriggerRef.current?.focus();
      } else if (menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      setScrollLock(false);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(null);
  }, [pathname]);

  // Açık mega menü: header dışına tıklanınca kapanır
  useEffect(() => {
    if (!megaOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMegaOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [megaOpen]);

  const lp = useCallback((path: string) => toLocalePath(locale, path), [locale]);
  // Varsayılan dil (tr) sunucuda /tr/... olarak yeniden yazılır, istemcide öneksizdir.
  // Karşılaştırma öneksiz yolla yapılır; aksi hâlde aktif menü hydration uyuşmazlığı doğurur.
  const barePath = pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "") || "/";
  const isActive = (href: string) => barePath === href || barePath.startsWith(`${href}/`);
  const openSearch = (e: React.MouseEvent<HTMLElement>) => {
    searchTriggerRef.current = e.currentTarget;
    setMenuOpen(false);
    setSearchOpen(true);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    searchTriggerRef.current?.focus();
  };

  return (
    <>
      <a
        href="#main"
        className="fixed start-3 top-3 z-[200] -translate-y-24 rounded-full bg-ink px-5 py-3 text-ui-sm font-medium text-paper transition-transform focus:translate-y-0"
      >
        {t("skip")}
      </a>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[100] bg-paper/90 backdrop-blur-xl transition-shadow duration-500 ${scrolled || menuOpen ? "shadow-hairline" : ""}`}
      >
        <div className="mx-auto flex h-header max-w-page items-center gap-6 px-gutter md:px-gutter-md lg:gap-8">
          <Link href={lp("/")} className="shrink-0" aria-label={t("homeAria")}>
            <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} priority className="h-8 w-auto" />
          </Link>

          <nav className="hidden flex-1 justify-center lg:flex" aria-label={t("mainNav")}>
            <ul className="flex items-center gap-1 rounded-full bg-surface p-1">
              {MENU.map((g) => (
                <MegaMenu
                  key={g.id}
                  group={g}
                  active={g.match.some((m) => isActive(m))}
                  open={megaOpen === g.id}
                  onOpen={() => setMegaOpen(g.id)}
                  onClose={() => setMegaOpen((cur) => (cur === g.id ? null : cur))}
                />
              ))}
              <li>
                <Link
                  href={lp("/contact")}
                  aria-current={isActive("/contact") ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-ui-sm font-medium transition-[background-color,color,box-shadow] duration-300 hover:bg-paper hover:text-ink hover:shadow-[0_1px_2px_rgb(var(--ink-950)/0.06)] ${
                    isActive("/contact") ? "bg-paper text-ink shadow-[0_1px_2px_rgb(var(--ink-950)/0.06)]" : "text-ink-700"
                  }`}
                >
                  {isActive("/contact") && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-1.5 lg:ms-0">
            <button
              type="button"
              onClick={openSearch}
              className="hidden min-h-11 items-center gap-2 rounded-full border border-line px-4 text-ui-sm text-ink-600 transition-colors hover:border-ink hover:text-ink md:flex"
            >
              <Search className="h-4 w-4" aria-hidden />
              {t("searchCode")}
            </button>
            <button
              type="button"
              onClick={openSearch}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-surface hover:text-ink md:hidden"
              aria-label={t("searchCode")}
            >
              <Search className="h-5 w-5" aria-hidden />
            </button>

            <div className="relative hidden lg:block">
              <button
                ref={langButtonRef}
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="flex min-h-11 items-center gap-1 rounded-full px-3 text-ui-sm font-medium uppercase text-ink-700 transition-colors hover:bg-surface hover:text-ink"
                aria-expanded={langOpen}
                aria-haspopup="menu"
                aria-label={t("language")}
              >
                {locale}
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {langOpen && (
                <div ref={langMenuRef} role="menu" className="absolute end-0 mt-2 w-44 animate-fade-in rounded-2xl border border-line bg-paper p-1.5 shadow-menu">
                  {locales.map((loc) => (
                    <a
                      key={loc}
                      role="menuitem"
                      lang={loc}
                      href={toLocalePath(loc, "/")}
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.href = switchLocaleHref(locale, loc);
                      }}
                      aria-current={locale === loc ? "true" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-ui-sm transition-colors hover:bg-surface ${
                        locale === loc ? "font-medium text-ink" : "text-ink-600"
                      }`}
                    >
                      {LOCALE_NAMES[loc]}
                      {locale === loc && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden sm:block">
              <Magnet padding={40} magnetStrength={4} maxOffset={8}>
                <a
                  href={quoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-5 text-ui-sm font-medium text-paper transition-colors hover:bg-ink-800"
                >
                  {t("quote")}
                </a>
              </Magnet>
            </div>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            className={`fixed inset-x-0 bottom-0 top-header z-[99] overflow-y-auto bg-paper transition-[opacity,transform,visibility] duration-500 ease-out-expo lg:hidden ${
              menuOpen ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0"
            }`}
            dir={locale === "ar" ? "rtl" : "ltr"}
            aria-hidden={!menuOpen}
          >
            <nav aria-label={t("mainNav")} className="px-gutter pt-4">
              <ul>
                {MENU.map((g) => {
                  const open = mobileGroup === g.id;
                  const pid = `m-${g.id}`;
                  return (
                    <li key={g.id} className="border-b border-line-soft">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={pid}
                        tabIndex={menuOpen ? 0 : -1}
                        onClick={() => setMobileGroup(open ? null : g.id)}
                        className="flex w-full items-center justify-between py-4 text-start text-2xl font-semibold tracking-[-0.02em]"
                      >
                        <span className="flex items-center gap-3">
                          {g.match.some((m) => isActive(m)) && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />}
                          {t(g.label as never)}
                        </span>
                        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <ul id={pid} hidden={!open} className="pb-4">
                        {g.items.map((it) => (
                          <li key={it.href}>
                            <Link
                              href={lp(it.href)}
                              onClick={() => setMenuOpen(false)}
                              tabIndex={menuOpen ? 0 : -1}
                              className="flex min-h-11 items-center justify-between rounded-xl px-2 text-ui text-ink-700 hover:bg-surface hover:text-ink"
                            >
                              {menuLabel(it)}
                              {it.count != null && <span className="text-label text-ink-600 tabular">{it.count}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
                <li className="border-b border-line-soft">
                  <Link
                    href={lp("/contact")}
                    onClick={() => setMenuOpen(false)}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive("/contact") ? "page" : undefined}
                    className="flex items-center justify-between py-4 text-2xl font-semibold tracking-[-0.02em]"
                  >
                    {t("contact")}
                    {isActive("/contact") && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="flex flex-col gap-3 px-gutter pb-10 pt-8">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-center rounded-full bg-ink px-6 text-ui font-medium text-paper sm:hidden"
              >
                {t("quote")}
              </a>
              <ul className="flex flex-wrap gap-2 pt-2" aria-label={t("language")}>
                {locales.map((loc) => (
                  <li key={loc}>
                    <a
                      lang={loc}
                      href={toLocalePath(loc, "/")}
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.href = switchLocaleHref(locale, loc);
                      }}
                      aria-current={locale === loc ? "true" : undefined}
                      className={`flex min-h-11 items-center rounded-full border px-4 text-ui-sm transition-colors ${
                        locale === loc ? "border-ink bg-ink text-paper" : "border-line text-ink-700 hover:border-ink"
                      }`}
                    >
                      {LOCALE_NAMES[loc]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body
        )}

      {mounted &&
        searchOpen &&
        createPortal(
          <div className="fixed inset-0 z-[300] flex items-start justify-center px-4 pt-24" dir={locale === "ar" ? "rtl" : "ltr"}>
            <div className="absolute inset-0 bg-ink/40" onClick={closeSearch} aria-hidden />
            <div
              ref={searchDialogRef}
              onKeyDown={trapFocus}
              className="relative w-full max-w-xl animate-fade-in rounded-frame bg-paper p-6 shadow-dialog md:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="search-title"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <h2 id="search-title" className="text-headline-sm font-bold">
                  {t("searchCode")}
                </h2>
                <button
                  type="button"
                  onClick={closeSearch}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-surface hover:text-ink"
                  aria-label={t("close")}
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <ProductCodeSearch onSubmitSuccess={() => setSearchOpen(false)} autoFocus />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
