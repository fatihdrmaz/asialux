import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductDetail } from "@/data/productDetails";
import { getProductById, getProductsByCategory } from "@/data/products";
import { ArrowRight, ChevronRight, FileDown, MessageCircle, Phone } from "lucide-react";
import { getKeySpecs, KEY_SPEC_LABEL } from "@/lib/specs";
import ProductImageGallery from "@/components/ProductImageGallery";
import ProductColorOptions from "@/components/ProductColorOptions";
import ProductWarningsAccordion from "@/components/ProductWarningsAccordion";
import SetWhatsAppProductMessage from "@/components/SetWhatsAppProductMessage";
import JsonLd from "@/components/JsonLd";
import { getAlternates, getBaseUrl } from "@/lib/seo";

const FALLBACK_IMAGE = "/images/categories/web/ray-spot.webp";

type Props = { params: { locale: string; categorySlug: string; slug: string } };

function truncateDescription(text: string | undefined, maxLen: number): string {
  if (!text) return "";
  const stripped = text.replace(/\s+/g, " ").trim();
  if (stripped.length <= maxLen) return stripped;
  return stripped.slice(0, maxLen - 3) + "...";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, categorySlug, slug } = params;
  const detail = getProductDetail(categorySlug, slug, locale);
  const product = getProductById(categorySlug, slug);
  if (!detail && !product) return { title: "Product" };
  const name = detail?.name ?? product!.name;
  const description = truncateDescription(
    detail?.description ?? detail?.subtitle ?? "",
    160
  );
  const path = `products/${categorySlug}/${slug}`;
  const images = detail?.images ?? (product!.listImagePath ? [product!.listImagePath] : []);
  const base = getBaseUrl();
  const ogImages = images.slice(0, 4).map((src) => ({
    url: src.startsWith("http") ? src : `${base}${src}`,
    width: 800,
    height: 600,
    alt: name,
  }));
  return {
    title: name,
    description: description || name,
    alternates: getAlternates(path, locale),
    openGraph: {
      title: name,
      description: description || undefined,
      images: ogImages.length ? ogImages : undefined,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, categorySlug, slug } = params;
  setRequestLocale(locale);
  const t = await getTranslations("productDetail");

  const detail = getProductDetail(categorySlug, slug, locale);
  const product = getProductById(categorySlug, slug);
  if (!detail && !product) notFound();

  const base = locale === "tr" ? "" : `/${locale}`;
  const productsHref = `${base}/products`;
  const categoryHref = `${base}/products/${categorySlug}`;
  const categoryName = detail?.category ?? product!.category;

  const name = detail?.name ?? product!.name;
  const images = detail?.images ?? (product!.listImagePath ? [product!.listImagePath] : [FALLBACK_IMAGE]);
  const relatedIds = detail?.relatedIds ?? [];
  const categoryProducts = getProductsByCategory(categorySlug);
  const MAX_SUGGESTIONS = 8;

  const relatedFromIds = relatedIds
    .map((id) => {
      const p = categoryProducts.find((p) => p.id === id);
      if (!p) return null;
      const rd = getProductDetail(categorySlug, p.id, locale);
      return {
        ...p,
        name: rd?.name ?? p.name,
        category: rd?.category ?? p.category,
      };
    })
    .filter(Boolean);

  const relatedIdsSet = new Set(relatedFromIds.map((p) => p!.id));
  const othersFromCategory = categoryProducts.filter(
    (p) => p.id !== slug && !relatedIdsSet.has(p.id)
  );

  const relatedProducts = [
    ...relatedFromIds,
    ...othersFromCategory.slice(0, Math.max(0, MAX_SUGGESTIONS - relatedFromIds.length)),
  ]
    .filter((p): p is NonNullable<typeof p> => p != null)
    .slice(0, MAX_SUGGESTIONS)
    .map((p) => {
      const rd = getProductDetail(categorySlug, p.id, locale);
      return {
        ...p,
        name: rd?.name ?? p.name,
        category: rd?.category ?? p.category,
      };
    });

  const hasDetail = detail && (
    detail.features.length > 0 ||
    detail.technicalSpecs.length > 0 ||
    detail.usageAreas.length > 0 ||
    (detail.description && detail.description.length > 0) ||
    (detail.downloads && detail.downloads.length > 0) ||
    (detail.mountingSafetyWarnings && detail.mountingSafetyWarnings.length > 0) ||
    (detail.importantWarnings && detail.importantWarnings.length > 0) ||
    (detail.warrantyTerms && detail.warrantyTerms.items.length > 0)
  );

  const baseUrl = getBaseUrl();
  const hasFeatures = !!detail?.features?.length;
  const hasTechnicalSpecs = !!detail?.technicalSpecs?.length;
  const productUrl = locale === "tr"
    ? `${baseUrl}/products/${categorySlug}/${slug}`
    : `${baseUrl}/${locale}/products/${categorySlug}/${slug}`;
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description: truncateDescription(detail?.description ?? detail?.subtitle ?? "", 500),
    image: images.map((src) => (src.startsWith("http") ? src : `${baseUrl}${src}`)),
    url: productUrl,
    category: categoryName,
    brand: { "@type": "Brand", name: "Asialux" },
  };

  const keySpecs = getKeySpecs(detail);
  const waQuote = `https://wa.me/905337816505?text=${encodeURIComponent(t("whatsappQuoteWithName", { categoryName, productName: name }))}`;
  const waInfo = `https://wa.me/905337816505?text=${encodeURIComponent(t("whatsappProductWithName", { categoryName, productName: name }))}`;
  const hasColors = !!detail && ((detail.bodyColorOptions?.length ?? 0) > 0 || (detail.lightColorOptions?.length ?? 0) > 0);
  const hasWarnings =
    !!detail &&
    ((detail.mountingSafetyWarnings?.length ?? 0) > 0 ||
      (detail.importantWarnings?.length ?? 0) > 0 ||
      (!!detail.warrantyTerms && detail.warrantyTerms.items.length > 0));
  const arrowCls =
    "h-4 w-4 rtl:-scale-x-100 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1";

  return (
    <div className="pt-[72px] md:pt-20">
      <JsonLd data={productLd} />
      <SetWhatsAppProductMessage productName={name} categoryName={categoryName} />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-page px-5 py-5 md:px-10">
        <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink-600">
          <li>
            <Link href={productsHref} className="transition-colors hover:text-ink">
              {t("productsBreadcrumb")}
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </li>
          <li>
            <Link href={categoryHref} className="transition-colors hover:text-ink">
              {categoryName}
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </li>
          <li aria-current="page" className="max-w-[200px] truncate text-ink sm:max-w-none">
            {detail?.code ?? name}
          </li>
        </ol>
      </nav>

      {/* Pafta başı: galeri + kimlik + anahtar değerler */}
      <section className="mx-auto grid max-w-page gap-10 px-5 pb-16 md:px-10 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        <div className="lg:col-span-7 lg:self-start">
          <div className="lg:sticky lg:top-28">
            <ProductImageGallery images={images} alt={name} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <h1 className=" text-headline-sm font-semibold text-balance tracking-[-0.02em]">{name}</h1>
          {detail?.subtitle && (
            <p className="mt-3 text-[17px] leading-relaxed text-ink-700 text-pretty">{detail.subtitle}</p>
          )}
          {(detail?.code || detail?.stockCode) && (
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[14px]">
              {detail?.code && (
                <div className="flex gap-2">
                  <dt className="text-ink-600">{t("model")}</dt>
                  <dd className="tabular font-medium">{detail.code}</dd>
                </div>
              )}
              {detail?.stockCode && (
                <div className="flex gap-2">
                  <dt className="text-ink-600">{t("stockCode")}</dt>
                  <dd className="tabular font-medium">{detail.stockCode}</dd>
                </div>
              )}
            </dl>
          )}

          {keySpecs.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 border-t border-ink sm:grid-cols-3">
              {keySpecs.map((k) => (
                <div key={k.id} className="border-b border-ink-300 py-4 pe-4">
                  <dt className="text-[12px] text-ink-600">{t(KEY_SPEC_LABEL[k.id] as never)}</dt>
                  <dd className="tabular mt-1 text-[17px] font-medium leading-snug">{k.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {hasColors && (
            <div className="mt-8">
              <ProductColorOptions
                bodyColorOptions={detail!.bodyColorOptions ?? []}
                lightColorOptions={detail!.lightColorOptions ?? []}
              />
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={waInfo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-ink-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t("ctaRequestQuote")}
            </a>
            <a
              href="tel:+902122440605"
              className="inline-flex items-center gap-2.5 rounded-full border border-ink-400 px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {t("callUs")}
            </a>
          </div>

          {detail?.downloads && detail.downloads.some((d) => d.url) && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              {detail.downloads
                .filter((d) => d.url)
                .map((d) => (
                  <li key={d.label}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink-700 underline decoration-ink-300 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                    >
                      <FileDown className="h-4 w-4" aria-hidden />
                      {d.label}
                    </a>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </section>

      {/* Şartname */}
      {hasDetail && (
        <section aria-labelledby="spec-title" className="border-t border-ink-200 bg-ink-50">
          <div className="mx-auto grid max-w-page gap-10 px-5 py-16 md:px-10 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <div className="lg:col-span-4">
              <h2 id="spec-title" className=" text-headline-sm font-semibold tracking-[-0.02em]">
                {t("specTableTitle")}
              </h2>
              {detail!.description && (
                <p className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-ink-700 text-pretty">{detail!.description}</p>
              )}
              {detail!.usageAreas.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-[13px] font-medium text-ink-600">{t("usageAreasTitle")}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {detail!.usageAreas.map((area) => (
                      <li key={area} className="rounded-full border border-ink-300 px-3.5 py-1.5 text-[13px] text-ink-700">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-12 lg:col-span-8">
              {hasTechnicalSpecs && (
                <div>
                  <h3 className=" text-2xl font-semibold tracking-[-0.02em]">{t("technicalSpecs")}</h3>
                  <table className="mt-4 w-full border-t border-ink text-[15px]">
                    <tbody>
                      {detail!.technicalSpecs.map((s) => (
                        <tr key={s.label} className="border-b border-ink-300">
                          <th scope="row" className="w-2/5 py-3.5 pe-6 text-start align-top font-normal text-ink-600">
                            {s.label}
                          </th>
                          <td className="tabular py-3.5 align-top">{s.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {hasFeatures && (
                <div>
                  <h3 className=" text-2xl font-semibold tracking-[-0.02em]">{t("features")}</h3>
                  <table className="mt-4 w-full border-t border-ink text-[15px]">
                    <tbody>
                      {detail!.features.map((f) => (
                        <tr key={f.label} className="border-b border-ink-300">
                          <th scope="row" className="w-2/5 py-3.5 pe-6 text-start align-top font-normal text-ink-600">
                            {f.label}
                          </th>
                          <td className="py-3.5 align-top">{f.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {detail!.downloads && detail!.downloads.length > 0 && (
                <div>
                  <h3 className=" text-2xl font-semibold tracking-[-0.02em]">{t("downloadableMedia")}</h3>
                  <ul className="mt-4 border-t border-ink">
                    {detail!.downloads.map((d) => (
                      <li key={d.label} className="border-b border-ink-300">
                        {d.url ? (
                          <a
                            href={d.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-4 py-3.5 text-[15px] transition-colors hover:text-ink"
                          >
                            <span className="flex items-center gap-3">
                              <FileDown className="h-4 w-4 text-ink-500" aria-hidden />
                              {d.label}
                            </span>
                            <ArrowRight className={arrowCls} aria-hidden />
                          </a>
                        ) : (
                          <span className="flex items-center gap-3 py-3.5 text-[15px] text-ink-600">
                            <FileDown className="h-4 w-4" aria-hidden />
                            {d.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {hasWarnings && (
        <section className="mx-auto max-w-page px-5 py-16 md:px-10 lg:py-20">
          <div className="lg:ms-[calc(33.333%+1.17rem)]">
            <ProductWarningsAccordion
              mountingTitle={t("mountingWarnings")}
              importantTitle={t("importantWarnings")}
              warrantyTitle={t("warrantyTerms")}
              mounting={
                detail!.mountingSafetyWarnings?.length
                  ? { intro: detail!.mountingSafetyWarnings[0], items: detail!.mountingSafetyWarnings.slice(1) }
                  : undefined
              }
              important={detail!.importantWarnings?.length ? { items: detail!.importantWarnings } : undefined}
              warranty={
                detail!.warrantyTerms && detail!.warrantyTerms.items.length > 0
                  ? { title: detail!.warrantyTerms.title, items: detail!.warrantyTerms.items }
                  : undefined
              }
            />
          </div>
        </section>
      )}

      {/* Teklif bandı */}
      <section className="bg-ink-100">
        <div className="mx-auto flex max-w-page flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="max-w-[40ch] text-2xl leading-snug text-balance md:text-3xl font-semibold tracking-[-0.02em]">{t("ctaQuote")}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={waQuote}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-ink-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {t("ctaWhatsApp")}
            </a>
            <Link
              href={`${base}/contact`}
              className="group inline-flex items-center gap-2 px-2 py-3.5 text-[15px] font-medium underline decoration-ink-400 underline-offset-[6px] hover:decoration-ink"
            >
              {t("contactForm")}
              <ArrowRight className={arrowCls} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="py-16 md:py-24" aria-labelledby="similar-products-heading">
          <div className="mx-auto max-w-page px-5 md:px-10">
            <h2 id="similar-products-heading" className=" text-headline-sm font-semibold tracking-[-0.02em]">
              {t("similarProducts")}
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {relatedProducts.map((p) => (
                <li key={p.id}>
                  <Link href={`${base}/products/${categorySlug}/${p.id}`} className="group block">
                    <div className="relative aspect-square overflow-hidden bg-ink-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.listImagePath ?? FALLBACK_IMAGE}
                        alt=""
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover mix-blend-multiply transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="mt-4 border-t border-ink-300 pt-3 text-[15px] font-medium leading-snug text-balance">
                      {p.name}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

export function generateStaticParams() {
  const categories = [
    "ray-spot",
    "surface-mounted",
    "recessed",
    "linear",
    "magnet",
    "industrial-lighting",
    "outdoor",
    "emergency-lighting",
    "wall-light",
    "bronze-collection",
    "pendant",
    "lamp-shade",
  ];
  const params: { categorySlug: string; slug: string }[] = [];
  for (const categorySlug of categories) {
    const products = getProductsByCategory(categorySlug);
    for (const p of products) {
      params.push({ categorySlug, slug: p.id });
    }
  }
  return params;
}
