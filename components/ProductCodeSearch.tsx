"use client";

import { useState, FormEvent, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface ProductCodeSearchProps {
  /** Arama sayfasında mevcut sorguyu göster */
  initialQuery?: string;
  /** Form gönderildikten sonra (popup kapatma vb.) */
  onSubmitSuccess?: () => void;
  /** Input'a otomatik odaklan (popup açıldığında) */
  autoFocus?: boolean;
}

export default function ProductCodeSearch({ initialQuery = "", onSubmitSuccess, autoFocus }: ProductCodeSearchProps) {
  const t = useTranslations("products");
  const locale = useLocale();
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const basePath = locale === "tr" ? "" : `/${locale}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    onSubmitSuccess?.();
    router.push(`${basePath}/products/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" aria-hidden />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchByCodePlaceholder")}
            autoFocus={autoFocus}
            className="w-full rounded-full border border-stone-300 bg-paper py-3 pe-4 ps-11 text-[15px] outline-none transition-colors placeholder:text-stone-500 focus:border-ink"
            aria-label={t("searchByCode")}
          />
        </div>
        <button
          type="submit"
          className="btn-primary shrink-0"
        >
          <Search className="w-5 h-5" aria-hidden />
          {t("searchByCodeButton")}
        </button>
      </div>
    </form>
  );
}
