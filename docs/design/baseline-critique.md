# Baseline Critique: Ana Sayfa ve Ürün Sayfası (yeniden tasarım öncesi)

⚠️ **DEGRADED: single-context** (orkestrasyon kuralı gereği alt-ajan kullanılmadı).

Impeccable `critique` akışı normalde iki ayrı alt-ajan çalıştırır: A tasarım incelemesi, B detector ve tarayıcı kanıtı. Bu tur ikisi de aynı bağlamda yapıldı. Detector çıktısı tasarım incelemesinden **önce** görüldüğü için bulgular detector'dan etkilenmiş olabilir.

## Kapsam ve yöntem

- **Tarih:** 2026-12-05. **Kod tabanı:** `origin/main` @ `e28c29f`.
- **Hedef:** `app/[locale]/page.tsx` (ana sayfa, tr) ve örnek ürün sayfası `/products/ray-spot/mr-1001`.
  - Ana sayfa bölümleri: Hero, ProductCategories, Features, Stats, References, Showcase, Applications, CTA, Blog.
  - Ek kontroller: `/products/ray-spot` liste sayfası ve `/ar` (RTL) ana sayfası.
- **Mod:** Ana sayfa *Persuade*. Ürün sayfası *Operate/Read*, yani teknik bilgiye ulaşma ve teklif isteme işi.
- **Kanıt:**
  - Kaynak kod okuması.
  - `npx impeccable detect`: kaynak taraması ile 3 URL × 2 viewport (1280×800, 390×844).
  - Playwright ile tam sayfa ekran görüntüleri. Sayfa önce sonuna kadar kaydırıldı, böylece `whileInView` animasyonları tetiklendi.
- **Atlananlar:**
  - `.impeccable/critique` altına snapshot yazılmadı. Bu dosya o snapshot'ın yerini tutuyor.
  - Yeniden tasarım yönü seçilmediği için **düzeltme yapılmadı**.

### Ekran görüntüleri (`docs/design/baseline/`)

| Sayfa | Masaüstü (1440) | Mobil (390) |
|---|---|---|
| Ana sayfa (tr) | `home-desktop-1440.webp` | `home-mobile-390.webp` |
| Ürün detay (MR 1001) | `product-mr-1001-desktop-1440.webp` | `product-mr-1001-mobile-390.webp` |
| Ana sayfa (ar, RTL hero) | `home-ar-rtl-hero-1440.webp` | – |
| Header: logo en üstte / scroll sonrası | `header-top-logo-inverted-1440.webp` / `header-scrolled-logo-1440.webp` | – |

## Detector özeti (`npx impeccable detect`)

Ham JSON dosyaları `docs/design/baseline/detect-*.json` altında. Taramalar `--no-design-system` ile, DESIGN.md yazılmadan önceki duruma göre yapıldı.

| Tarama | Bulgu |
|---|---|
| Kaynak (`app/`, `components/`; yalnız regex, eleman kuralları çalışmaz) | 2 |
| `/` masaüstü / mobil | 13 / 16 |
| `/products/ray-spot` masaüstü / mobil | 0 / 0 |
| `/products/ray-spot/mr-1001` masaüstü / mobil | 7 / 6 |
| **Toplam** | **44** |

Kural bazında (tüm taramalar):

| Kural | Sayı |
|---|---|
| `icon-tile-stack` | 12 |
| `unbalanced-heading` | 7 |
| `straggler` | 7 |
| `ai-color-palette` | 7 |
| `gradient-text` | 3 |
| `skipped-heading` | 2 |
| `low-contrast` | 2 |
| `dark-glow` | 2 |
| `kicker-above-heading` | 2 |

Toplam 9 kural tetiklendi.

## Design Health Score (ana sayfa)

| # | Heuristic | Puan | Ana sorun |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Header'da aktif sayfa göstergesi yok. |
| 2 | Match Between System and Real World | 3 | Kategori adları sektör dilinde. Pazarlama metinleri ise jenerik ("Premium", "Profesyonel aydınlatma çözümleri"). |
| 3 | User Control and Freedom | 3 | Sorun yok. Dil değişimi tam sayfa yeniden yükleme yapıyor. |
| 4 | Consistency and Standards | 2 | Logo iki renkte görünüyor, düğme için 4 ayrı tarif var, tıklanamayan kartlarda `cursor-pointer` var (F1, F3, F14). |
| 5 | Error Prevention | 3 | Ana sayfada risk az. |
| 6 | Recognition Rather Than Recall | 3 | Kategoriler görsel ve adet bilgisiyle tanınıyor. |
| 7 | Flexibility and Efficiency | n/a | Persuade yüzeyi. |
| 8 | Aesthetic and Minimalist Design | 2 | Dokuz bölüm aynı kalıpta. Dekoratif "AI şablon" işaretleri var (F2, F5, F7, F9). |
| 9 | Error Recovery | 3 | Görsel `onError` ile ilgisiz Unsplash fotoğrafına düşüyor (F8). |
| 10 | Help and Documentation | n/a | Persuade yüzeyi. |
| | **Toplam** | **22/32 (%69)** | **Acceptable**, Good sınırının hemen altında. |

**Next point (bir sonraki puan için düzeltilecekler):**
- H4: F1, F3 → 3.
- H8: F2, F5 → 3.
- H9: F8 → 4.
- H1: header'a aktif durum eklenirse → 4.

## Design Specificity Verdict

**Jenerik.**

- Logo ve ürün fotoğrafları çıkarıldığında site herhangi bir LED markasının, hatta herhangi bir "premium hizmet" sitesinin şablonu olabilir.
- Detector'ın yakaladığı AI-şablon işaretleri:
  - gradyan başlık
  - ✨ ikonlu pill rozet
  - pill eyebrow
  - ikon karoları
  - 01–04 numaralı özellik kartları
  - koyu zeminde mavi glow lekeleri
  - gökkuşağı gradyan overlay'ler
- Bu yüzden "mimari ve şık" hedefinin tam tersi bir izlenim oluşuyor.
- **En güçlü taraf ürün verisi:** 603 ürün, teknik tablolar, indirilebilir dokümanlar ve bağlama göre hazır WhatsApp mesajı. Sitenin özgün değeri bunlarda, ama ana sayfa bunları öne çıkarmıyor.

## What's Working

1. **Ürün detay sayfası** işini yapıyor:
   - model/stok kodu
   - özellik çipleri
   - gövde ve ışık rengi seçenekleri
   - özellik ve teknik tabloları
   - Datasheet ve 2D/3D indirmeleri
   - montaj uyarıları
   - benzer ürünler

   Detector liste sayfasında 0 bulgu verdi.
2. **Kategori ızgarası** ürünleri gerçek fotoğraf ve adetle gösteriyor. 12 kategorinin tamamına ilk scroll'da erişiliyor.
3. **İletişim yolu** kesintisiz: kalıcı WhatsApp düğmesi, sayfa bağlamına göre hazırlanan mesaj, telefon ve e-posta footer'da.

## Priority Issues

Önem sırasına göre. **Bu ana sayfada P0 (engelleyici) bulgu yok.**

### P1: Major

**F1. Marka rengi çatışması: logo, sayfanın tepesinde "ters" renkte görünüyor.** *(H4)*
- **Dosyalar:** `components/Header.tsx:143`, `tailwind.config.ts:12-23`, `README.md` ("Renkler").
- Logo dosyası (`public/images/logo-w.webp`) camgöbeği-mavi (#019EE2) ve siyah.
- Header şeffafken logoya CSS `invert` uygulanıyor. Bu yüzden ziyaretçi her sayfanın ilk ekranında logoyu **turuncu + beyaz** görüyor. Scroll edince logo maviye dönüyor.
- Arayüzün vurgu rengi ise bunlardan farklı: Tailwind `blue-700` (#1d4ed8).
- README "altın/turuncu" diyor.
- Sonuç olarak marka üç farklı renkte görünüyor.
- **Düzeltme:**
  - Marka rengini sahiple netleştirin (açık soru).
  - Koyu zemin için resmi bir negatif logo kullanın. Filtreyle renk ters çevirmeyin.
  - Vurgu rengini logodan türetin.

**F2. Hero ne sattığını söylemiyor ve kendini tekrar ediyor.** *(H8, H2)*
- **Dosyalar:** `components/Hero.tsx:58-73`, `app/globals.css:27`, `components/Showcase.tsx:11`.
- Rozet ve H1 aynı metni basıyor: ikisi de `t("title")`, yani "Premium Aydınlatma Çözümleri".
- H1 gradyan metin (`.text-gradient`). "Çözümleri" kelimesi kalabalık fotoğrafın üstünde maviye doğru eriyor (detector: `gradient-text`).
- Hero fotoğrafı (`premium/image2.png`) iki bölüm sonra Showcase'te tekrar kullanılıyor.
- Mobilde başlık ve iki CTA ilk ekranın tamamını kaplıyor. Fotoğraftan anlamlı bir parça görünmüyor.
- **Düzeltme:**
  - Tek ve somut bir değer önerisi yazın. Örneğin 12 kategori ve 600+ ürünle neyin mümkün olduğunu söyleyin.
  - Gradyanı kaldırın.
  - Hero görselini başka hiçbir bölümde tekrar kullanmayın.

**F3. "Uygulama Alanları" kartları tıklanır gibi görünüyor ama tıklanamıyor.** *(H4)*
- **Dosyalar:** `components/Applications.tsx:12-42`, `:84`, `:101`, `:108`.
- Altı kartta da `cursor-pointer`, hover'da zoom ve gölge var, ama hiçbiri link değil.
- Altısı da aynı alt metni gösteriyor: "Profesyonel aydınlatma çözümleri". Bu metin bölüm alt başlığıyla da birebir aynı.
- Overlay'ler gökkuşağı gibi: mavi/camgöbeği, indigo/mor, yeşil, gül/pembe. Marka paletiyle ilgisiz.
- Her kartta 80px ikon karosu var.
- Detector: `ai-color-palette` ×3, `icon-tile-stack` ×6.
- **Düzeltme:**
  - Kartları ilgili kategoriye ya da `/applications` sayfasına bağlayın, veya tıklanma işaretlerini kaldırın.
  - Her alan için gerçek bir alt metin yazın.
  - Overlay'leri tek, nötr bir karartmaya indirin.

**F4. Arapça (RTL) düzen bozuk ve `<html>` öğesinde dil bilgisi yok.** *(H4; erişilebilirlik)*
- **Dosyalar:** `components/Header.tsx:149`, `:189`, `:199`, `:206`; `components/Hero.tsx:56`, `:109`; `components/CTA.tsx:45`; `app/layout.tsx:63`; `app/[locale]/layout.tsx:34`.
- `space-x-*` RTL'de ters dönmüyor. Bu yüzden:
  - menüde ilk iki öğe bitişik yazılıyor ("الرئيسيةمن نحن")
  - Globe ikonu ile "العربية" yazısı yapışık
  - hero rozetindeki ikon metne yapışık
- `ml-2` ve `translate-x-1` kullanan ok ikonları RTL'de hâlâ sağı gösteriyor.
- Dil menüsü `right-0` ve `text-left` ile sabitlenmiş.
- `dir` ve `lang` yalnızca iç `<div>` üzerinde. `<html>` öğesinde ikisi de yok. Bu ekran okuyucuları, tarayıcı çevirisini ve otomatik heceleme/tireleme davranışını etkiliyor.
- Kanıt: `docs/design/baseline/home-ar-rtl-hero-1440.webp`.
- **Düzeltme:**
  - `<html lang dir>` değerlerini locale'den verin.
  - Mantıksal özellikler kullanın (`gap-*`, `ms-*`/`me-*`, `start-*`/`end-*`).
  - Ok ikonlarına `rtl:-scale-x-100` ekleyin.

**F5. Dokuz bölüm aynı kalıpta: hiyerarşi yok.** *(H8)*
- **Dosyalar:** `components/ProductCategories.tsx`, `Features.tsx`, `References.tsx`, `Showcase.tsx`, `Applications.tsx`, `CTA.tsx`. Hepsinde `py-section md:py-section-lg` ve `text-center mb-12/16`.
- Sekiz bölüm aynı iskeleti kullanıyor: ortalanmış Playfair H2, gri alt başlık, kart ızgarası, kart kart fade-up.
- Ürün kataloğu (asıl iş), "Neden Asialux?" maddeleri ve referans logoları aynı görsel ağırlıkta.
- Sayfa bir hikâye anlatmıyor, bir şablonu tekrar ediyor. "Mimari" bir tasarımın istediği ritim (ölçek farkı, asimetri, boşluk) burada yok.
- **Düzeltme:** Yeniden tasarımda bölümlerin önceliğini ve sırasını yeniden kurun. Bunu `/impeccable shape` ile planlayın.

### P2: Minor (ama yeniden tasarımda ele alınmalı)

**F6. İstatistikler kaynaksız ve katalogla çelişiyor.**
- **Dosya:** `components/Stats.tsx:6-11`.
- Sabit kodlanmış değerler: 50+ ülke, 1000+ proje, 20+ yıl, 500+ ürün.
- Katalogda 603 ürün var (`data/products.ts`).
- "20+ yıl" ancak Masialux'un 2005'i sayılırsa doğru. Asialux 2022'de kuruldu (`messages/tr.json` → `aboutPage`).
- Rakamlar `primary-400` mavisinde, her yerde kullanılan jenerik bir istatistik bandı.
- **Düzeltme:** Kaynağı sahipten alın (açık soru). Ürün sayısını veriden hesaplayın.

**F7. "Neden Asialux?" jenerik ve dekoratif.**
- **Dosya:** `components/Features.tsx:37-38`, `:63`, `:67`.
- Dört madde ("Üstün Kalite / Modern Tasarım / İhracat Odaklı / Enerji Tasarrufu") kanıtsız ve her markaya uyuyor.
- Başlığın üstünde pill eyebrow var: "Değerlerimiz" (detector: `kicker-above-heading`).
- 01–04 numaraları beyaz üstünde `#f3f4f6` renkte, kontrast 1.1:1 (detector: `low-contrast`).
- 48px ikon karoları kullanılıyor.
- **Düzeltme:** Maddeleri kanıtlanabilir iddialara çevirin: sertifika, garanti süresi, kendi üretim, proje desteği gibi. Dekoru kaldırın.

**F8. Kategori kartları: beyaz ürün fotoğrafının üstünde gri leke ve ilgisiz yedek görseller.**
- **Dosya:** `components/ProductCategories.tsx:26-39`, `:97`, `:106`.
- Ürün dekupe fotoğrafları beyaz zeminli. Üstlerine `from-dark-950/50` alt gradyanı uygulanınca kartın altında kirli gri bir bant oluşuyor.
- Görsel yüklenemezse alakasız Unsplash fotoğrafları gösteriliyor. Mekân fotoğrafları, üstelik bazıları tekrar ediyor.
- Kaynak PNG'ler 1.1–1.2 MB (`public/images/categories/*.png`). next/image optimize ediyor, ama kaynaklar gereksiz büyük.
- Hover'da üç efekt üst üste: `-translate-y-2`, `scale-110` ve gölge.
- **Düzeltme:**
  - Overlay'i kaldırın.
  - Fotoğrafları tutarlı bir zeminde sunun.
  - Yedek görsel olarak nötr bir yer tutucu kullanın.

**F9. CTA bandı: glow lekeleri, büyüyen düğme ve kanalsız metin.**
- **Dosyalar:** `components/CTA.tsx:16-17`, `:42`; `tailwind.config.ts:71-90`.
- Arka planda iki adet 384px bulanık mavi leke var.
- `.btn-primary` renkli glow kullanıyor (detector: `dark-glow`) ve hover'da `scale(1.05)` yapıyor.
- Metin jenerik: "İletişime Geçin / Projeleriniz için profesyonel destek alın".
- Gerçek dönüşüm kanalları (WhatsApp, telefon, showroom adresi) bu bantta yok.
- **Düzeltme:** Somut kanalları ve beklentiyi yazın ("Teklif X saat içinde" gibi, ama yalnızca doğruysa). Dekoru kaldırın.

**F10. Showcase: tıklanır görünen ama bağlamsız proje görselleri.**
- **Dosya:** `components/Showcase.tsx:9-13`, `:54`.
- Üç görselde `cursor-pointer` ve 700ms zoom var, ama tıklanamıyorlar.
- Proje adı, konum ya da kullanılan ürün bilgisi yok.
- Alt metinler "Özel tasarım portföy 1/2/3".
- `image2` hero ile aynı görsel.
- **Düzeltme:** Gerçek projelerle eşleştirin (açık soru: görseller gerçek proje mi, render mı?).

**F11. Referanslar bağlamsız ve logolar okunmuyor.**
- **Dosya:** `components/References.tsx:7-15`, `:56`.
- 7 logo eşit kutularda duruyor. Bluemint ve Kronotrop gibi bazı logolar 1440px genişlikte bile zor okunuyor.
- Hangi projede hangi ürünün kullanıldığı bilgisi yok.
- Logolar JPG ile PNG karışık. Beyaz zeminli JPG'ler kutu içinde ayrıca kutu gibi görünüyor.
- **Düzeltme:** Logoları tek renk ve eşit optik boyutta verin. Mümkünse her birini bir proje sayfasına bağlayın.

**F12. Arapça için bir font yok ve tarih formatı yanlış.**
- **Dosyalar:** `app/layout.tsx:9-19`, `components/HomeBlogSection.tsx:14-15`.
- Inter ve Playfair'de Arapça glif yok. `ar` dilinde başlık ve gövde metni sistem fontuna düşüyor, tasarımın Arapça bir eşi yok.
- Blog tarih formatında `de` ve `ru` dilleri `tr-TR` biçimine düşüyor.
- **Düzeltme:** Arapça display ve gövde fontu seçin. `dateLocale` değerini locale'den türetin.

**F13. Hareket çok fazla ve "reduce motion" tercihine saygı yok.**
- **Dosyalar:** `tailwind.config.ts:56-64` (`hero-zoom` 20 sn sonsuz döngü), `components/Hero.tsx:22`, `:121-135`, tüm bölümlerdeki `motion.div whileInView`.
- Her bölüm ve her kart scroll'da beliriyor. `MotionConfig reducedMotion="user"` tanımlı değil.
- İçerik, JS çalışıp scroll gerçekleşene kadar görünmez (`opacity: 0`). Impeccable'ın kendi tam sayfa görüntüsünde bölümler boş çıktı.
- Bu durum yazdırmayı, bazı tarayıcıların okuma modunu ve yavaş cihazları da etkiliyor.
- **Düzeltme:** Hareketi bir-iki anlamlı ana indirin. `prefers-reduced-motion` tercihine uyun. İçerik varsayılan olarak görünür olsun.

### P3: Polish

**F14. Birincil düğme için dört ayrı tarif var.**
- **Dosyalar:** `tailwind.config.ts:71`, `components/Hero.tsx:104`, `components/Showcase.tsx:76`, `components/HomeBlogSectionClient.tsx:101`, `app/[locale]/products/[categorySlug]/[slug]/page.tsx:222`.
- **Düzeltme:** Tek bir düğme bileşeni kullanın.

**F15. Hero'da tarihi geçmiş süsler var.**
- **Dosya:** `components/Hero.tsx:56-58`, `:84-92`, `:121-135`.
- Fare şeklinde kaydırma göstergesi, ✨ ikonlu cam pill ve ince mavi "vurgu çizgisi".

**F16. Header'da aktif sayfa göstergesi yok.**
- **Dosya:** `components/Header.tsx:118-119`.
- Dil değişimi `window.location.href` ile tam sayfa yeniden yükleme yapıyor (`components/Header.tsx:115`).

**F17. Blog bölümü diğerlerinden farklı hizalanmış.**
- **Dosya:** `components/HomeBlogSectionClient.tsx:44-50`.
- Başlık sola hizalı, diğer bölümler ortalı. Bilinçli bir karar gibi durmuyor, kalıp tutarsız.

**F18. Satır sonunda yalnız kalan kelimeler.**
- Detector, mobilde Features ve CTA metinlerinde satır sonunda tek başına kalan kelimeler buldu (`straggler`).
- **Düzeltme:** Başlıklarda ve kısa metinlerde `text-wrap: balance/pretty` kullanın.

## Ürün sayfası (`app/[locale]/products/[categorySlug]/[slug]/page.tsx`)

Kısa not; ana sayfa kapsamı dışında ama referans için:

- **P2: Başlık seviyesi atlanıyor.**
  - H1'den sonra doğrudan H3 geliyor ("Gövde Renk Seçenekleri", `components/ProductColorOptions.tsx`). Detector: `skipped-heading`.
  - Her bölüm kartında H2 küçük bir üst etiket olarak kullanılıyor ("HAKKINDA"), asıl başlık ise H3 ("Açıklama"). Bu satırlar 237-238, 250-251, 271-272, 293-294 ve 313-314'te tekrar ediyor.
  - **Düzeltme:** Etiketi görsel bir öğe yapın, asıl başlığı H2 olarak işaretleyin.
- **P2: "Teklif / Bilgi Al" CTA'sı küçük.**
  - Sağ sütunda teknik çiplerin altında kalıyor (satır 222). Mobilde ilk ekranın dışında.
  - Sayfanın en güçlü dönüşüm noktası olmasına rağmen görsel ağırlığı düşük.
- **P3: Ürün ismi ile açıklama metni tutarsız.**
  - Ürün adı "LUCA SERİSİ | MR 1001 RAY SPOT" (H1). Açıklama "Masialux Luca Serisi Ledli Ray Spot Armatür MR 1001" diyor (`data/productDetailsScraped.json`).
  - Açıklama ürünün adını tekrar etmekten öteye geçmiyor.
  - Kardeş marka adının (Masialux) burada görünmesi bilinçli mi? Açık soru.
- **P3: Benzer ürün kartlarında başlıklar dengesiz kırılıyor** (detector: `unbalanced-heading` ×3).

## Persona red flags

- **İç mimar (masaüstü, proje için armatür arıyor):**
  - Ana sayfada teknik bir kapı yok: ürün koduyla arama sadece header'daki ikonda.
  - Proje ve uygulama görselleri hiçbir ürüne bağlanmıyor. "Bu otelde hangi armatür kullanıldı?" sorusunun cevabı yok.
- **Bayi veya ihracat alıcısı (en/de/ru):**
  - "50+ ülke" iddiası var ama bayi, ihracat ya da katalog PDF yolu yok.
  - Arapça alıcı bozuk bir RTL düzeni görüyor (F4).
- **Son kullanıcı (mobil):**
  - İlk ekranın tamamı başlık ve iki düğme.
  - Ürünleri görmek için kaydırmak gerekiyor.
  - Uygulama kartlarına dokununca hiçbir şey olmuyor (F3).

## Questions to consider

- Ana sayfanın tek işi ne olmalı: kataloğa sokmak mı, teklif almak mı, güven kurmak mı?
- Asialux'u bir rakipten ayıran şey sitede gösterilebilir mi? (Bronz koleksiyon? Özel tasarım? Proje desteği?)
- Masialux bağı bir güç mü (2005'ten beri), yoksa gizlenmesi gereken bir şey mi?

## All findings

| ID | P | Heuristic | Konum |
|---|---|---|---|
| F1 | P1 | H4 | `components/Header.tsx:143`, `tailwind.config.ts:12` |
| F2 | P1 | H8/H2 | `components/Hero.tsx:58-73`, `app/globals.css:27` |
| F3 | P1 | H4 | `components/Applications.tsx:12-108` |
| F4 | P1 | H4/a11y | `components/Header.tsx:149,189`, `components/Hero.tsx:109`, `app/layout.tsx:63` |
| F5 | P1 | H8 | ana sayfa bölümleri |
| F6 | P2 | H2 | `components/Stats.tsx:6-11` |
| F7 | P2 | H8 | `components/Features.tsx:37-67` |
| F8 | P2 | H9 | `components/ProductCategories.tsx:26-106` |
| F9 | P2 | H8 | `components/CTA.tsx:16-42`, `tailwind.config.ts:71` |
| F10 | P2 | H4 | `components/Showcase.tsx:9-54` |
| F11 | P2 | H8 | `components/References.tsx:7-56` |
| F12 | P2 | a11y/i18n | `app/layout.tsx:9-19`, `components/HomeBlogSection.tsx:14` |
| F13 | P2 | a11y | `tailwind.config.ts:56-64`, `components/Hero.tsx:22` |
| F14 | P3 | H4 | düğme tarifleri |
| F15 | P3 | H8 | `components/Hero.tsx:56-135` |
| F16 | P3 | H1 | `components/Header.tsx:115-119` |
| F17 | P3 | H4 | `components/HomeBlogSectionClient.tsx:44` |
| F18 | P3 | H8 | Features / CTA metinleri |

**Sayılar:** P0 0, P1 5, P2 8, P3 5 (ana sayfa). Ürün sayfası için ayrıca 4 not var.

**Questions skipped:** Bu bir orkestrasyon görevi. Yeniden tasarım yönü koordinatör/sahip tarafından ayrıca seçilecek.
