import { getProductDetail, looksMixed } from "@/data/productDetails";
import { allProducts } from "@/data/products";
import { tmKey } from "@/data/translations";
import { mkdirSync, writeFileSync } from "fs";
const OUT = `${process.env.TMPDIR ?? "/tmp"}/tr`;
mkdirSync(OUT, { recursive: true });
/**
 * EN / AR ürün çıktısında hâlâ Türkçe kalan alanları sayar ve TR kaynağıyla listeler.
 *   npx tsx scripts/translations-check.ts      (0 bekleniyor; >0 ise eksikler $TMPDIR/tr/need-<dil>.json)
 */
const res: any = {};
for (const loc of ["en", "ar"] as const) {
  const need = new Map<string, { field: string; codes: string[] }>();
  const per: Record<string, number> = {};
  for (const p of allProducts) {
    const tr = getProductDetail(p.categorySlug, p.id, "tr");
    const out = getProductDetail(p.categorySlug, p.id, loc);
    if (!tr || !out) continue;
    const code = out.code ?? p.code;
    const pair = (field: string, a?: string, b?: string) => {
      if (!a || !b || !looksMixed(b, loc)) return;
      per[field] = (per[field] ?? 0) + 1;
      const k = tmKey(a, code);
      const e = need.get(k) ?? { field, codes: [] };
      if (!e.codes.includes(code ?? p.id)) e.codes.push(code ?? p.id);
      need.set(k, e);
    };
    pair("name", tr.name, out.name); pair("subtitle", tr.subtitle, out.subtitle); pair("description", tr.description, out.description);
    const arr = (f: string, A?: string[], B?: string[]) => A?.forEach((a, i) => pair(f, a, B?.[i]));
    arr("usageArea", tr.usageAreas, out.usageAreas);
    tr.features?.forEach((f, i) => { pair("feature", f.label, out.features?.[i]?.label); pair("feature", f.value, out.features?.[i]?.value); });
    tr.technicalSpecs?.forEach((f, i) => { pair("spec", f.label, out.technicalSpecs?.[i]?.label); pair("spec", f.value, out.technicalSpecs?.[i]?.value); });
    arr("mounting", tr.mountingSafetyWarnings, out.mountingSafetyWarnings);
    arr("important", tr.importantWarnings, out.importantWarnings);
    pair("warranty", tr.warrantyTerms?.title, out.warrantyTerms?.title);
    arr("warranty", tr.warrantyTerms?.items, out.warrantyTerms?.items);
    tr.downloads?.forEach((d, i) => pair("download", d.label, out.downloads?.[i]?.label));
    tr.bodyColorOptions?.forEach((d, i) => pair("color", d.label, out.bodyColorOptions?.[i]?.label));
    tr.lightColorOptions?.forEach((d, i) => pair("color", d.label, out.lightColorOptions?.[i]?.label));
  }
  res[loc] = { productFieldHits: per, unique: need.size };
  writeFileSync(`${OUT}/need-${loc}.json`, JSON.stringify([...need].map(([s, e]) => ({ s, ...e })), null, 1));
}
console.log(JSON.stringify(res));
