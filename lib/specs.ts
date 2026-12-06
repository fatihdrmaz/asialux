import type { ProductDetail, ProductFeature } from "@/data/productDetails";

export type KeySpecId = "power" | "flux" | "cct" | "cri" | "ip" | "size";
export type KeySpec = { id: KeySpecId; value: string };

/**
 * Teknik pafta üst şeridi: dilden bağımsız, değer kalıbına göre anahtar değerleri bulur
 * (W, lm, K, CRI/Ra, IP, mm/cm). Etiketler çevrili olsa da değerler ortaktır.
 */
const MATCHERS: { id: KeySpecId; label?: RegExp; value: RegExp }[] = [
  { id: "power", value: /\d\s*W\b/i },
  { id: "flux", value: /\d\s*lm\b/i },
  { id: "cct", value: /\d{4}\s*K\b/ },
  { id: "cri", label: /\bCRI\b|\bRa\b/i, value: /.+/ },
  { id: "ip", value: /\bIP\s?\d{2}\b/i },
  { id: "size", label: /ölçü|boyut|dimension|abmessung|размер|الأبعاد|ø|çap/i, value: /\d\s*(mm|cm)\b/i },
];

export function getKeySpecs(detail: ProductDetail | null | undefined): KeySpec[] {
  if (!detail) return [];
  const pool: ProductFeature[] = [...(detail.technicalSpecs ?? []), ...(detail.features ?? [])];
  const out: KeySpec[] = [];
  for (const m of MATCHERS) {
    const hit = pool.find((f) => (m.label ? m.label.test(f.label) : true) && m.value.test(f.value));
    if (hit) {
      out.push({ id: m.id, value: m.id === "ip" ? (hit.value.match(/IP\s?\d{2}/i)?.[0] ?? hit.value) : hit.value });
      continue;
    }
    if (m.id === "cct" && detail.lightColorOptions?.length) {
      const ks = detail.lightColorOptions.map((o) => o.kelvin).sort((a, b) => a - b);
      out.push({ id: "cct", value: ks.length > 1 ? `${ks[0]}K – ${ks[ks.length - 1]}K` : `${ks[0]}K` });
    }
  }
  return out;
}

export const KEY_SPEC_LABEL: Record<KeySpecId, string> = {
  power: "keyPower",
  flux: "keyFlux",
  cct: "keyCct",
  cri: "keyCri",
  ip: "keyIp",
  size: "keySize",
};
