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
  className?: string;
}

export default function ProductCodeSearch({ initialQuery = "", onSubmitSuccess, autoFocus, className = "" }: ProductCodeSearchProps) {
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
    <form onSubmit={handleSubmit} role="search" className={`w-full ${className}`}>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-600" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchByCodePlaceholder")}
            autoFocus={autoFocus}
            className="h-[52px] w-full rounded-full border border-line bg-paper pe-4 ps-11 text-ui outline-none transition-colors focus:border-ink"
            aria-label={t("searchByCode")}
          />
        </div>
        <button
          type="submit"
          className="btn-primary h-[52px] shrink-0 px-6"
        >
          {t("searchByCodeButton")}
        </button>
      </div>
    </form>
  );
}
