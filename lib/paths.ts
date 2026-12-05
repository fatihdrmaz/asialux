/** Varsayılan dil (tr) öneksiz; diğer diller /<locale> önekli. */
export function localePath(locale: string, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (locale === "tr") return p;
  return p === "/" ? `/${locale}` : `/${locale}${p}`;
}
