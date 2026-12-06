/**
 * Ana sayfadaki "üretim" ve "neden Asialux" bölümlerinin iddiaları — TEK YER.
 *
 * `verified: false` olan değerler sahip onayı bekliyor (TODO-onay). Onaylanmamış bir iddia sitede
 * kendi özgül hâliyle (sayı, yer, standart) GÖSTERİLMEZ; yerine `fallback` anahtarındaki genel ifade
 * görünür. Sahip onayladığında yalnız `verified: true` yapın (gerekirse `value`'yu düzeltin):
 * metin bütün dillerde bu dosyadan değişir. Metinler messages/*.json › claims altındadır.
 *
 * Kaynak notu: Asialux sitesinde zaten yazanlar `verified: true` (kaynağı yanında).
 */
export type Claim = {
  /** messages: claims.<key> (doğrulanmış metin) / claims.<fallback> (genel metin) */
  key: string;
  fallback?: string;
  /** Metne aktarılan değer (ör. ülke sayısı) */
  value?: string;
  verified: boolean;
  /** Onay bekleyen sorunun kısa hâli (raporda listelenir) */
  todo?: string;
  source?: string;
};

export const CLAIMS = {
  /** İhracat ülke sayısı: sitede 50+ (rakam bandı, sahip onaylı). Kardeş firmanın sitesinde 28. */
  exportCountries: {
    key: "export",
    value: "50+",
    verified: true,
    source: "Rakam bandı (sahip onaylı, PRODUCT.md)",
    todo: "TODO-onay: kardeş firmanın sitesinde 28 ülke yazıyor; Asialux için 50+ doğru mu?",
  },
  /** Üretim yeri: Amasya Merzifon OSB — Asialux için de söylenebilir mi? */
  productionPlace: {
    key: "productionPlace",
    fallback: "productionGeneric",
    value: "Amasya Merzifon OSB",
    verified: false,
    todo: "TODO-onay: Üretim yeri Asialux için \"Amasya Merzifon OSB\" diye yazılabilir mi?",
    source: "Hakkımızda: \"entegre üretim anlayışı\", \"üretimden satışa aynı kalite\" (yer adı yok)",
  },
  /** Renk sunumu: ürün verisinde CRI değeri yok. */
  cri: {
    key: "cri",
    fallback: "criGeneric",
    value: "CRI > 90",
    verified: false,
    todo: "TODO-onay: Ürünler için CRI > 90 doğru mu? (ürün verisinde CRI alanı yok)",
  },
  /** Renk tutarlılığı + kamaşma: veride yok. */
  macadam: {
    key: "macadam",
    fallback: "macadamGeneric",
    value: "MacAdam 3-step · UGR < 19",
    verified: false,
    todo: "TODO-onay: MacAdam 3-step ve UGR < 19 Asialux ürünleri için doğru mu? (veride yok)",
  },
  /** Alüminyum gövde: ürün verisinde "Alüminyum enjeksiyon gövde" geçiyor. */
  aluminium: {
    key: "aluminium",
    verified: true,
    source: "Ürün özellikleri: \"Alüminyum enjeksiyon gövde\", \"Elektrostatik toz boya\"",
  },
  /** 3D tasarım aracı: sitede yok; ürün sayfalarında 2D / 3D çizim dosyaları var. */
  designTool: {
    key: "designTool",
    fallback: "drawings",
    verified: false,
    todo: "TODO-onay: Müşterilere sunulan bir 3D tasarım aracı var mı? (Sitede yalnız ürün başına 2D / 3D çizim dosyaları var.)",
    source: "Ürün sayfaları: Datasheet, Kullanım Kılavuzu, 2D ÇİZİM, 3D ÇİZİM indirmeleri",
  },
} satisfies Record<string, Claim>;

/** Doğrulanmışsa özgül, değilse genel mesaj anahtarı */
export function claimKey(c: Claim): string {
  return c.verified || !c.fallback ? c.key : c.fallback;
}

/** Raporda listelenecek açık sorular */
export const OPEN_CLAIMS = Object.values(CLAIMS as Record<string, Claim>)
  .filter((c) => c.todo && !c.verified)
  .map((c) => c.todo as string);
