"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { locales, type Locale } from "@/i18n";
import ProductCodeSearch from "@/components/ProductCodeSearch";
import { localePath as toLocalePath } from "@/lib/paths";

const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  ar: "العربية",
};

type LenisLike = { stop: () => void; start: () => void };

function setScrollLock(locked: boolean) {
  document.body.style.overflow = locked ? "hidden" : "";
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
}

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const langMenuRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLangMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node) &&
        langButtonRef.current &&
        !langButtonRef.current.contains(e.target as Node)
      ) {
        setIsLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLangMenuOpen(false);
        langButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isLangMenuOpen]);

  useEffect(() => {
    setScrollLock(isMenuOpen || isSearchOpen);
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isSearchOpen) setIsSearchOpen(false);
        else if (isMenuOpen) setIsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      setScrollLock(false);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen, isSearchOpen]);

  // Sayfa değişince mobil menüyü kapat
  useEffect(() => setIsMenuOpen(false), [pathname]);

  const closeMobileMenu = useCallback(() => setIsMenuOpen(false), []);

  const toggleLocale = (newLocale: Locale) => {
    const current = window.location.pathname;
    let pathWithoutLocale = current;
    if (locale !== "tr") {
      pathWithoutLocale = current.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/";
    }
    window.location.href = toLocalePath(newLocale, pathWithoutLocale || "/");
  };

  const localePath = (path: string) => toLocalePath(locale, path);

  const items = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/products", label: t("products") },
    { href: "/applications", label: t("applications") },
    { href: "/blog", label: t("blog") },
    { href: "/contact", label: t("contact") },
  ];

  const isActive = (href: string) => {
    const full = localePath(href);
    if (href === "/") return pathname === full;
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  // Tasarım önizleme rotaları (/preview/a|b|c) kendi header'ını çizer.
  if (pathname.includes("/preview/")) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] bg-paper/95 transition-[box-shadow,background-color] duration-500 ease-out-expo supports-[backdrop-filter]:bg-paper/85 supports-[backdrop-filter]:backdrop-blur-md ${
        isScrolled ? "shadow-[0_1px_0_0_#e3dcd2]" : ""
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-page items-center justify-between gap-6 px-5 md:h-20 md:px-10">
        <Link href={localePath("/")} className="flex shrink-0 items-center" aria-label="Asialux">
          <Image
            src="/images/logo-w.webp"
            alt="Asialux"
            width={405}
            height={70}
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={localePath(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[15px] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-[var(--o)] after:scale-x-0 after:transition-transform after:duration-500 after:ease-out-expo hover:text-ink hover:after:scale-x-100 [--o:left] rtl:[--o:right] ${
                    active
                      ? "text-ink after:scale-x-100 after:bg-accent"
                      : "text-stone-600 after:bg-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="rounded-full p-2.5 text-stone-700 transition-colors hover:bg-stone-100 hover:text-ink"
            aria-label={t("search")}
          >
            <Search className="h-5 w-5" />
          </button>

          <div className="relative hidden lg:block">
            <button
              ref={langButtonRef}
              type="button"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium uppercase text-stone-700 transition-colors hover:bg-stone-100 hover:text-ink"
              aria-expanded={isLangMenuOpen}
              aria-haspopup="true"
            >
              {locale}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isLangMenuOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {isLangMenuOpen && (
              <div
                ref={langMenuRef}
                className="absolute end-0 mt-2 w-40 animate-fade-in rounded-xl border border-stone-200 bg-paper py-1.5 shadow-[0_18px_40px_-20px_rgba(28,26,24,0.35)]"
                role="menu"
              >
                {locales.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    role="menuitem"
                    lang={loc}
                    onClick={() => {
                      toggleLocale(loc);
                      setIsLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2 text-start text-[14px] transition-colors hover:bg-stone-100 ${
                      locale === loc ? "font-medium text-ink" : "text-stone-600"
                    }`}
                  >
                    {localeNames[loc]}
                    {locale === loc && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-full p-2.5 text-ink transition-colors hover:bg-stone-100 lg:hidden"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mounted &&
        isSearchOpen &&
        createPortal(
          <div className="fixed inset-0 z-[10000] flex items-start justify-center px-4 pt-24" dir={locale === "ar" ? "rtl" : "ltr"}>
            <div className="absolute inset-0 bg-ink/40" onClick={() => setIsSearchOpen(false)} aria-hidden />
            <div
              className="relative w-full max-w-xl animate-fade-in rounded-2xl bg-paper p-6 shadow-[0_30px_80px_-30px_rgba(28,26,24,0.6)]"
              role="dialog"
              aria-modal="true"
              aria-label={t("search")}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl">{t("search")}</h2>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-full p-2 text-stone-600 transition-colors hover:bg-stone-100 hover:text-ink"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ProductCodeSearch onSubmitSuccess={() => setIsSearchOpen(false)} autoFocus />
            </div>
          </div>,
          document.body
        )}

      {mounted &&
        createPortal(
          <div
            className={`fixed inset-x-0 bottom-0 top-[72px] z-[9999] overflow-y-auto bg-paper transition-[opacity,transform] duration-500 ease-out-expo lg:hidden ${
              isMenuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
            }`}
            dir={locale === "ar" ? "rtl" : "ltr"}
            aria-hidden={!isMenuOpen}
          >
            <ul className="px-5 pb-10 pt-6">
              {items.map((item) => (
                <li key={item.href} className="border-b border-stone-200">
                  <Link
                    href={localePath(item.href)}
                    onClick={closeMobileMenu}
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-4 font-display text-3xl ${isActive(item.href) ? "text-ink" : "text-stone-700"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 px-5">
              {locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  lang={loc}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => {
                    toggleLocale(loc);
                    closeMobileMenu();
                  }}
                  className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${
                    locale === loc ? "border-ink bg-ink text-paper" : "border-stone-300 text-stone-700 hover:border-ink"
                  }`}
                >
                  {localeNames[loc]}
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
