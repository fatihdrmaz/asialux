/**
 * "Üretimden projeye": dört neden, ikon kutusu yok. 2×2 tipografik düzen (mürekkep üst çizgi, başlık, metin,
 * işe yarar bağlantı). İddialar data/claims.ts'ten; onaylanmamışlar genel ama doğru ifadeyle görünür.
 */
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { CLAIMS, claimKey } from "@/data/claims";
import { localePath } from "@/lib/paths";

export default async function Reasons({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "reasons" });
  const items = [
    { k: claimKey(CLAIMS.productionPlace), value: CLAIMS.productionPlace.value, href: "/about" },
    { k: claimKey(CLAIMS.exportCountries), value: CLAIMS.exportCountries.value, href: "/contact" },
    { k: "project", value: "", href: "/applications?space=custom" },
    { k: claimKey(CLAIMS.designTool), value: "", href: "/products" },
  ];
  return (
    <section className="container-page py-section md:py-28" aria-labelledby="reasons-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <h2 id="reasons-title" className="max-w-[14ch] text-balance text-headline font-bold lg:col-span-4" data-reveal="soft">
          {t("title")}
        </h2>
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
          {items.map((it) => (
            <li key={it.k} className="flex flex-col border-t border-ink pt-5">
              <h3 className="text-title-lg font-semibold">{t(`${it.k}.title` as never, { value: it.value ?? "" })}</h3>
              <p className="mt-3 max-w-[44ch] text-pretty text-body text-ink-600">{t(`${it.k}.text` as never, { value: it.value ?? "" })}</p>
              <Link
                href={localePath(locale, it.href)}
                className="group mt-5 inline-flex min-h-11 items-center gap-2 self-start text-ui-sm font-semibold underline decoration-line-strong underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                {t(`${it.k}.link` as never)}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
