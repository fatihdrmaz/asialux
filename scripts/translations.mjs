#!/usr/bin/env node
/**
 * Ürün çeviri belleği <-> gözden geçirme CSV'si.
 *
 *   node scripts/translations.mjs export            data/translations/products.{en,ar}.json -> docs/translations/review-{en,ar}.csv
 *   node scripts/translations.mjs import en <csv>   CSV'deki çeviri / durum sütunlarını belleğe geri yazar
 *
 * CSV sütunları: urun_kodlari; alan; tr_kaynak; ceviri; durum
 * - urun_kodlari: bu metni kullanan ürün kodları (virgülle ayrılmış). Metin `{code}` içeriyorsa sayfada ürün koduyla dolar.
 * - durum: machine (yapay zekâ çevirisi) | reviewed (düzeltildi / onaylandı). Düzeltirken `ceviri` ve `durum` dışına dokunmayın.
 * Ayraç `;` (Excel TR uyumlu), UTF-8 BOM'lu.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const LOCALES = ["en", "ar"];
const mem = (l) => `data/translations/products.${l}.json`;
const csvPath = (l) => `docs/translations/review-${l}.csv`;
const HEAD = ["urun_kodlari", "alan", "tr_kaynak", "ceviri", "durum"];

const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

function parse(text) {
  const rows = [];
  let row = [], cell = "", inQ = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQ = false;
      else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === ";") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c !== ""));
}

const [cmd, locale, file] = process.argv.slice(2);

if (cmd === "export") {
  mkdirSync("docs/translations", { recursive: true });
  for (const l of LOCALES) {
    const m = JSON.parse(readFileSync(mem(l), "utf8"));
    const lines = [HEAD.join(";")];
    for (const [tr, e] of Object.entries(m)) lines.push([e.codes.join(", "), e.field, tr, e.text, e.status].map(q).join(";"));
    writeFileSync(csvPath(l), "﻿" + lines.join("\n") + "\n");
    console.log(`${csvPath(l)}: ${lines.length - 1} satır`);
  }
} else if (cmd === "import" && LOCALES.includes(locale) && file) {
  const m = JSON.parse(readFileSync(mem(locale), "utf8"));
  const [head, ...rows] = parse(readFileSync(file, "utf8"));
  const ix = Object.fromEntries(head.map((h, i) => [h.trim(), i]));
  let changed = 0, unknown = 0;
  for (const r of rows) {
    const tr = r[ix.tr_kaynak];
    const e = m[tr];
    if (!e) { unknown++; continue; }
    const text = r[ix.ceviri];
    const status = r[ix.durum] === "reviewed" ? "reviewed" : "machine";
    if (text && (text !== e.text || status !== e.status)) { e.text = text; e.status = status; changed++; }
  }
  writeFileSync(mem(locale), JSON.stringify(m, null, 1) + "\n");
  console.log(`${mem(locale)}: ${changed} satır güncellendi${unknown ? `, ${unknown} satırın TR kaynağı bellekte yok (atlandı)` : ""}`);
} else {
  console.log("Kullanım: node scripts/translations.mjs export | import <en|ar> <csv>");
  process.exit(1);
}
