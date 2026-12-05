import { getTranslations } from "next-intl/server";
import { getLocale } from "next-intl/server";
import ProductCodeSearch from "@/components/ProductCodeSearch";
import { ButtonOutline, ButtonPrimary } from "@/components/ui/Button";
import { localePath } from "@/lib/paths";

/** Yerelleştirilmiş 404: Header/Footer ile, ürün kodu araması ve iki yol. */
export default async function LocaleNotFound() {
  const locale = await getLocale();
  const t = await getTranslations("notFound");
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center pb-section pt-[calc(var(--header-h)+3rem)]">
      <h1 className="max-w-[16ch] text-balance text-display font-bold">{t("title")}</h1>
      <p className="mt-6 max-w-prose text-pretty text-body text-ink-600">{t("lead")}</p>
      <div className="mt-8 max-w-xl">
        <ProductCodeSearch />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonPrimary href={localePath(locale, "/products")}>{t("products")}</ButtonPrimary>
        <ButtonOutline href={localePath(locale, "/")} magnet={false}>
          {t("home")}
        </ButtonOutline>
      </div>
    </section>
  );
}
