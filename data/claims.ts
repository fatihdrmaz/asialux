/**
 * Ana sayfadaki "üretim" ve "neden Asialux" bölümlerinin iddiaları — TEK YER.
 *
 * Sahip onayı (2026-12-06):
 * - İhracat: 50+ ülke (sitedeki rakam).
 * - Üretim yeri yazılmaz (yer adı / adres hiçbir yerde geçmez); genel "kendi üretimimiz" ifadesi.
 * - 3D tasarım aracı / 3D model yok: o iddia kullanılmaz (teknik dokümanlar ayrı ve doğru anlatılır).
 * - CRI > 90, MacAdam 3-step, UGR < 19 Asialux ürünleri için doğru.
 *
 * Yeni bir iddia eklenirse `verified: false` + `fallback` ile başlar; onaylanınca `verified: true` yapılır
 * ve metin bütün dillerde bu dosyadan değişir. Metinler messages/*.json › production / reasons altında.
 */
/** Ürün sayısı her yerde bu ifadeyle yazılır (sahip kararı 2026-12-06). Kategori başına gerçek sayılar kalır. */
export const PRODUCT_TOTAL = { value: 500, suffix: "+", label: "500+" } as const;

export type Claim = {
  /** messages: <ns>.<key> (doğrulanmış metin) / <ns>.<fallback> (genel metin) */
  key: string;
  fallback?: string;
  /** Metne aktarılan değer */
  value?: string;
  verified: boolean;
  todo?: string;
  source?: string;
};

export const CLAIMS = {
  exportCountries: { key: "export", value: "50+", verified: true, source: "Rakam bandı; sahip onayı 2026-12-06" },
  ownProduction: { key: "ownProduction", verified: true, source: "Hakkımızda: entegre üretim; sahip onayı 2026-12-06 (yer adı yazılmaz)" },
  cri: { key: "cri", fallback: "criGeneric", value: "CRI > 90", verified: true, source: "Sahip onayı 2026-12-06" },
  macadam: { key: "macadam", fallback: "macadamGeneric", value: "MacAdam 3-step · UGR < 19", verified: true, source: "Sahip onayı 2026-12-06" },
  aluminium: { key: "aluminium", verified: true, source: "Ürün özellikleri: alüminyum enjeksiyon gövde, elektrostatik toz boya" },
  documents: { key: "drawings", verified: true, source: "Ürün sayfaları: Datasheet, Kullanım Kılavuzu, 2D / 3D çizim indirmeleri" },
} satisfies Record<string, Claim>;

/** Doğrulanmışsa özgül, değilse genel mesaj anahtarı */
export function claimKey(c: Claim): string {
  return c.verified || !c.fallback ? c.key : c.fallback;
}

/** Raporda listelenecek açık sorular */
export const OPEN_CLAIMS = Object.values(CLAIMS as Record<string, Claim>)
  .filter((c) => c.todo && !c.verified)
  .map((c) => c.todo as string);
