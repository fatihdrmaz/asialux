/**
 * Ürün verisi denetimi (docs/seo/data-fixes.md). Her ürünü sitenin kullandığı yoldan (getProductDetail) tr / en / ar
 * üretip şunları sayar:
 *   1. otherCode  — ad / alt başlık / açıklama / özellik / teknik değer / indirme adresinde BAŞKA bir ürünün kodu
 *                   (aynı ailenin varyantı sayılmaz: "MRM 105" sayfasında "MRM 105-1" sorun değil; "MD 126"da "MD 010" sorun)
 *   2. cri80      — CRI / Ra değeri 80 (ya da "CRI 80") yazan satır
 *   3. outdoorType — dış mekân ürününde adın tipiyle (aplik / lambader / bahçe / kazıklı / projektör) çelişen alt başlık
 *
 *   npx tsx scripts/product-data-check.ts            özet + ilk örnekler; hata varsa çıkış kodu 1
 *   npx tsx scripts/product-data-check.ts --json f   tüm bulguları JSON'a yazar
 */
import { writeFileSync } from "fs";
import { allProducts } from "@/data/products";
import { getProductDetail } from "@/data/productDetails";

const LOCALES = ["tr", "en", "ar"] as const;
const CODE_RE = /\b(M[A-Z]{0,3})\s?-?(\d{2,4})((?:-\d{1,3}){0,2})\b/g;
/** "MD 122-1-100" → "MD 122" (aile); karşılaştırma aile düzeyinde */
const family = (prefix: string, num: string) => `${prefix} ${num}`;
const KNOWN_FAMILIES = new Set(
  allProducts.map((p) => {
    const m = (p.code ?? "").toUpperCase().match(/^(M[A-Z]{0,3})\s?-?(\d{2,4})/);
    return m ? family(m[1], m[2]) : "";
  })
);

function familiesIn(text: string): string[] {
  const out: string[] = [];
  for (const m of text.toUpperCase().normalize("NFC").matchAll(CODE_RE)) {
    const f = family(m[1], m[2]);
    if (KNOWN_FAMILIES.has(f)) out.push(`${m[1]} ${m[2]}${m[3]}`);
  }
  return out;
}

/**
 * Bilinen, bilinçli istisnalar (docs/seo/data-fixes.md › Sahip kararı bekleyenler):
 * md-601-1-100 — katalog adı ve görsel dosya adı "LORA SERİSİ MD 160-1-100"; kod MD 601-1-100 büyük olasılıkla yazım hatası.
 * mps-300-30   — katalog adı "MP 300-30", görselleri mp-300-30 ile aynı klasörde; büyük olasılıkla mükerrer kayıt.
 */
const ALLOW_OTHER_CODE = new Set(["recessed/md-601-1-100", "industrial-lighting/mps-300-30"]);

// Lambader ve bahçe armatürü aynı aile (kaynak Dorika serisinde "Bahçe Armatür", katalog adında "Lambader")
const OUTDOOR_TYPES: [string, RegExp][] = [
  ["lambader / bahçe", /lambader|bollard|floor lamp|عمود|bah[çc]e|garden|حدائق|حديقة/i],
  ["kazıklı", /kaz[ıi]kl[ıi]|spike|بوتد/i],
  ["projektör", /projekt[öo]r|floodlight|كشاف/i],
  ["aplik", /aplik|wall light|جداري/i],
];
const typeOf = (s: string) => OUTDOOR_TYPES.find(([, re]) => re.test(s))?.[0];

type Finding = { key: string; locale: string; check: string; field: string; value: string; detail: string };
const findings: Finding[] = [];

for (const p of allProducts) {
  const own = (p.code ?? "").toUpperCase().match(/^(M[A-Z]{0,3})\s?-?(\d{2,4})/);
  const ownFamily = own ? family(own[1], own[2]) : "";
  for (const locale of LOCALES) {
    const d = getProductDetail(p.categorySlug, p.id, locale);
    if (!d) continue;
    const key = `${p.categorySlug}/${p.id}`;
    const fields: [string, string][] = [
      ["name", d.name],
      ["subtitle", d.subtitle ?? ""],
      ["description", d.description ?? ""],
      ...d.features.map((f) => [`feature:${f.label}`, f.value] as [string, string]),
      ...d.technicalSpecs.map((f) => [`spec:${f.label}`, f.value] as [string, string]),
      ...(d.downloads ?? []).map((x) => [`download:${x.label}`, (x.url ?? "").replace(/\/downloads\/([A-Z]+)(\d+)/i, " $1 $2 ")] as [string, string]),
    ];
    for (const [field, value] of fields) {
      for (const c of familiesIn(value)) {
        const m = c.match(/^(M[A-Z]{0,3}) (\d+)/)!;
        if (ownFamily && family(m[1], m[2]) !== ownFamily && !ALLOW_OTHER_CODE.has(key))
          findings.push({ key, locale, check: "otherCode", field, value: value.slice(0, 120), detail: c });
      }
    }
    for (const f of [...d.technicalSpecs, ...d.features]) {
      const isCri = /\b(CRI|Ra)\b|renk sadakat|colou?r rendering|مؤشر/i.test(f.label) || /\bCRI\b/i.test(f.value);
      if (isCri && /(^|[^\d])80([^\d]|$)/.test(f.value))
        findings.push({ key, locale, check: "cri80", field: f.label, value: f.value, detail: "CRI 80" });
    }
    for (const [field, value] of [["subtitle", d.subtitle ?? ""], ["description", d.description ?? ""]] as const) {
      if (/\bCRI\s*:?\s*80\b|\bRa\s*80\b/i.test(value))
        findings.push({ key, locale, check: "cri80", field, value: value.slice(0, 120), detail: "CRI 80" });
    }
    if (p.categorySlug === "outdoor" && locale === "tr") {
      const want = typeOf(p.name);
      for (const [field, value] of [["subtitle", d.subtitle ?? ""], ["description", d.description ?? ""]] as const) {
        const got = typeOf(value);
        if (want && got && got !== want)
          findings.push({ key, locale, check: "outdoorType", field, value: value.slice(0, 120), detail: `ad: ${want}, metin: ${got}` });
      }
    }
  }
}

const by = (c: string) => findings.filter((f) => f.check === c);
const products = (c: string) => new Set(by(c).map((f) => f.key)).size;
for (const c of ["otherCode", "cri80", "outdoorType"]) {
  console.log(`${c}: ${by(c).length} bulgu, ${products(c)} ürün`);
  for (const f of by(c).slice(0, 8)) console.log(`   ${f.key} [${f.locale}] ${f.field}: ${f.detail} | ${f.value}`);
}
const jsonAt = process.argv.indexOf("--json");
if (jsonAt > 0) writeFileSync(process.argv[jsonAt + 1], JSON.stringify(findings, null, 1));
process.exit(findings.length ? 1 : 0);
