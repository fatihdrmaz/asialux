"use client";

/**
 * Kategori sayfası ürün listesi: kod / seri araması, veride olan filtreler (güç, renk sıcaklığı, IP,
 * gövde rengi), sıralama, canlı sonuç sayısı ve boş durum. Filtre grubu içinde "veya", gruplar arası "ve".
 * Kart verisi sunucuda hazırlanır (lib/catalog.ts); bu bileşen yalnız süzer ve sıralar.
 */
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { facetsOf, inBucket, wattBucketLabel, type BodyColor, type ProductCardData } from "@/lib/catalog";
import { BODY_COLORS, KELVIN_COLORS, RAL_SWATCH } from "@/lib/swatches";
import { localePath } from "@/lib/paths";

type Sort = "catalog" | "code" | "powerAsc" | "powerDesc";

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Chip({ on, onClick, children, swatch }: { on: boolean; onClick: () => void; children: React.ReactNode; swatch?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-ui-sm font-medium transition-colors duration-300 ${
        on ? "border-ink bg-ink text-paper" : "border-line text-ink-700 hover:border-ink hover:text-ink"
      }`}
    >
      {swatch && <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-full border border-ink/15" style={{ background: swatch }} />}
      {children}
    </button>
  );
}

export default function CategoryBrowser({ cards, groupName }: { cards: ProductCardData[]; groupName: string }) {
  const t = useTranslations("catalog");
  const locale = useLocale();
  const facets = useMemo(() => facetsOf(cards), [cards]);

  const [q, setQ] = useState("");
  const [watts, setWatts] = useState<string[]>([]);
  const [kelvins, setKelvins] = useState<number[]>([]);
  const [ips, setIps] = useState<string[]>([]);
  const [colors, setColors] = useState<BodyColor[]>([]);
  const [sort, setSort] = useState<Sort>("catalog");
  // Mobilde filtre paneli kapalı başlar (ürünler ilk ekranda görünsün); lg ve üstünde hep açık.
  const [showFilters, setShowFilters] = useState(false);

  const active = q.trim() !== "" || watts.length + kelvins.length + ips.length + colors.length > 0;
  const clear = () => {
    setQ("");
    setWatts([]);
    setKelvins([]);
    setIps([]);
    setColors([]);
  };

  const list = useMemo(() => {
    const needle = q.trim().toUpperCase().replace(/\s+/g, " ");
    const out = cards.filter((c) => {
      if (needle && !`${c.code} ${c.series}`.toUpperCase().includes(needle)) return false;
      if (watts.length && !watts.some((w) => inBucket(c, w))) return false;
      if (kelvins.length && !kelvins.some((k) => c.kelvins.includes(k))) return false;
      if (ips.length && !(c.ip && ips.includes(c.ip))) return false;
      if (colors.length && !colors.some((col) => c.bodyColors.includes(col))) return false;
      return true;
    });
    const pw = (c: ProductCardData) => c.watts?.[0] ?? Number.POSITIVE_INFINITY;
    if (sort === "code") out.sort((a, b) => a.code.localeCompare(b.code, "tr", { numeric: true }));
    if (sort === "powerAsc") out.sort((a, b) => pw(a) - pw(b));
    if (sort === "powerDesc") out.sort((a, b) => (b.watts?.[1] ?? -1) - (a.watts?.[1] ?? -1));
    if (sort === "catalog") out.sort((a, b) => a.order - b.order);
    return out;
  }, [cards, q, watts, kelvins, ips, colors, sort]);

  const hasFilters = facets.watts.length + facets.kelvins.length + facets.ips.length + facets.bodyColors.length > 0;
  const activeCount = watts.length + kelvins.length + ips.length + colors.length;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-sm">
          <span className="sr-only">{t("searchLabel")}</span>
          <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-600" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="h-12 w-full rounded-full border border-line bg-paper pe-4 ps-11 text-ui outline-none transition-colors focus:border-ink"
          />
        </label>
        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="text-ui-sm text-ink-600 tabular" aria-live="polite">
            {t("count", { count: list.length })}
          </p>
          <label className="flex items-center gap-2 text-ui-sm text-ink-600">
            {t("sortLabel")}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 rounded-full border border-line bg-paper pe-9 ps-4 text-ui-sm font-medium text-ink outline-none focus:border-ink"
            >
              <option value="catalog">{t("sortCatalog")}</option>
              <option value="code">{t("sortCode")}</option>
              {facets.watts.length > 0 && <option value="powerAsc">{t("sortPowerAsc")}</option>}
              {facets.watts.length > 0 && <option value="powerDesc">{t("sortPowerDesc")}</option>}
            </select>
          </label>
        </div>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          aria-controls="category-filters"
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-ui-sm font-medium transition-colors hover:border-ink lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          {t("filters")}
          {activeCount > 0 && <span className="rounded-full bg-ink px-2 text-label text-paper tabular">{activeCount}</span>}
        </button>
      )}

      {hasFilters && (
        <div id="category-filters" className={`${showFilters ? "flex" : "hidden"} flex-col gap-5 border-b border-line py-6 lg:flex lg:flex-row lg:flex-wrap lg:gap-x-10`}>
          {facets.watts.length > 0 && (
            <fieldset>
              <legend className="mb-2.5 text-label font-medium text-ink-600">{t("filterPower")}</legend>
              <div className="flex flex-wrap gap-2">
                {facets.watts.map((w) => (
                  <Chip key={w} on={watts.includes(w)} onClick={() => setWatts(toggle(watts, w))}>
                    <bdi>{wattBucketLabel(w)}</bdi>
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          {facets.kelvins.length > 0 && (
            <fieldset>
              <legend className="mb-2.5 text-label font-medium text-ink-600">{t("filterCct")}</legend>
              <div className="flex flex-wrap gap-2">
                {facets.kelvins.map((k) => (
                  <Chip key={k} on={kelvins.includes(k)} onClick={() => setKelvins(toggle(kelvins, k))} swatch={KELVIN_COLORS[k] ?? "#efece4"}>
                    <bdi>{k} K</bdi>
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          {facets.ips.length > 0 && (
            <fieldset>
              <legend className="mb-2.5 text-label font-medium text-ink-600">{t("filterIp")}</legend>
              <div className="flex flex-wrap gap-2">
                {facets.ips.map((ip) => (
                  <Chip key={ip} on={ips.includes(ip)} onClick={() => setIps(toggle(ips, ip))}>
                    <bdi>{ip}</bdi>
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          {facets.bodyColors.length > 0 && (
            <fieldset>
              <legend className="mb-2.5 text-label font-medium text-ink-600">{t("filterBody")}</legend>
              <div className="flex flex-wrap gap-2">
                {facets.bodyColors.map((c) => (
                  <Chip key={c} on={colors.includes(c)} onClick={() => setColors(toggle(colors, c))} swatch={c === "ral" ? RAL_SWATCH : BODY_COLORS[c]}>
                    {t(`color.${c}` as never)}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          {active && (
            <button
              type="button"
              onClick={clear}
              className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full px-2 text-ui-sm font-medium text-ink-700 underline decoration-ink-300 underline-offset-4 hover:text-ink hover:decoration-ink lg:self-end"
            >
              <X className="h-4 w-4" aria-hidden />
              {t("clear")}
            </button>
          )}
        </div>
      )}

      <h2 className="sr-only">{t("resultsHeading")}</h2>
      {list.length > 0 ? (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {list.map((c, i) => (
            <li key={c.id}>
              <ProductCard card={c} href={localePath(locale, `/products/${c.categorySlug}/${c.id}`)} groupName={groupName} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-frame bg-surface px-6 py-16 text-center">
          <p className="text-title-lg font-semibold">{t("emptyTitle")}</p>
          <p className="mx-auto mt-2 max-w-prose text-body text-ink-600">{t("emptyLead")}</p>
          <button type="button" onClick={clear} className="btn-primary mt-6">
            {t("clear")}
          </button>
        </div>
      )}
    </div>
  );
}
