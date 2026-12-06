/**
 * Ürün metinleri için çeviri belleği (EN / AR) — ürün verisinden AYRI katman.
 *
 * products.<dil>.json: { "<TR kaynak (normalize)>": { text, status, field, codes } }
 * - Anahtar, TR metnin NFC biçimli, boşlukları sadeleştirilmiş ve ürün kodu `{code}` ile değiştirilmiş hâlidir; böylece
 *   aynı şablondan gelen yüzlerce ürün tek satırla çevrilir. `text` içindeki `{code}` ürünün koduyla doldurulur.
 * - status: "machine" (yapay zekâ çevirisi, gözden geçirilmedi) | "reviewed" (düzeltildi / onaylandı).
 * - Gözden geçirme: docs/translations/review-<dil>.csv. Düzeltmeleri geri yüklemek:
 *     node scripts/translations.mjs import en docs/translations/review-en.csv
 *   CSV'yi bu dosyalardan yeniden üretmek: node scripts/translations.mjs export
 *
 * Bellekte olmayan metin sözlüğe (productDetailGlossary) düşer.
 */
import en from "./products.en.json";
import ar from "./products.ar.json";

export type TmLocale = "en" | "ar";
export type TmEntry = { text: string; status: "machine" | "reviewed"; field: string; codes: string[] };

const MEMORY = { en, ar } as unknown as Record<TmLocale, Record<string, TmEntry>>;

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Ürün kodunu (büyük / küçük harf ve boşluk farkına dayanıklı) `{code}` yapar, boşlukları sadeleştirir. */
export function tmKey(text: string, code?: string): string {
  let s = text.normalize("NFC").replace(/\s+/g, " ").trim();
  if (code) {
    const re = new RegExp(`(^|[^A-Za-z0-9])${esc(code.trim()).replace(/\\? |\s+/g, "\\s*")}(?![A-Za-z0-9])`, "gi");
    s = s.replace(re, "$1{code}");
  }
  return s;
}

export function fromMemory(text: string | undefined, locale: TmLocale, code?: string): string | undefined {
  if (!text) return undefined;
  const hit = MEMORY[locale][tmKey(text, code)];
  if (!hit) return undefined;
  return code ? hit.text.replace(/\{code\}/g, code) : hit.text;
}

export function memory(locale: TmLocale): Record<string, TmEntry> {
  return MEMORY[locale];
}
