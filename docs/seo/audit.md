# SEO denetimi — asialux.com.tr (2026-12-06)

Kapsam: yeni tasarımın yayına girdiği gün (merge 6ae8620) canlı site; tr / en / ar. Diğer raporlar:
[duplicate-content.md](duplicate-content.md) · [keywords.md](keywords.md) · [action-plan.md](action-plan.md) ·
[search-console.md](search-console.md). Hızlı teknik düzeltmeler: PR #5 (`seo/quick-fixes`).

## Özet

Teknik temel sağlam: 1.899 adresin tamamı 200, her sayfada tek H1, kendine işaret eden canonical, karşılıklı hreflang +
x-default, içerik ve bağlantılar JavaScript'siz HTML'de var, laboratuvar Core Web Vitals değerleri çok iyi (mobil
performans 89–100). Sorun içerik tarafında:

1. **Ürün sayfaları masialux.com'un kopyası** (TR %77 birebir) ve sayfa sözcüklerinin ~%85'i her üründe aynı uyarı /
   garanti metni. Google ürün kodu aramalarında büyük olasılıkla masialux'u gösterir.
2. **Ürün verisinde hatalar**: 25 ürün başka bir ürünün kod / güç / lümen değerini gösteriyor; 74 dış mekân ürününün 68'i
   "çift yönlü duvar aplik" olarak tanımlanıyor.
3. **Meta veriler zayıftı**: ürün açıklamalarının %86'sı 70 karakterin altında, 756 sayfada kopya açıklama, kategori
   başlıkları tek kelime ("Ray Spot | Asialux"). → PR #5 ile düzeltildi.
4. **EN / AR sayfalara sunucu HTML'inde hiç iç bağlantı yoktu** (dil menüsü yalnız tıklanınca oluşuyor). → PR #5.

Gerçekçi beklenti: marka aramaları kısa sürede; ürün kodu aramaları ancak özgünleştirmeden sonra; genel terimler
("ray spot", "sıva altı spot") 6+ ay ve içerik + bağlantı yatırımıyla. Ayrıntı: action-plan.md › Beklenti.

## Yöntem

- **Tarama:** sitemap (1.881 adres) + iç bağlantı keşfi, 3 eşzamanlı istek, istek başına 250 ms bekleme, JavaScript'siz
  ham HTML (Googlebot'un ilk dalgasının gördüğü). Toplam 1.899 adres (18'i `/applications?space=…`).
- **Yönlendirmeler:** eski WordPress adres kalıpları, alan adı varyantları, sonda `/`, büyük harf; Internet Archive
  kayıtları (eski sitenin arşivi çok az: 20 HTML adresi).
- **Yapısal veri:** sayfadaki JSON-LD, Google Arama Merkezi kurallarına göre yerel denetim (Organization, BreadcrumbList,
  Product snippet, Article). Yayından sonra Google Rich Results Test ile teyit edilmeli (search-console.md).
- **Core Web Vitals:** PageSpeed Insights API anahtarsız günlük kotası dolu döndü (HTTP 429). Yerine **Lighthouse 13.7
  yerel** (Chrome headless, mobil varsayılan kısıtlama, her şablon 2 ölçüm ortalaması). **CrUX saha verisi alınamadı**
  (API anahtarı gerekir); Vercel Speed Insights projede açık → saha verisi Vercel panelinde (sahip bakmalı).
- **Kopya içerik:** 51 ürün örneklemi, masialux.com ürün API'si ile; ayrıntı duplicate-content.md.

## Bulgular

Önem: **P0** hemen (doğruluk / görünürlüğü engelleyen) · **P1** ilk 30 gün · **P2** 90 gün · **P3** iyileştirme.
Durum: ✅ PR #5'te düzeltildi · ⏳ açık. Sahip: kod / içerik / sahip.

### P0

| # | Bulgu | Kanıt | Durum / kim |
| --- | --- | --- | --- |
| P0-1 | **Yanlış ürün verisi (şablon sızıntısı).** Kaydı olmayan ürünler bir "şablon" ürünün detayını alıyor; alt başlık, açıklama ve teknik değerler başka ürüne ait. | 25 ürün × 3 dil = 75 sayfa: ör. MD 126 "MD 010 · 3 W · 170 lm" (doğrusu 8 W / 820 lm); MD 151-1…6, MD 170, MD 171, MD 603, MD 1002/1003 → MD 010; MR 1021-100, MR 1070 → MR 1001; MS 630/650/702 → MS 700-70 (tam liste duplicate-content.md). Dış mekân 68/74 ürün "Çift Yönlü Duvar Aplik" (lambader, bahçe, kazıklı çim dahil). | ⏳ içerik + kod (`data/productDetails.ts`: şablondan alt başlık / açıklama / teknik değer devralmayı kapat; eksik ürün verisi girilsin) |
| P0-2 | **Ürün içeriği masialux.com ile birebir.** | TR %77 birebir kelime (42 ürün); masialux paragraflarının %79'u asialux'ta aynen. EN %4,5 (ayrı çeviriler). | ⏳ içerik + kod — öneri sırası duplicate-content.md |

### P1

| # | Bulgu | Kanıt | Durum / kim |
| --- | --- | --- | --- |
| P1-1 | Ürün meta açıklamaları kısa, kopya, bazıları yanlış ürüne ait | 1.549 / 1.809 ürün sayfasında < 70 karakter; 63 açıklama metni 756 sayfada tekrar ("Asialux Özel Koleksiyon Sarkıt Aydınlatma Armatür" ×62 / dil; "… MD 010" ×15). | ✅ Şablon: "{kod + ad} ({grup}): teknik özellikler, datasheet ve 2D/3D çizimler. Proje teklifi için…" — 3 dilde 0 kopya, ort. 118–131 karakter |
| P1-2 | Başlıklar arama terimi taşımıyor | Kategori: "Ray Spot \| Asialux", "Magnet \| Asialux"; EN'de de "Ray Spot" (İngilizce arama "track light"). Ürün: "LUCA SERİSİ \| MR 1001 RAY SPOT \| Asialux". Ana sayfa: "Premium Aydınlatma Çözümleri \| Asialux". | ✅ Kategori: "Sıva Altı LED Spot ve Downlight Armatürleri", "LED Track Spotlights – Track Lighting Luminaires" (H1 değişmedi). Ürün: "MR 1001 Luca Serisi Ray Spot". Ana sayfa: "Asialux \| Premium LED Armatür ve Mimari Aydınlatma" |
| P1-3 | EN / AR sayfalara taranabilir iç bağlantı yok | TR ana sayfadan bağlantı izlenerek 1.266 adrese (tüm EN / AR) ulaşılamıyor; Google bunları yalnız sitemap ve hreflang'den buluyor. Dil menüsü ve mobil menü yalnız açılınca DOM'a giriyor. | ✅ Footer'a her sayfanın diğer dil karşılığına `<a hreflang>` bağlantıları |
| P1-4 | Masialux markalı PDF'ler asialux alan adında dizine eklenebilir | `/downloads/…` 872 dosya masialux.com'dan proxy; datasheet'lerde "Design by Masialux", "www.masialux.com". | ✅ `/downloads/*` → `X-Robots-Tag: noindex, nofollow` (Vercel önizlemesinde doğrulanacak). ⏳ Kalıcı: Asialux markalı datasheet (içerik / tasarım) |
| P1-5 | İnce ürün sayfaları | 74 TR ürün (× 3 dil = 222 sayfa) < 120 kelime: 66 sarkıt (çoğu 38 kelime: yalnız kod, renk), 5 abajur, 3 ray spot (MR 1071, 1081, 1090). | ⏳ içerik (önce bunlar; duplicate-content.md) |
| P1-7 | Ana sayfa iddiası ile ürün verisi çelişiyor | Ana sayfa "CRI > 90 optik" (claims.ts, sahip onayı); magnet grubundaki 18 ürün kaydının teknik tablosunda "CRI 80". Alıcı iki sayfayı yan yana görür. | ⏳ sahip + içerik: magnet değerleri güncellensin ya da iddia "çoğu seride" diye daraltılsın |
| P1-6 | Yapısal veri eksikleri | BreadcrumbList hiç yok; Organization logosu 405×70 (Google en az 112×112 ister), adres / iletişim yok; Product'ta `sku` yok; BlogPosting'de `author`, `dateModified` yok; WebSite'ta SearchAction yok. | ✅ BreadcrumbList (grup, ürün, blog); Organization adres + ContactPoint + 480×480 logo; Product sku / mpn / manufacturer; BlogPosting author / dateModified / mainEntityOfPage; WebSite @id + SearchAction |

### P2

| # | Bulgu | Kanıt | Durum / kim |
| --- | --- | --- | --- |
| P2-1 | EN / AR ürün metinleri makine çevirisi; terim seçimi | EN grup adı "Ray Spot" (aranan: "track spotlight / track light"); AR "راي سبوت" harf çevirisi (aranan: "سبوت تراك", "اضاءة مسار"). | ⏳ sahip kararı + içerik (keywords.md › terim önerileri). Başlıklarda doğru terimler PR #5 ile kullanıldı |
| P2-2 | Hakkımızda metninin %45'i masialux ile ortak | 18 cümleden 7'si birebir. | ⏳ içerik (liste duplicate-content.md) |
| P2-3 | Blog zayıf | 6 yazı, hepsi Ocak–Şubat 2025, stok fotoğraf (Unsplash), genel konular; 18 sayfanın 17'sinde başlık > 60 karakter; blog yazısında LCP 3,7 sn (dış kaynaklı kapak görseli). | ⏳ içerik (keywords.md › 10 konu) + kod (kapak görsellerini yerel webp'e taşı) |
| P2-4 | x-default Türkçe | İhracat odaklı sitede tr / en / ar dışındaki dillerde arayana Türkçe sayfa önerilir. | ⏳ sahip kararı: x-default → `/en` önerilir (kod değişikliği küçük: `lib/seo.ts` + next-intl Link başlığı) |
| P2-5 | Sitemap `lastmod` her derlemede "şimdi" | 1.881 adresin hepsi yayın anının saatini taşıyordu; Google tutarsız lastmod'u yok sayar. | ✅ yalnız blog yazılarında gerçek tarih |
| P2-6 | İç arama sonuç sayfası dizine açık | `/products/search?q=…` index, follow. | ✅ noindex, follow |
| P2-7 | Ürün zengin sonucu yok (beklenen) | Fiyat / teklif / yorum yok → Google ürün snippet'ine uygun değil; Search Console "Ürün snippet'leri" raporunda uyarı görülecek. | Kabul. Fiyat yayımlanmadıkça çözümü yok; Product işareti varlık bilgisi için kalıyor |
| P2-8 | Sosyal profiller doğrulanmadı | `sameAs`: instagram.com/asialux, facebook.com/asialux, linkedin.com/company/asialux (yanıt 200 ama hesabın Asialux'a ait olduğu doğrulanamadı). | ⏳ sahip: hesaplar şirketin değilse `data/site.ts › SOCIAL` güncellenmeli |
| P2-9 | Yinelenen ürün adları | MD 121-2-60 ile MD 122-2-60 aynı adı taşıyor ("ALBA SERİSİ MD 122-2-60"); MD 601-1-100 / MD 160-1-100 aynı. "MP 300-30" üç dilde yalnız kod. | ⏳ içerik (P0-1 ile birlikte) |

### P3

| # | Bulgu | Not |
| --- | --- | --- |
| P3-1 | `http://asialux.com.tr` → https apex → www: 2 adım (308, 308) | Vercel varsayılanı; sorun değil |
| P3-2 | Eski WordPress adresleri sonda `/` ile 2 adım (308 + 301) | `/urun/luca-serisi-mr-1001-ray-spot/` → `/products/ray-spot/mr-1001` çalışıyor. Google 10 adıma kadar izler |
| P3-3 | `/tr/...` → öneksiz 307 (geçici) | next-intl varsayılanı; bu adresler hiç yayımlanmadı |
| P3-4 | Büyük harfli ürün adresi 404 (`/products/ray-spot/MR-1001`) | İstenirse middleware'de küçük harfe 301 |
| P3-5 | Ürün kartı ve küçük resimlerde `alt=""` | Kart bağlantısı zaten ürün kodunu taşıyor (erişilebilirlik açısından doğru); ana galeri görseli ürün adını alt metin olarak alıyor. Görsel arama için yeterli |
| P3-6 | Görsel sitemap yok | 600 ürün fotoğrafı için `images` alanlı sitemap, Google Görseller'de ürün kodu aramalarına yardımcı olur |
| P3-7 | Root `description` ve `keywords` İngilizce | Yalnız açıklaması olmayan sayfalara düşer (arama sayfası, 404); `keywords` etiketi Google'da kullanılmaz |

## Teknik kontrol listesi (canlı, PR öncesi)

| Konu | Sonuç |
| --- | --- |
| Durum kodları | 1.899 / 1.899 = 200; taramada kırık iç bağlantı yok |
| Dış bağlantılar | 4 (wa.me, Instagram, Facebook, LinkedIn) — hepsi yanıt veriyor |
| İndirme bağlantıları | 872 (452 PDF, 420 ZIP), örneklem 60 / 60 çalışıyor |
| Title | Var, tek; ürünlerde 87 sayfa > 60 karakter; tekrarlar yalnız `?space=` varyantları ve dil başına tek kelime kategori adları |
| Meta description | Her sayfada var; ürünlerde kısa / kopya (P1-1) |
| H1 | 1.899 sayfada tam 1 adet |
| Canonical | Her sayfada 1 adet, kendine; `?space=` varyantları `/applications`'a |
| hreflang | tr / en / ar + x-default (→ tr); karşılıklı; HTML ve HTTP `Link` başlığı tutarlı |
| robots | `index, follow` her yerde; `X-Robots-Tag` yok; robots.txt `Disallow: /api/` + sitemap |
| `lang` / `dir` | Doğru (ar → rtl) |
| Sitemap | 1.881 adres = tr / en / ar × 627; tümü 200, tümü bağlantıyla da ulaşılabilir (yetim yok) |
| Tıklama derinliği (TR) | Ana sayfa → grup 1 → ürün 2; ürün başına en az 2 iç bağlantı (ort. 10) |
| URL yapısı | Küçük harf, tireli, dil öneki (tr öneksiz); temiz |
| JS'siz render | Ürün kartları, ürün metni, teknik tablo, uyarılar, bağlantılar sunucu HTML'inde. İstisna: dil menüsü, mobil menü, filtreler (istemci) |
| Alan adı | `asialux.com.tr` → `www` **308** (kalıcı; yayın öncesi 307 idi, düzeltilmiş) |
| Eski WordPress | `/urun/*`, `/urun-kategori/*`, `/hakkimizda`, `/iletisim`, `/feed` → 301 çalışıyor; `/sitemap_index.xml`, `/product-category/*`, `/kategori/*` 404 |

## Core Web Vitals (laboratuvar, Lighthouse 13.7 mobil, 2 ölçüm ort.)

| Şablon | Perf. | SEO | LCP | CLS | TBT | Sayfa ağırlığı |
| --- | --- | --- | --- | --- | --- | --- |
| Ana sayfa TR | 99 | 100 | 1,5 sn | 0 | 14 ms | 2,5 MB |
| Ana sayfa EN | 100 | 100 | 1,5 sn | 0 | 14 ms | 2,4 MB |
| Ana sayfa AR | 99 | 100 | 1,9 sn | 0 | 2 ms | 1,7 MB |
| Ürünler | 100 | 100 | 1,7 sn | 0 | 7 ms | 0,7 MB |
| Grup (sıva altı, 140 ürün) | 100 | 100 | 1,4 sn | 0 | 13 ms | 0,7 MB |
| Ürün (MR 1001) | 100 | 100 | 1,3 sn | 0 | 2 ms | 0,7 MB |
| Blog yazısı | 89 | 100 | **3,7 sn** | 0 | 18 ms | 0,8 MB |
| Hakkımızda | 94 | 100 | 2,6 sn | 0 | 5 ms | 1,1 MB |

Masaüstü (ana sayfa, grup, ürün): 100 / LCP 0,3–0,4 sn. Saha verisi (CrUX) alınamadı; yeni sitenin 28 günlük
saha verisi henüz oluşmadı. Tek iyileştirme adayı: blog kapak görselleri (images.unsplash.com → yerel webp, `fetchPriority`).

## PR #5'te yapılanlar (yalnız teknik / meta; sayfa metinleri değişmedi)

- `lib/seo.ts`: `displayCase` (büyük harfli katalog adlarını başlıkta okunur yapar; kod önekleri, LED / IP gibi
  kısaltmalar ve seri adları korunur), `breadcrumbLd`, `ORGANIZATION_ID` / `WEBSITE_ID`.
- `messages/*.json › seo`: ana sayfa, ürünler, 12 grup başlığı, grup adları, açıklama şablonları (tr / en / ar).
- Ürün, grup, ürünler, ana sayfa, blog dizini, blog yazısı metadata + JSON-LD.
- `components/Footer.tsx`: dil bağlantıları. `app/sitemap.ts`: lastmod. Arama sayfası noindex.
- `next.config.js`: `/downloads/*` X-Robots-Tag. `public/images/logo-square.png`: Organization logosu.

Doğrulama: `tsc`, `next lint`, `next build` temiz; yerel üretim sunucusunda 1.881 sitemap adresi 200, 3 dilde ürün
açıklamalarında 0 kopya, tüm sayfalarda 3 dil bağlantısı, JSON-LD Google kurallarına göre geçerli (Product için beklenen
"offers yok" uyarısı dışında).
