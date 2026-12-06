import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n";

const DEFAULT_SITE_URL = "https://www.asialux.com.tr";

/** Production site base URL (no trailing slash) */
export function getBaseUrl(): string {
  if (typeof process.env.NEXT_PUBLIC_SITE_URL === "string" && process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Production'da değişken unutulsa bile canonical / sitemap *.vercel.app'e düşmesin.
  if (process.env.VERCEL_ENV === "production") return DEFAULT_SITE_URL;
  if (typeof process.env.VERCEL_URL === "string" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return DEFAULT_SITE_URL;
}

/**
 * Path without leading slash and without locale prefix.
 * Examples: "", "products", "about", "products/ray-spot/mr-1001", "blog/led-aydinlatma-trendleri-2025"
 */
export function getAlternates(path: string, currentLocale: string): Metadata["alternates"] {
  const base = getBaseUrl();
  const canonicalPath = path ? `/${path}` : "";
  const localesWithPaths: { locale: string; path: string }[] = locales.map((loc) => ({
    locale: loc,
    path: loc === "tr" ? canonicalPath : `/${loc}${canonicalPath}`,
  }));

  return {
    canonical: `${base}${localesWithPaths.find((l) => l.locale === currentLocale)?.path || canonicalPath}`,
    languages: Object.fromEntries([
      ...localesWithPaths.map(({ locale, path }) => [locale, `${base}${path}`]),
      // Dil seçmeyen arama sonucu için varsayılan: Türkçe (öneksiz) sürüm
      ["x-default", `${base}${canonicalPath || "/"}`],
    ]) as Record<string, string>,
  };
}

const OG_LOCALE: Record<string, string> = { tr: "tr_TR", en: "en_GB", ar: "ar_AR" };
export const DEFAULT_OG_IMAGE = { url: "/images/spaces/lobby-1400.webp", width: 1400, height: 934, alt: "Asialux" };

type OgImage = { url: string; width?: number; height?: number; alt?: string };
type OgInput = { title?: string; description?: string; images?: OgImage[]; type?: "website" | "article"; publishedTime?: string };

/**
 * Sayfa düzeyinde `openGraph` kök düzeni tümüyle EZER (Next birleştirmesi sığdır): site adı, dil, görsel ve URL
 * kaybolmasın diye her sayfa bunu kullanır. Twitter kartı da aynı başlık / açıklama / görselle kurulur.
 */
export function social(locale: string, path: string, og: OgInput): Pick<Metadata, "openGraph" | "twitter"> {
  const images = og.images?.length ? og.images : [DEFAULT_OG_IMAGE];
  const url = getLocaleUrl(path, (locales as readonly string[]).includes(locale) ? (locale as Locale) : "tr");
  return {
    openGraph: {
      type: "website",
      siteName: "Asialux",
      locale: OG_LOCALE[locale] ?? "tr_TR",
      alternateLocale: Object.entries(OG_LOCALE).filter(([l]) => l !== locale).map(([, v]) => v),
      url,
      ...og,
      images,
    } as Metadata["openGraph"],
    twitter: { card: "summary_large_image", title: og.title, description: og.description, images: images.map((i) => i.url) },
  };
}

/** Build full URL for a path and locale (path without leading slash, optional trailing slash) */
export function getLocaleUrl(path: string, locale: Locale): string {
  const base = getBaseUrl();
  const segment = path ? `/${path}` : "";
  const localeSegment = locale === "tr" ? "" : `/${locale}`;
  return `${base}${localeSegment}${segment}`;
}

/* ------------------------------------------------------------------ */
/* Başlık ve yapısal veri yardımcıları (SEO denetimi 2026-12-06, docs/seo/audit.md)  */
/* ------------------------------------------------------------------ */

/** Ürün kodu önekleri (MR, MD, MS, MRM, MJL …) ve teknik kısaltmalar büyük harf kalır. */
const KEEP_UPPER = new Set(["LED", "COB", "SMD", "RAL", "CRI", "UGR", "DALI", "IP", "DC", "AC", "RGB", "RGBW", "CCT", "PC", "PMMA"]);
const CODE_PREFIX = /^(MS|MD|ME|MO|MR|MX|MRM|MJ|MJL|MB|MBF|MP|MPS|MYT|MK|MH)$/;
const LOWER_WORDS: Record<string, Set<string>> = { tr: new Set(["ve", "ile"]), en: new Set(["and", "with", "of", "for"]) };
const TR_CHARS = /[İŞĞÇÖÜıışğçöü]/;

/**
 * Katalogdaki büyük harfli ürün adlarını arama sonucunda okunur kılar (yalnız <title> için; sayfa metni değişmez).
 * "LUCA SERİSİ RAY SPOT" → "Luca Serisi Ray Spot". Rakam içeren sözcükler (kodlar, GU10, 3000K), kod önekleri ve
 * bilinen kısaltmalar olduğu gibi kalır; karışık harfli sözcüklere dokunulmaz. Arapça metin değişmez.
 */
export function displayCase(text: string, locale: string): string {
  // Katalog verisinde "İ" bazen "I" + birleşik nokta (U+0307) olarak yazılmış; önce tek karaktere indirgenir.
  const normalized = text.normalize("NFC");
  if (locale === "ar") return normalized;
  const parts = normalized.split(/(\s+)/);
  return parts
    .map((w, i) => {
      if (!/\p{Lu}/u.test(w) || /\d/.test(w)) return w;
      // Seri adı (SERİSİ / SERIES'ten önceki sözcük) özel addır ve Latin yazılır: "DORIKA" → "Dorika" ("Dorıka" değil)
      const isSeriesName = /^SER(İSİ|ISI|IES)$/.test(parts[i + 2] ?? "") && !TR_CHARS.test(w);
      const lc = (locale === "tr" || TR_CHARS.test(w)) && !isSeriesName ? "tr-TR" : "en-GB";
      if (w !== w.toLocaleUpperCase(lc)) return w;
      if (KEEP_UPPER.has(w) || CODE_PREFIX.test(w)) return w;
      const lower = w.toLocaleLowerCase(lc);
      if (i > 0 && LOWER_WORDS[locale]?.has(lower)) return lower;
      return lower.charAt(0).toLocaleUpperCase(lc) + lower.slice(1);
    })
    .join("");
}

/** Görünen içerik yolu (ekmek kırıntısı) → BreadcrumbList. `path` dil öneksiz ("/products/recessed"). */
export function breadcrumbLd(locale: string, items: { name: string; path: string }[]) {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base}${localePrefixed(locale, it.path)}`,
    })),
  };
}

function localePrefixed(locale: string, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (locale === "tr") return p;
  return p === "/" ? `/${locale}` : `/${locale}${p}`;
}

export const ORGANIZATION_ID = () => `${getBaseUrl()}/#organization`;
export const WEBSITE_ID = () => `${getBaseUrl()}/#website`;
