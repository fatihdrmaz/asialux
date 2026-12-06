import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductDetail } from "@/data/productDetails";
import { getProductById, getProductsByCategory } from "@/data/products";
import { ArrowRight, ChevronRight, FileDown, MessageCircle, Phone } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { ButtonOutline, ButtonPrimary } from "@/components/ui/Button";
import { buildCards } from "@/lib/catalog";
import { categoryMessageKey } from "@/data/categories";
import { CONTACT } from "@/data/site";
import { getKeySpecs, KEY_SPEC_LABEL } from "@/lib/specs";
import ProductImageGallery from "@/components/ProductImageGallery";
import ProductColorOptions from "@/components/ProductColorOptions";
import ProductWarningsAccordion from "@/components/ProductWarningsAccordion";
import SetWhatsAppProductMessage from "@/components/SetWhatsAppProductMessage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, displayCase, getAlternates, getBaseUrl, ORGANIZATION_ID, social } from "@/lib/seo";

const FALLBACK_IMAGE = "/images/categories/web/ray-spot-640.webp";

type Props = { params: { locale: string; categorySlug: string; slug: string } };

/**
 * Arama sonucu başlığı ve açıklaması (sayfa metni değişmez). Başlık: kod + ad, büyük harfler okunur biçimde
 * ("LUCA SERİSİ | MR 1001 RAY SPOT" → "MR 1001 Luca Serisi Ray Spot"). Açıklama: ürün + grup + doküman / teklif cümlesi.
 * Kazınmış açıklamalar kısa, tekrarlı ve bazı ürünlerde başka bir ürüne ait olduğu için (docs/seo/audit.md) kullanılmaz.
 */
async function productSeo(locale: string, categorySlug: string, slug: string) {
  const detail = getProductDetail(categorySlug, slug, locale);
  const product = getProductById(categorySlug, slug);
  if (!detail && !product) return null;
  const ts = await getTranslations({ locale, namespace: "seo" });
  const tp = await getTranslations({ locale, namespace: "products" });
  const name = detail?.name ?? product!.name;
  const code = detail?.code ?? product?.code ?? "";
  const rest = name.replace(code, " ").replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  const title = code && name.includes(code) ? `${code} ${displayCase(rest, locale)}`.trim() : displayCase(name.replace(/\s*\|\s*/g, " "), locale);
  const key = categoryMessageKey(categorySlug);
  const group = ts.has(`group.${key}` as never) ? ts(`group.${key}` as never) : tp(key as never);
  const hasDocs = (detail?.downloads ?? []).some((d) => d.url);
  // Ad grup adını zaten içeriyorsa ("… Ray Spot") parantez içinde tekrarlanmaz
  const fold = (x: string) => x.toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-GB");
  const label = fold(title).includes(fold(group)) ? title : `${title} (${group})`;
  const description = ts(hasDocs ? "productDescription" : "productDescriptionNoDocs", { name: label });
  return { detail, product, name, title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, categorySlug, slug } = params;
  const seo = await productSeo(locale, categorySlug, slug);
  if (!seo) return { title: "Product" };
  const { detail, product, name, title, description } = seo;
  const path = `products/${categorySlug}/${slug}`;
  const images = detail?.images ?? (product!.listImagePath ? [product!.listImagePath] : []);
  const base = getBaseUrl();
  const ogImages = images.slice(0, 4).map((src) => ({
    url: src.startsWith("http") ? src : `${base}${src}`,
    alt: name,
  }));
  return {
    title,
    description,
    alternates: getAlternates(path, locale),
    ...social(locale, path, {
      title,
      description,
      images: ogImages.length ? ogImages : undefined,
      type: "website",
    }),
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, categorySlug, slug } = params;
  setRequestLocale(locale);
  const t = await getTranslations("productDetail");
  const tn = await getTranslations("nav");
  const tp = await getTranslations("products");

  const detail = getProductDetail(categorySlug, slug, locale);
  const product = getProductById(categorySlug, slug);
  if (!detail && !product) notFound();

  const base = locale === "tr" ? "" : `/${locale}`;
  const productsHref = `${base}/products`;
  const categoryHref = `${base}/products/${categorySlug}`;
  const categoryName = tp(categoryMessageKey(categorySlug) as never);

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
  const seo = await productSeo(locale, categorySlug, slug);
  const productCode = detail?.code ?? product?.code;
  // Fiyat olmadığı için Offer yok: Google ürün zengin sonucu (fiyat / stok) çıkmaz, Search Console "Ürün snippet'leri"
  // raporunda "offers / review / aggregateRating eksik" uyarısı beklenir (docs/seo/search-console.md).
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: seo?.title ?? name,
    description: seo?.description,
    image: images.map((src) => (src.startsWith("http") ? src : `${baseUrl}${src}`)),
    url: productUrl,
    ...(productCode ? { sku: productCode, mpn: productCode } : {}),
    category: categoryName,
    brand: { "@type": "Brand", name: "Asialux" },
    manufacturer: { "@id": ORGANIZATION_ID() },
  };
  const crumbsLd = breadcrumbLd(locale, [
    { name: t("productsBreadcrumb"), path: "/products" },
    { name: categoryName, path: `/products/${categorySlug}` },
    { name: productCode ?? name, path: `/products/${categorySlug}/${slug}` },
  ]);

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

  const relatedCards = buildCards(relatedProducts);
  // Başlık: kod büyük, adın geri kalanı (seri, grup) altında. "LUCA SERİSİ | MR 1001 RAY SPOT" → "MR 1001" + "LUCA SERİSİ RAY SPOT"
  const code = detail?.code ?? product?.code ?? "";
  const restOfName = name.replace(code, " ").replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  const docs = (detail?.downloads ?? []).filter((d) => d.url);

  return (
    <div className="pt-header">
      <JsonLd data={[productLd, crumbsLd]} />
      <SetWhatsAppProductMessage productName={name} categoryName={categoryName} />

      <nav aria-label={tn("breadcrumb")} className="container-page py-6">
        <ol className="flex flex-wrap items-center gap-2 text-label text-ink-600">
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
            <bdi>{detail?.code ?? product?.code ?? name}</bdi>
          </li>
        </ol>
      </nav>

      {/* Pafta başı: galeri + kimlik + anahtar değerler */}
      <section className="container-page grid gap-10 pb-section lg:grid-cols-12 lg:gap-14 lg:pb-28">
        <div className="lg:col-span-7 lg:self-start">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <ProductImageGallery images={images} alt={name} />
          </div>
        </div>

        <div className="lg:col-span-5">
          {code && name.includes(code) ? (
            <h1 className="text-balance text-headline font-bold">
              <bdi className="block tabular">{code}</bdi>
              <span className="mt-2 block text-title-lg font-semibold tracking-[-0.02em] text-ink-600">{restOfName}</span>
            </h1>
          ) : (
            <h1 className="text-balance text-headline-sm font-bold">{name}</h1>
          )}
          {detail?.subtitle && <p className="mt-4 max-w-prose text-pretty text-body text-ink-600">{detail.subtitle}</p>}
          {(detail?.code || detail?.stockCode) && (
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-ui-sm">
              {detail?.code && (
                <div className="flex gap-2">
                  <dt className="text-ink-600">{t("model")}</dt>
                  <dd className="tabular font-semibold">
                    <bdi>{detail.code}</bdi>
                  </dd>
                </div>
              )}
              {detail?.stockCode && (
                <div className="flex gap-2">
                  <dt className="text-ink-600">{t("stockCode")}</dt>
                  <dd className="tabular font-semibold">
                    <bdi>{detail.stockCode}</bdi>
                  </dd>
                </div>
              )}
            </dl>
          )}

          {keySpecs.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3">
              {keySpecs.map((k) => (
                <div key={k.id} className="flex flex-col border-t border-ink pb-5 pe-4 pt-4">
                  <dt className="order-2 mt-1 text-label text-ink-600">{t(KEY_SPEC_LABEL[k.id] as never)}</dt>
                  <dd className="order-1 text-title font-semibold leading-snug tabular">
                    <bdi>{k.value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {hasColors && (
            <div className="mt-8">
              <ProductColorOptions bodyColorOptions={detail!.bodyColorOptions ?? []} lightColorOptions={detail!.lightColorOptions ?? []} />
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonPrimary href={waInfo} icon={<MessageCircle className="h-4 w-4" aria-hidden />}>
              {t("ctaRequestQuote")}
            </ButtonPrimary>
            <ButtonOutline href={CONTACT.phoneHref} magnet={false} icon={<Phone className="h-4 w-4" aria-hidden />}>
              {t("callUs")}
            </ButtonOutline>
          </div>

          {docs.length > 0 && (
            <div className="mt-10">
              <p id="docs-label" className="text-label font-medium text-ink-600">
                {t("downloadableMedia")}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-labelledby="docs-label">
                {docs.map((d) => (
                  <li key={d.label}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-ui-sm font-medium text-ink-700 transition-colors hover:border-ink hover:text-ink"
                    >
                      <FileDown className="h-4 w-4" aria-hidden />
                      {d.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Şartname */}
      {hasDetail && (
        <section aria-labelledby="spec-title" className="bg-surface">
          <div className="container-page grid gap-10 py-section lg:grid-cols-12 lg:gap-14 lg:py-28">
            <div className="lg:col-span-4">
              <h2 id="spec-title" className="text-headline-sm font-bold">
                {t("specTableTitle")}
              </h2>
              {detail!.description && <p className="mt-5 max-w-[60ch] text-pretty text-body text-ink-700">{detail!.description}</p>}
              {detail!.usageAreas.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-label font-medium text-ink-600">{t("usageAreasTitle")}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {detail!.usageAreas.map((area) => (
                      <li key={area} className="rounded-full bg-paper px-3.5 py-1.5 text-label text-ink-700">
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
                  <h3 className="text-title-lg font-semibold">{t("technicalSpecs")}</h3>
                  <table className="mt-4 w-full border-t border-ink text-ui">
                    <tbody>
                      {detail!.technicalSpecs.map((s) => (
                        <tr key={s.label} className="border-b border-line-strong">
                          <th scope="row" className="w-2/5 py-3.5 pe-6 text-start align-top font-normal text-ink-600">
                            {s.label}
                          </th>
                          <td className="py-3.5 align-top tabular">
                            <bdi>{s.value}</bdi>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {hasFeatures && (
                <div>
                  <h3 className="text-title-lg font-semibold">{t("features")}</h3>
                  <table className="mt-4 w-full border-t border-ink text-ui">
                    <tbody>
                      {detail!.features.map((f) => (
                        <tr key={f.label} className="border-b border-line-strong">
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
              {docs.length > 0 && (
                <div>
                  <h3 className="text-title-lg font-semibold">{t("downloadableMedia")}</h3>
                  <ul className="mt-4 border-t border-ink">
                    {docs.map((d) => (
                      <li key={d.label} className="border-b border-line-strong">
                        <a
                          href={d.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-ui transition-colors hover:text-ink"
                        >
                          <span className="flex items-center gap-3">
                            <FileDown className="h-4 w-4 text-ink-600" aria-hidden />
                            {d.label}
                          </span>
                          <ArrowRight className={arrowCls} aria-hidden />
                        </a>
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
        <section className="container-page py-section lg:py-20">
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

      {/* Teklif kartı */}
      <section className="px-gutter pb-section pt-6 md:px-gutter-md" aria-labelledby="product-quote">
        <div className="relative mx-auto max-w-page overflow-hidden rounded-frame bg-ink px-6 py-14 text-paper md:px-16 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 id="product-quote" className="max-w-[24ch] text-balance text-headline-sm font-bold">
              {t("ctaQuote")}
            </h2>
            <div className="flex flex-wrap gap-3">
              <ButtonPrimary href={waQuote} tone="paper" icon={<MessageCircle className="h-4 w-4" aria-hidden />}>
                {t("ctaWhatsApp")}
              </ButtonPrimary>
              <ButtonOutline href={`${base}/contact`} tone="paper" magnet={false}>
                {t("contactForm")}
              </ButtonOutline>
            </div>
          </div>
        </div>
      </section>

      {relatedCards.length > 0 && (
        <section className="container-page pb-section md:pb-28" aria-labelledby="similar-products-heading">
          <h2 id="similar-products-heading" className="text-headline-sm font-bold">
            {t("similarProducts")}
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {relatedCards.map((c) => (
              <li key={c.id}>
                <ProductCard card={c} href={`${base}/products/${categorySlug}/${c.id}`} groupName={categoryName} />
              </li>
            ))}
          </ul>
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
