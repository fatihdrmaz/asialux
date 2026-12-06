# URL haritası (yayın öncesi, 2026-12-06)

## 1. Canlı site ↔ yeni sürüm

| | Adres sayısı |
| --- | --- |
| Canlı `www.asialux.com.tr/sitemap.xml` (main, 6e7bf5f) | 1.881 |
| Yeni sürüm sitemap (feat/redesign-foundation) | 1.881 |
| Aynı | **1.881** |
| Değişen / kaybolan | **0** → bu adresler için 301 gerekmiyor |

Adres yapısı korunuyor: `/`, `/products`, `/products/<grup>`, `/products/<grup>/<ürün>`, `/applications`, `/about`, `/blog`,
`/blog/<yazı>`, `/contact`; Türkçe öneksiz, İngilizce `/en/…`, Arapça `/ar/…` (3 dil × 627 adres).
`/de` ve `/ru` canlıda da 404 (kapalı); yeni sürümde de kapalı, sitemap ve hreflang'de yok.

## 2. Eski WordPress / WooCommerce adresleri (2026 başına kadar)

Alan adı 2026 başına kadar WordPress + WooCommerce (Neve teması) çalıştırıyordu; canlı Next.js sitesinde bu adresler
bugün **404** veriyor. Google'da kalmış olabilecekleri için kalıcı (301) yönlendirme eklendi. Eski sitemap
(`sitemap_index.xml`, Yoast) arşivlenmemiş; kalıplar Internet Archive kayıtlarından ve WooCommerce varsayılanlarından:

| Eski adres | Yeni adres | Nerede |
| --- | --- | --- |
| `/urun/<slug>/` | slug'da geçen ürün kodu → `/products/<grup>/<ürün>`; ürün yoksa slug'daki grup sözcüğü → `/products/<grup>`; o da yoksa `/products` | `middleware.ts` + `lib/legacyRedirects.ts` |
| `/urun-kategori/<slug>/` | grup sözcüğü → `/products/<grup>`, yoksa `/products` | aynı |
| `/hakkimizda`, `/kurumsal`, `/kurumsal/*` | `/about` | `next.config.js` › redirects |
| `/sertifikalar`, `/kalite-belgelerimiz` | `/about#certificates` | aynı |
| `/iletisim`, `/bize-ulasin` | `/contact` | aynı |
| `/magaza`, `/shop`, `/urunler`, `/urunlerimiz`, `/katalog` | `/products` | aynı |
| `/referanslar`, `/projeler`, `/projelerimiz`, `/uygulamalar` | `/applications` | aynı |
| `/haberler`, `/feed` | `/blog` | aynı |
| `/home`, `/anasayfa`, `/index.php` | `/` | aynı |
| `/en/about-us`, `/en/contact-us` | `/en/about`, `/en/contact` | aynı |

Toplam: **23 sabit 301 kuralı + 2 kalıp** (her `/urun/…` ve `/urun-kategori/…` adresi).
Örnekler (yerel üretim sunucusunda denendi):

```
/urun/ozel-koleksiyon-ms-182-1/      308 → /urun/ozel-koleksiyon-ms-182-1 → 301 → /products/pendant   (MS 182-1 katalogda yok)
/urun/luca-serisi-mr-1001-ray-spot   301 → /products/ray-spot/mr-1001
/urun-kategori/sarkit/               308 → 301 → /products/pendant
/iletisim                            301 → /contact
/sertifikalar                        301 → /about#certificates
```

Sondaki `/` önce Next'in standart 308'iyle kırpılır, sonra 301 (iki adım; Google izler).
`/wp-admin`, `/wp-login.php`, `/wp-content/*` bilerek 404 kalır.

## 3. Teknik SEO durumu

| Konu | Durum |
| --- | --- |
| canonical | Her sayfada kendi dil sürümü, `https://www.asialux.com.tr/...` (üretimde `NEXT_PUBLIC_SITE_URL` yoksa da *.vercel.app'e düşmez) |
| hreflang | `tr`, `en`, `ar` + **`x-default` (yeni)** → Türkçe; `de` / `ru` yok |
| robots.txt | `Allow: /`, `Disallow: /api/`, sitemap adresi; Vercel önizlemeleri otomatik `noindex` |
| OG / Twitter | **Düzeltildi:** sayfa düzeyindeki `openGraph` kökü eziyordu; çoğu sayfada `og:image`, `og:site_name`, `og:locale`, `og:url` yoktu. Artık her sayfada var (ürün: ürün fotoğrafları, grup: grup kesiti, diğerleri: varsayılan görsel); Twitter kartı sayfa başlığıyla |
| JSON-LD | Organization + WebSite (ana sayfa), CollectionPage (grup), Product (ürün), ürün sayısı "500+" |
| Google Analytics | Canlıda `G-C068SYJC82` yükleniyor (gtag); yeni sürümde değişmedi |
| Vercel Web Analytics / Speed Insights | Canlıda `/_vercel/insights/script.js` ve `/_vercel/speed-insights/script.js` 200 → projede açık; bileşenler yeni sürümde de kökte |

## 4. Sahibin Vercel'de bakması gereken

- `asialux.com.tr` (www'suz) → `www` yönlendirmesi şu an **307** (geçici). Vercel › Project › Settings › Domains ›
  `asialux.com.tr` › Redirect to `www.asialux.com.tr` için **308 (Permanent)** seçilmeli.
- `/tr/...` → öneksiz adres 307 (next-intl). Bu adresler hiç sitemap'te olmadı; dokunulmadı.
