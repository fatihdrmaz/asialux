/** Unsplash görselleri için genişliğe göre kaynak (özgün 1200 px dosya kartlarda gereksiz ağır). */
export function sized(url: string, w: number) {
  if (!url.includes("images.unsplash.com")) return url;
  const u = new URL(url);
  u.searchParams.set("w", String(w));
  u.searchParams.set("auto", "format");
  return u.toString();
}

export function srcSetFor(url: string, widths = [480, 800, 1200, 1600]) {
  if (!url.includes("images.unsplash.com")) return undefined;
  return widths.map((w) => `${sized(url, w)} ${w}w`).join(", ");
}

const DATE_LOCALES: Record<string, string> = { tr: "tr-TR", en: "en-GB", ar: "ar-EG-u-nu-latn" };

/** Tüm sitede tek tarih biçimi: "1 Şubat 2025" */
export function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(DATE_LOCALES[locale] ?? "tr-TR", { year: "numeric", month: "long", day: "numeric" });
}
