# Yeniden tasarım önizlemesi: "Mekân hikâyesi" ve "Teknik pafta"

Branch: `feat/redesign-preview` (PR #1 branch'inden). Kapsam: ana sayfa, ürün detay sayfası, ortak Header/Footer. Ayrıca Masialux adının site genelinden kaldırılması.

> ⚠️ **DEGRADED: single-context.** Bu bir orkestrasyon görevi ve alt-ajan kullanılmadı. Impeccable'ın critique ve audit adımları ayrı ajanlar yerine aynı bağlamda yapıldı. Yön sahip tarafından sabitlendiği için ("pinned whole") `concept-seed` atlandı.

## Sahip kararları

- **Hedef kitle:** premium segment.
- **Marka rengi:** logodaki #019EE2. Tek vurgu olarak kullanılıyor ve az kullanılıyor.
  - Eski `#1d4ed8` mavisi kaldırıldı.
  - Logodaki CSS `invert` (turuncu görünüm) kaldırıldı.
- **Stats:** Rakamlar aynen korundu (50+, 1000+, 20+, 500+).
- **Masialux:** Sitede görünmüyor. Ayrıntılar aşağıda.
- **Tema:** Açık zemin. Koyu tema yok.

## Neler değişti

### Ana sayfa: "Mekân hikâyesi"

Bölüm sırası:
1. **Hero:** Tipografik giriş: "Her mekâna, kendi ışığı." Gerçek ürün sayısı veriden hesaplanıyor (603).
2. **Tam genişlik otel lobisi fotoğrafı:** İki armatür noktası var (Aplik, Abajur ve Lambader).
3. **Stats ledger:** Çizgili, sade bir rakam satırı.
4. **Mekâna göre:** 6 mekân sekmesi.
   - Her mekânın kendi fotoğrafı ve armatür noktaları var.
   - Sağ sütunda "Bu mekânda" altında ilgili kategoriler ve ürün sayıları listeleniyor.
5. **Ürün grupları:** 12 kategori. Ürün fotoğrafları taş zemin üzerinde.
6. **Projelerden:** Tam genişlik restoran fotoğrafı (parallax) ve üstüne binen metin paneli.
7. **Referanslar:** Tek satır, gri tonlu logolar. Hover'da renkli.
8. **Yazılar** (blog).
9. **İletişim bandı:** WhatsApp, telefon, form ve adres.

Kaldırılanlar:
- gradyan başlık
- tekrarlanan rozet/başlık
- "Neden Asialux" ikon kartları
- gökkuşağı overlay'li uygulama kartları
- tekrar eden hero görseli
- koyu CTA bandı ve glow lekeleri

### Ürün sayfası: "Teknik pafta"

- Solda galeri: Embla ile kaydırılabilir, okları ve küçük resimleri var.
- Sağda kimlik bloğu: H1, alt başlık, model ve stok kodu.
- **Anahtar değer şeridi:** Güç, Işık akısı, Renk sıcaklığı, CRI, IP ve Ölçüler.
  - Veride hangisi varsa o gösterilir.
  - Değer kalıbından bulunur (`lib/specs.ts`), dilden bağımsızdır.
- Renk seçenekleri.
- **CTA:** "Teklif / Bilgi Al" (WhatsApp) ve "Telefonla arayın". Doküman kısa yolları da burada.
- **Şartname:** Açıklama ve kullanım alanları, Teknik özellikler ve Özellikler tabloları, indirilebilir medya.
- Montaj, Önemli Uyarılar ve Garanti akordeonu.
- Teklif bandı ve benzer ürünler.
- Başlık sırası düzeltildi: H1 → H2 → H3.

### Ortak

- **Header:** Kâğıt zemin, logo orijinal renginde, aktif sayfada camgöbeği çizgi, kâğıt zeminli mobil menü.
- **Footer:** Açık taş zemin.
- **WhatsApp düğmesi:** RTL'de sola geçiyor.
- **`<html lang dir>`:** Artık dile göre ayarlanıyor. `<html>` ve `<body>` `app/[locale]/layout.tsx` içine taşındı.
- **RTL:** Mantıksal boşluk sınıfları (`gap`, `ms`/`me`, `start`/`end`) kullanılıyor, yönlü ikonlar `rtl:-scale-x-100` ile çevriliyor. Arapça fontlar eklendi.
- **Uygulamalar sayfası:** Gökkuşağı overlay'i nötr bir karartmaya çevrildi.
- **Kaldırılan kod:** Kullanılmayan `LightRays`/`Prism` bileşenleri ve `ogl` paketi.
- **Favicon:** Eklendi.

## Yazı tipleri ve paketler

- **Display:** Cormorant Garamond 400/500 (dik). Latin, latin-ext ve Kiril.
- **Metin:** Commissioner (değişken). Latin, latin-ext ve Kiril.
- **Arapça:** Noto Naskh Arabic (başlık) ve IBM Plex Sans Arabic (metin). Yalnız `ar` sayfalarında yükleniyor.
- **Preload:** Yalnız Latin alt kümesi preload ediliyor. Diğer alt kümeler `unicode-range` ile ihtiyaç anında iniyor.
- **Eklenen paketler** (sabit sürüm):
  - `lenis@1.3.27`: yumuşak kaydırma
  - `embla-carousel-react@8.6.0`: ürün galerisi
- **Kaldırılan paket:** `ogl`.
- framer-motion zaten projede vardı. Parallax, sekme geçişi ve clip-reveal için kullanıldı.

## Hareket

- **Lenis:** Masaüstü tekerlekte yumuşak kaydırma. Dokunmatikte yerel kaydırma korunuyor.
- **Hero ve proje fotoğrafı:** Yavaş parallax (%4 ve %7).
- **Mekân değişimi:** Okuma yönünde `clip-path` perde (1 sn, out-expo).
- **Bölüm girişleri:** `rise` ve `clip` reveal.
  - **İçerik varsayılan olarak görünür.** Animasyon yalnız JS çalıştığında ve öğe ilk ekranda değilse devreye giriyor. Baseline F13 bulgusu böyle çözüldü.
- **Hover:** Oklar 4px kayıyor, başlıkların altı çiziliyor, ürün görseli 1.04 ölçekleniyor.
- **`prefers-reduced-motion`:** Lenis, reveal, parallax ve hotspot nabzı kapanıyor.

## Ölçümler

### `npx impeccable detect`

Baseline ile aynı tarama seti ve aynı ayarlar (`--no-design-system`). Set: kaynak kod; `/`, `/products/ray-spot`, `/products/ray-spot/mr-1001`; 1280 ve 390 genişlik.

| | Önce | Sonra |
|---|---|---|
| Toplam bulgu | **44** | **0** |
| `/ar` (ek tarama) | – | 0 |

- Varsayılan mod (DESIGN.md ile) da 0 bulgu verdi.
- Ham çıktılar: `docs/design/preview/detect-*.json`.

### LCP / CLS

Koşullar: production build, kısıtlı ağ (~1.2 MB/s, 150 ms gecikme), CPU 4× yavaşlatılmış. Değerler 5 ölçümün medyanı.

| Sayfa | Önce LCP | Sonra LCP | Önce CLS | Sonra CLS | Aktarım (önce → sonra) |
|---|---|---|---|---|---|
| Ana sayfa, 1440 | 2296 ms | **1104 ms** | 0 | 0 | 15.2 MB → 0.96 MB |
| Ana sayfa, 390 | 2400 ms | **768 ms** | 0 | 0 | 8.4 MB → 0.68 MB |
| Ürün sayfası, 1440 | 592 ms | **588 ms** | 0 | 0 | 0.89 MB → 0.87 MB |
| Ürün sayfası, 390 | 600 ms | **596 ms** | 0 | 0 | 0.89 MB → 0.87 MB |

Mekân fotoğrafları 1.4 MB'lık PNG'lerden üretilen 800 ve 1400 px WebP sürümleri (`public/images/spaces/`). Hero görseli `<link rel="preload">` ile erken yükleniyor.

## Masialux temizliği

- **Görünür metin:** Ürün verisindeki "Masialux" ifadeleri "Asialux" yapıldı. Arapça yazımı ("ماسيالوكس") da değiştirildi.
  - Dosyalar: `data/productDetailsScraped.json`, `productDetails.ts`, `productDetailGlossary.ts`, `productDetailTranslations.ts`.
- **Hakkımızda:** Metin tr/en/ar dillerinde marka adı anılmadan yeniden yazıldı: 2022'de kuruluş, 2005'ten bu yana biriken deneyim.
- **Görseller:**
  - `masialux.com/images` adresinden gelen **53 ürün görseli** yerel WebP kopyaya geçirildi (`public/images/products/catalog/`).
  - Dosya adında marka geçen **116 görsel** yeniden adlandırıldı ve referansları güncellendi.
- **Linkler:**
  - **887 doküman linki** (datasheet, kılavuz, 2D/3D) artık `/downloads/...` olarak sunuluyor. `next.config.js` içindeki rewrite isteği sunucu tarafında kaynağa iletiyor. Ziyaretçi yalnız Asialux alan adını görüyor; yerelde test edildi, PDF 200 dönüyor.
  - **Bu dosyalar henüz yerel kopya değil.** Kaynak kapanırsa linkler kırılır. Taşınması için ayrı bir iş gerekiyor (zip'lerle birlikte büyük hacim).
- **Meta ve JSON-LD:** Ürün metadata'sı ve JSON-LD aynı veriden üretildiği için temiz.
  - Build çıktısının tamamında (`.next/server`, `.next/static`) "masialux"/"ماسيا" geçmiyor.
  - 18 örnek sayfa ve sitemap ayrıca tarandı.
- **Sertifikalar:** Belge görsellerinin hepsinde önceki firma unvanı yazıyor. Görsel içeriği değiştirilemeyeceği için Hakkımızda'daki sertifika bölümü **gizlendi** (`app/[locale]/about/page.tsx`). Asialux adına belgeler gelince geri açılmalı.
- **Kalan iç izler** (sitede görünmez): `scripts/` altındaki scraper dosyaları ve `next.config.js`'teki doküman kaynağı (`DOCUMENT_ORIGIN`).

## Critique / audit özeti (sonra)

Önceki P1 bulgularının durumu (`baseline-critique.md`):

| Bulgu | Durum |
|---|---|
| F1 Marka rengi çatışması | Kapandı. Tek vurgu #019EE2, invert yok. |
| F2 Hero tekrarı ve gradyan | Kapandı. |
| F3 Tıklanamayan uygulama kartları | Ana sayfadan kaldırıldı. Yerine armatür noktaları ve kategori linkleri geldi. |
| F4 RTL ve `<html lang dir>` | Dokunulan sayfalarda kapandı. |
| F5 Aynı şablon bölümler | Kapandı. Her bölümün kendi kompozisyonu var. |

Açık kalanlar:

1. **P2: Armatür noktaları kategoriye bağlanıyor, ürüne değil.**
   - Fotoğraftaki armatürün kesin ürün kodu bilinmiyor.
   - `data/spaces.ts` dosyasında `productId` eklenerek doğrudan ürün sayfasına bağlanabilir. Bu eşleme sahipten gelmeli.
2. **P2: de ve ru dilleri aktif değil.** `i18n.ts` dosyasında yalnız tr, en ve ar açık; bu baseline'da da böyleydi. de/ru mesaj dosyalarında 117 anahtar eksik, ürün verisi çevirisi yok. Bu turda eklenen yeni metinler 5 dilin hepsine yazıldı.
3. **P2: Kapsam dışı sayfalar yeni token'larla nötrleşti ama yeniden tasarlanmadı.** Mavi gitti; düzen eski. Bu sayfalar:
   - `/products`
   - kategori listeleri
   - Hakkımızda
   - İletişim
   - Blog
   - Uygulamalar

   `ProductCategories`/`ProductGrid` içindeki Unsplash yedek görselleri de duruyor.
4. **P3: Mobilde hero etiketleri sıkışabiliyor.** Dokunmatik ekranlarda etiketler daima görünür olduğu için 390 px'te iki etiket birbirine yaklaşıyor.
5. **P3: Ürün adları veride BÜYÜK HARF.** Örneğin "LUCA SERİSİ | MR 1001 RAY SPOT". Display serifte büyük harf ağır duruyor. Veri düzeyinde başlık biçimine çevirmek ayrı bir iş.

## Ekran görüntüleri (`docs/design/preview/`)

| Sayfa | Masaüstü (1440) | Mobil (390) |
|---|---|---|
| Ana sayfa (tr) | `home-desktop-1440.webp` | `home-mobile-390.webp` |
| Ürün sayfası (MR 1001) | `product-mr-1001-desktop-1440.webp` | `product-mr-1001-mobile-390.webp` |
| Ana sayfa (ar, RTL) | `home-ar-desktop-1440.webp` | `home-ar-mobile-390.webp` |
| Ürün sayfası (ar) | `product-ar-mr-1001-desktop-1440.webp` | – |
