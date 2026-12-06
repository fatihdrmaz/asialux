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
