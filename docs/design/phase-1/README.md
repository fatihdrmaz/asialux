# 1. aşama — Temel + ana sayfa (Yön A2)

**Durum:**
- A2 sitenin gerçek ana sayfası (`/`, `/en`, `/ar`).
- Önizleme rotaları (`/preview/a|a1|a2|b|c`) kaldırıldı.
- Diğer sayfalar yeni Header/Footer ve tokenlarla çalışıyor. Tasarımları 2. ve 3. aşamada.
- Diller: tr, en, ar açık. de ve ru kapalı.

## Tüm sayfalar gözden geçirme

- **Liste:** [`review.md`](review.md). 24 rota × 3 dil = 72 sayfa; her biri için önizleme bağlantısı, durum ve sorunlar.
- **Galeri:** [`review.html`](review.html). Dosyayı tarayıcıda açın; sayfa adı, bağlantı, masaüstü + mobil görüntü ve durum etiketi var.
- **Ekran görüntüleri:** `pages/<rota>-<dil>-{desktop,mobile}.webp`.
- **Sonuç:** 1 rota yeni tasarım, 23 rota kısmi, 0 eski. Otomatik kontrollerde 0 bulgu (HTTP, konsol, kırık görsel, yatay taşma); gözle 8 sorun.

## Kararlar (sahip, 2026-12-05)

| Konu | Karar | Kodda |
|---|---|---|
| Rakam bandı | **Band 2 "Işık altında"**. Band 1 kodu silindi. | `components/home/StatsBand.tsx` |
| Ürün grupları | İki varyant, sahip seçecek: `?groups=1` Bento (varsayılan), `?groups=2` Liste + sahne. | `components/home/ProductGroups.tsx` |
| Masialux | Sitede görünmez. Sertifikalar kardeş firma unvanıyla kalabilir: Hakkımızda'daki sertifika bölümü yeniden açık (tasarımı 3. aşamada). | `app/[locale]/about/page.tsx` |
| Armatür noktaları | Katalogla karşılaştırıldı: 1 doğrudan ürün, 6 kategori. | `docs/design/hotspot-map.md` |

## Rakam bandı bağlam satırları

Yalnız sitede zaten yazan bilgiye dayananlar kaldı.

| Rakam | Satır | Karar | Kaynak |
|---|---|---|---|
| 50+ Ülkeye ihracat | ~~İstanbul'dan ihracat~~ | **Kaldırıldı** | Sitede "İstanbul'dan ihracat" diye bir bilgi yok. İhracat (`faq.a3`) ve İstanbul'da kuruluş (`aboutPage.storyIntro`) ayrı ayrı yazıyor; ikisini birleştiren iddia yok. |
| 1000+ Tamamlanan proje | Yaşam alanlarından üretim tesislerine | Kaldı, ifade sitedeki adlara çekildi (önceden "Konuttan üretim tesisine") | Uygulamalarımız sayfasının alan listesi: `applications.residential` "Yaşam Alanları" … `applications.industrial` "Üretim Tesisleri" |
| 20+ Yıllık tecrübe | 2005'ten bu yana | Kaldı | `aboutPage.storyIntro`: "…arkasında 2005'ten bu yana sektörde biriken deneyim vardır." |
| 500+ Ürün çeşidi | 12 ürün grubunda | Kaldı (sayı veriden hesaplanıyor) | `data/products.ts › PRODUCT_CATEGORY_IDS` (12 grup) |

## Ürün grupları — düzeltmeler ve iki varyant

**Düzeltmeler (iki varyantta ortak):**
- **Dış Mekan karosu:** Fotoğraf yerine diğerleri gibi açık zeminde ürün kesiti.
  - Kaynak: MO 132 (JIWA) ürün fotoğrafı.
  - Marka filigranı ve IP simgesi temizlendi.
  - Ürünün kendi sıcak ışığı korundu.
- **Gren / noise:** 12 kesitin zemini temiz tek tona (#F4F3F5) çekildi.
  - Yöntem: Zemin, karo çerçevesinden 2. derece yüzeyle modellendi; çıktı = düz ton + ağırlık × (piksel − zemin). Ürün ve yumuşak gölge korunur, gren ve vinyet gider.
  - Karo zemini aynı token (`--cutout`), `mix-blend-multiply` kaldırıldı; kesit dikişsiz oturuyor.
  - Dosyalar: `public/images/categories/web/*-{640,1200}.webp`, toplam 204 KB.
- **Lineer:** "Linear" yerine tr "Lineer", en "Linear", ar "إضاءة خطية".

### `?groups=1` — Bento (varsayılan)

![Bento](groups-1-desktop.webp) ![Bento hover](groups-1-desktop-hover.webp)

- **Boyut ürün sayısına göre:**
  - Sıva Altı 140 ve Sarkıt 139: 2×2.
  - Dış Mekan 73 ve Aplik 53: 2×1.
  - Diğer 8 grup: 1×1.
- **Hover / odak:**
  - Ürünün ışığı iki aşamada yanıyor: çekirdek, sonra ortam.
  - 450 ms sonra karo 1.6 sn içinde grubun uygulama fotoğrafına geçiyor; etiket beyaza dönüyor.
- **Fotoğraflar:** Yalnız ürün tipi fotoğrafta gerçekten görünen 8 grupta var (bkz. `hotspot-map.md`). Fotoğraf ilk hover / odakta yükleniyor, mobil yükü artmıyor.
- **Ekran görüntüleri:** `groups-1-mobile.webp`, `groups-1-ar-desktop.webp`, `groups-1-ar-mobile.webp`.

### `?groups=2` — Liste + sahne

![Liste + sahne](groups-2-desktop.webp) ![Liste + sahne hover](groups-2-desktop-hover.webp)

- **Sol:** 12 grubun büyük tipografili listesi (ad + ürün sayısı). Etkin satır mürekkep ve camgöbeği noktalı, diğerleri `ink-500`.
- **Sağ (yapışkan sahne):** Fare / odak hangi gruptaysa o kesit bulanıktan nete geçerek büyüyor. Ayrı bir spot düzeneği yok: tek ray / spot kesitin kendisi, ışık ürünün ışık çıkan noktasından (mercek, ampul, açıklık) yanıyor; önce çekirdek, sonra ortam ışığı. Altta ad, sayı (`aria-live`) ve "Grubu inceleyin".
- **Mobil ve tablet:** Yatay kaydırmalı karolar.
- **Ekran görüntüleri:** `groups-2-mobile.webp`, `groups-2-ar-desktop.webp`, `groups-2-ar-mobile.webp`.

**Teknik:** Varyant istemcide okunuyor (`useSearchParams` + `Suspense`). Ana sayfa statik kalıyor, sunucu çıktısı Bento.

### Critique — iki varyant

⚠️ **DEGRADED: single-context** (orkestrasyon kuralı gereği alt-ajan yok).

**Puanlama:** Bölüm düzeyi; Persuade. H5, H7, H9, H10 n/a.

| # | Heuristic | Bento | Liste + sahne |
|---|---|---|---|
| 1 | Visibility | 3 | **4** (etkin satır + sahne + canlı başlık) |
| 2 | Real world match | **4** (ürün → gerçek uygulaması) | 3 → **4** (çift ray giderildi; ışık ürünün kendisinden) |
| 3 | Control | 3 | 3 |
| 4 | Consistency | 3 (4 grupta fotoğraf yok, hover ödülü eşit değil) | 3 (masaüstü liste, mobil karusel: iki ayrı kalıp) |
| 6 | Recognition | **4** (12 ürün aynı anda görünüyor) | 3 (aynı anda tek ürün; diğerlerini görmek için gezinmek gerekiyor) |
| 8 | Aesthetic | **4** (sayıya göre boyut, temiz zemin) | **4** (güçlü tipografi anı, A2 spot dili) |
| | **Toplam** | **21/24 (%88)**, Excellent | 20 → **21/24 (%88)**, Excellent |

| ID | P | Varyant | Bulgu | Durum |
|---|---|---|---|---|
| G1 | P2 | Bento | Mobilde bölüm 2.2k px (~2.6 ekran). | Açık. Küçük gruplar 3 kolona alınabilir. |
| G2 | P3 | Bento | Dokunmatikte hover yok; uygulama fotoğrafı mobilde görünmüyor. | Açık (bilinçli; dokunuş kategoriye gider). |
| G3 | P3 | Bento | Sıva Üstü, Magnet, Bronz ve Acil'de uygulama fotoğrafı yok. | Sahipten fotoğraf bekleniyor. |
| G4 | P2 | Liste | Ürünler gezinmeden görünmüyor; katalog taraması yavaş. | Açık. |
| G5 | P2 | Liste | Sahnede ray ve spot iki kez çiziliyordu: üstte ayrı spot düzeneği, altta kesitin kendi rayı. | **Düzeltildi:** ayrı düzenek kaldırıldı, kesit üst kenara oturuyor, ışık ürünün ışık çıkan noktasından yanıyor. |
| G6 | P2 | Liste | Pasif satır ilk denemede `ink-400` (2.4:1). | **Düzeltildi:** `ink-500`, büyük metin için 3.4:1. |
| G7 | P2 | İkisi | Kesitler `multiply` ile karo zemininde koyu dikdörtgen bırakıyordu. | **Düzeltildi.** |
| G8 | P2 | Bento | `multiply` kaldırılınca opak kesit, arkasındaki sıcak ışık katmanlarını gizledi (hover'da ışık yanmıyordu). | **Düzeltildi:** ışık katmanları kesitin üstünde, `multiply` ile. |

**Öneri:** Bento.
- Katalog ziyaretçisi (mimar, proje firması) 12 grubu tek bakışta görüyor; boyut ürün sayısını anlatıyor; uygulama fotoğrafı "bu ürün nerede kullanılır" sorusunu cevaplıyor.
- Liste + sahne daha sahneli ve markaya özgü, ama taramayı yavaşlatıyor.

## Ana sayfa — critique (Impeccable)

⚠️ **DEGRADED: single-context** (orkestrasyon kuralı gereği alt-ajan yok). Assessment A, detector çıktısından önce yazıldı.

**Kapsam:** Mod Persuade, H7 ve H10 n/a. Hedef: `app/[locale]/page.tsx`. Kontrol: tr / en / ar; 1440 ve 390.

| # | Heuristic | İlk | Son | Not |
|---|---|---|---|---|
| 1 | Visibility | 3 | **4** | Aktif menü (beyaz hap + nokta), ışık anahtarı durumu, proje şeridi ilerleme çizgisi. TR iç sayfalarda aktif menü hydration uyuşmazlığı düzeltildi. |
| 2 | Real world match | 3 | 3 | Aynı sayfada "603 armatür" (veri) ve "500+ ürün çeşidi" (sahibin rakamı) birlikte. Sahibe soru. |
| 3 | Control | 2 | **4** | Hero videosu ve logo döngüsü duraklatılabiliyor (WCAG 2.2.2); arama penceresinde odak tuzağı ve Esc. |
| 4 | Consistency | 3 | 3 | — |
| 5 | Error prevention | 3 | 3 | — |
| 6 | Recognition | 3 | 3 | Hotspot etiketleri masaüstünde yalnız hover / odakta. |
| 8 | Aesthetic | 4 | 4 | — |
| 9 | Error recovery | 3 | 3 | — |
| | **Toplam** | **24/32 (%75)** | **27/32 (%84)** | Good |

**Bulgular:**

| ID | P | Bulgu | Durum |
|---|---|---|---|
| F1 | P1 | Kendiliğinden oynayan hero videosu durdurulamıyordu (WCAG 2.2.2). | **Düzeltildi.** |
| F2 | P1 | 390 px'te yatay kaydırma (189 px): `body`'deki `overflow-x: clip` görünüm alanına `hidden` olarak yayılıyordu. | **Düzeltildi:** kırpma `<main>`'e taşındı. 5 sayfa × 2 genişlikte taşma 0. |
| F3 | P1 | TR iç sayfalarda React #418: sunucu `/tr/...`, istemci `/...` görüyordu, aktif menü farklı çiziliyordu. | **Düzeltildi:** yol önekten arındırılıp karşılaştırılıyor. |
| F4 | P2 | "Sürükleyin." tek kelime son satırda kalıyordu. | **Düzeltildi:** `text-pretty`. |
| F5 | P2 | Logo döngüsü yalnız fareyle duruyordu. Klavye ve dokunmatikte duraklatma yoktu. | **Düzeltildi:** başlığın yanında durdur / oynat düğmesi (44 px, `aria-label` duruma göre); hover'da durma sürüyor. Ölçüm: 22 px/sn → 0 → 22 px/sn. |
| F6 | P2 | "603 armatür" ve "500+ ürün çeşidi" aynı sayfada. | Sahibe soru. |
| F7 | P2 | Arama penceresinde odak tuzağı yoktu. | **Düzeltildi:** Tab / Shift+Tab pencerede dönüyor; Esc kapatıyor ve odağı açan düğmeye geri veriyor. Klavyeyle denendi. |
| F8 | P3 | Yüzen WhatsApp düğmesi header'daki "Teklif alın" ile aynı işi yapıyor ve masaüstünde video köşesine biniyor. | Açık. |

## Audit (Impeccable)

| # | Boyut | İlk | Son | Ana bulgu |
|---|---|---|---|---|
| 1 | Accessibility | 2 | **4** | Atlama bağlantısı, `role=switch`, 44 px hedefler, video ve logo döngüsü duraklatma, arama penceresinde odak tuzağı + Esc. |
| 2 | Performance | 3 | 3 | LCP 0.25–0.52 sn. Bento fotoğrafları ilk hover'da yükleniyor. Açık: hero videosu 1.6 MB (`preload=metadata`). |
| 3 | Theming | 3 | **4** | Tüm renkler kanal CSS değişkeni ve Tailwind token. Eski mavi / turuncu, Inter / Playfair, Cormorant / Commissioner kodda yok. |
| 4 | Responsive | 3 | **4** | Taşma 0. RTL aynalı (spot, huzme, ok ikonları, karusel yönü, logo döngüsü yönü). |
| 5 | Implementation integrity | 3 | **4** | Detector render'da 0. Kaynakta 8 gerekçeli uyarı (aşağıda). |
| | **Toplam** | **14/20** | **18/20** | Excellent |

## `impeccable detect`

- **Render:** `/`, `/en`, `/ar`, `/?groups=2`, `/ar?groups=2`; 1440×900 ve 390×844. **0 bulgu.**
- **Kaynak (`app`, `components`):** 8 tavsiye (advisory) bulgu. Hepsi gerekçeli:
  - **`app/api/contact/route.ts`** (#eee, #666): İletişim formunun e-posta şablonu; site arayüzü değil.
  - **`components/ProductColorOptions.tsx`** (4 renk): Ürünün fiziksel gövde / ışık rengi numuneleri; arayüz rengi değil. Kodda notu var.
  - **`components/light/LightRig.tsx`** (#000): Maske gradyanındaki opaklık değeri; renk değil.
  - **`components/ui/reactbits/SpotlightCard.tsx`:** Satıcı bileşenin gölgesi (React Bits, değiştirilmedi).
- **Tip ölçeği:** İlk taramadaki 15/14/22/28 px uyarıları gerçek A2 adımlarıydı. DESIGN.md ve Tailwind'e eklendi: `ui`, `ui-sm`, `title-lg`, `fact`.

## Performans

**Koşullar:**
- Production build (`next start`).
- Chrome 1248, CPU 4×, ağ 10 Mbps / 40 ms, önbellek kapalı.
- 5 ölçümün medyanı.
- LCP kaydırmadan önce, CLS sayfa sonuna kadar kaydırıldıktan sonra okundu.

| Sayfa | LCP 1440 | LCP 390 | CLS 1440 | CLS 390 |
|---|---|---|---|---|
| `/` | 452 ms (video posteri) | 256 ms (spot kesiti) | 0 | 0.0001 |
| `/ar` | 520 ms | 256 ms | 0.010 | 0.0017 |
| `/?groups=2` | 516 ms | 252 ms | 0 | 0.0001 |

**Not:** Arapçadaki küçük CLS, IBM Plex Sans Arabic'in `preload: false` ile geç yüklenmesinden. Eşiğin (0.1) çok altında.

## SEO

- **URL'ler:** Aynı. tr öneksiz; en ve ar önekli.
- **Ürün sayfaları:** Ürün ve kategori URL'leri değişmedi; build tüm ürün yollarını yine statik üretiyor.
- **Metadata:** `generateMetadata` (başlık, açıklama, `alternates`) ve kök `metadataBase` aynı.
- **JSON-LD:** Organization + WebSite; Masialux geçmiyor.
- **Sitemap / robots:** Değişmedi. Önizleme rotaları zaten listede değildi; silindiler.

## Dosyalar

**Silinenler:**
- `app/[locale]/preview/{a,a1,a2,b,c}`
- `components/preview/*` (DirectionA/APlus/B/C, StatsBand, LightRig, shared, data, logos, fontA/B/C)
- İlk tur ana sayfa bileşenleri: `components/home/{HomeHero,StatsLedger,SpacesExplorer,CategoryIndex,ProjectFeature,ReferencesRow,ContactBand}`
- `components/motion/Photo.tsx`, `components/Newsletter.tsx`, `components/ProjectPortfolio.tsx`, `data/spaces.ts`
- `public/images/preview/*` (7 kullanılmayan kesit), `public/media/hero-dark.*`, `public/images/logo-negative.webp`
- Main'de vardı, PR #2 ile gelmedi: `components/LightRays*`, `components/Prism*`, `Hero`, `CTA`, `Features`, `References`, `Showcase`, `Stats` ve `ogl` bağımlılığı

**Eklenenler / yenilenenler:**
- **Tokenlar:** `tailwind.config.ts`, `app/globals.css`
- **Fontlar:** `app/[locale]/layout.tsx` (Onest + IBM Plex Sans Arabic)
- **Ortak:** `components/Header.tsx`, `components/Footer.tsx`, `components/ui/Button.tsx`, `components/light/LightRig.tsx`, `components/motion/{hooks.ts,LoopVideo.tsx,MotionRoot.tsx}`, `components/ui/reactbits/*` (+ `LICENSE.md`)
- **Ana sayfa:** `components/home/{Hero,ProductGroups,ProjectStrip,Hotspot,StatsBand,ContactCard}.tsx`, `components/HomeBlogSectionClient.tsx`
- **Veri:** `data/{site,categories,home}.ts`, `messages/{tr,en,ar}.json`
- **Görseller:** `public/images/categories/web/*-{640,1200}.webp` (yeni temiz kesitler), `public/images/spaces/{store,corridor}-*.webp`, `public/images/light/ray-spot-{white,alpha}-1200.webp`
- **Belgeler:** `DESIGN.md` (tokenlar ve bileşenler güncel), `docs/design/hotspot-map.md`, bu dosya

## Ekran görüntüleri

**Ana sayfa:** `home-{tr,en,ar}-{desktop,mobile}-{fold,full}.webp`

![TR masaüstü](home-tr-desktop-fold.webp)
![AR masaüstü](home-ar-desktop-fold.webp)
![TR mobil](home-tr-mobile-fold.webp) ![EN mobil](home-en-mobile-fold.webp) ![AR mobil](home-ar-mobile-fold.webp)

**Ürün grupları:** `groups-{1,2}-*.webp`
