---
name: Asialux
description: Premium aydınlatma kataloğu — Yön A "Stüdyo" (beyaz, kalın grotesk, ürün kesitleri, ışık açılışı)
colors:
  white: "#ffffff"
  surface: "#f4f5f7"
  ink: "#0f1115"
  ink-soft: "#3b404a"
  muted: "#5b616e"
  line: "#e6e8ec"
  line-strong: "#cfd3da"
  cutout: "#f4f3f5"
  accent: "#019ee2"
  light-warm: "#ffc168"
  light-off-text: "#868c96"
typography:
  display:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.4vw, 5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  headline-sm:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title-lg:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  fact:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  ui:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.45
  ui-sm:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  article:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  arabic:
    fontFamily: "Plex Arabic, Onest, system-ui, sans-serif"
    fontSize: "inherit"
    fontWeight: 400
rounded:
  tile: "22px"
  card: "28px"
  frame: "32px"
  pill: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2.5rem"
  section: "5rem"
  section-lg: "7rem"
  page-max: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 0.5rem 0.5rem 1.5rem"
  button-primary-hover:
    backgroundColor: "#2a2f38"
  button-icon-dot:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    size: "36px"
    rounded: "{rounded.pill}"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.25rem"
  nav-capsule:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "4px"
  product-tile:
    backgroundColor: "{colors.cutout}"
    rounded: "{rounded.tile}"
  media-frame:
    backgroundColor: "#e9ebee"
    rounded: "{rounded.frame}"
  project-card:
    rounded: "{rounded.card}"
---

# Design System: Asialux — Yön A "Stüdyo"

> 2026-12-05'te sahip **Yön A "Stüdyo"**yu, varyant olarak **A2**'yi seçti. Bu belge o yönü tanımlıyor. 1. aşamada (temel + ana sayfa) A2 sitenin gerçek ana sayfası oldu; önizleme rotaları kaldırıldı. Önceki "Mekân hikâyesi" sistemi reddedildi; kaydı git geçmişinde ve `docs/design/redesign-preview.md` dosyasında.
>
> **Kodda:** renkler `app/globals.css` içinde "R G B" kanallı CSS değişkenleri (`--ink-950`, `--accent` …), Tailwind adları `tailwind.config.ts` içinde (`ink-50…950`, `paper`, `surface`, `line`, `accent`, `light`, tip ölçeği `display … label`, `rounded-tile/card/frame`, `shadow-float/chip/menu/dialog`). Ortak bileşenler: `components/Header.tsx`, `components/Footer.tsx`, `components/ui/Button.tsx`, `components/light/LightRig.tsx`, `components/motion/*`, `components/ui/reactbits/*`.

## Overview

**Creative North Star: "Işık stüdyosu"**

Beyaz, net, ürün kataloğu gibi okunan bir sayfa. Kalın ve sıkı bir grotesk konuşuyor. Ürünler açık zeminde kesit olarak duruyor. Mekân, yuvarlak köşeli çerçevelerde akan proje videosuyla geliyor.

Markanın imza anı **ışığın açılması**: hero'da bir ray spot yanıyor, huzmesi mekâna ve başlığa düşüyor. Ziyaretçi anahtarla açıp kapatabiliyor. Ürün karolarının üstüne gelindiğinde de ürünün arkasında ışık yanıyor.

Koyu renk yalnız teklif kartında ve video içinde var. Gövde her zaman beyaz.

**Key Characteristics:**
- Beyaz zemin, `surface` gri bantlar, mürekkep metin.
- Tek vurgu **#019EE2**: düğmedeki ok noktası, anahtar düğmesi, hover'daki ok halkası.
- Onest 700, sıkı harf aralığı. Satır yüksekliği 0.98–1.02.
- Hap düğmeler, 22/28/32 px köşeli karolar ve çerçeveler.
- Sıcak ışık (`light-warm`) yalnız ışık efektlerinde kullanılır; arayüz rengi değildir.

## Colors

### Primary
- **Logo Cyan** (#019EE2): Birincil düğmenin ok noktası, ışık anahtarı ve hover'daki ok halkası. Metin rengi olarak kullanılmaz.

### Neutral
- **White** (#FFFFFF): sayfa zemini.
- **Surface** (#F4F5F7): proje bandı, footer ve menü kapsülü.
- **Ink** (#0F1115): başlıklar, birincil düğme, koyu teklif kartı.
- **Muted** (#5B616E): gövde ve etiket metni (AA).
- **Line** (#E6E8EC) / **Line strong** (#CFD3DA): ayırıcılar, çerçeveli düğmeler, alt çizgiler.
- **Cutout** (#F4F3F5): ürün kesiti karolarının zemini. Kesit görsellerinin zemini aynı tek tona çekildi (gren ve vinyet temizlendi), ürün dikişsiz oturur.

### Light
- **Warm light** (#FFC168 civarı): Işık huzmesi, mercek parlaması ve karolardaki ışık. Yalnız ışık efektlerinde kullanılır.
- **Light-off text** (#868C96): A2'de ışık kapalıyken başlık rengi (büyük metin için 3.38:1).

### Named Rules
**The One Dot Rule.** Camgöbeği bir "nokta"dır: düğme içindeki ok halkası, anahtar düğmesi. Geniş alan dolgusu olmaz.

**The Real Light Rule.** Sıcak ışık yalnız gerçek bir armatürden gelir: spot huzmesi veya ürün karosunun arkası. Dekoratif hale kullanılmaz.

## Typography

**Font:** Onest (`next/font`; latin, latin-ext). Arapça sayfalarda IBM Plex Sans Arabic (400–700, OFL, `public/fonts`, yalnız ar sayfalarında 400/700 preload, `font-display: optional`); Latin rakamlar ve ürün kodları Onest'e düşer.

### Hierarchy
- **Display** (700, `clamp(2.75rem,5.4vw,5rem)`, 0.98, -0.035em): Hero başlığı. Satırlar elle bölünür: "Işığı mimariyle / birlikte / tasarlayın."
- **Headline** (700, `clamp(2rem,3.6vw,3.25rem)`, -0.03em): bölüm başlıkları, `text-balance`.
- **Figure** (700, `clamp(2.75rem,5vw,4.5rem)`, -0.04em, tabular): istatistikler.
- **Title** (600, 17px): karo ve kart başlıkları.
- **Body** (400, 17px / 1.65, `#5B616E`): en fazla 44–48ch.
- **Headline sm** (700, `clamp(1.5rem,2.4vw,2.25rem)`): ikincil bölüm başlıkları (referanslar, arama diyaloğu).
- **Title lg** (600, 22px): proje kartı ve yazı başlıkları.
- **Fact** (600, 28px, tabular): hero'daki küçük rakamlar.
- **UI** (15px) / **UI sm** (14px): düğme, menü, form ve footer metni.
- **Label** (400, 13px): sayaç ve ünite etiketleri.

## Layout
- **Konteyner:** 1440 px. Yan boşluk 20 px (mobil) / 40 px (`.container-page`).
- **Arapça (RTL):** düzen mantıksal özelliklerle aynalanır; ışık düzeneği `flip` ile sağa geçer, huzme sola düşer. Fotoğraf üstündeki noktalar fiziksel konumda kalır (fotoğraf aynalanmaz).
- **Hero ızgarası:** 12 kolon, 5 + 7. Solda metin alta hizalı; sağda 4:3.2 video çerçevesi ve sol alt köşesinden taşan ürün kartı.
- **Ürün grupları:** 2 / 3 / 4 kolon.
- **Projeler:** Kenara kadar akan sürüklenebilir şerit (82 / 56 / 40 %) ve altında ilerleme çizgisi.
- **Bölüm boşluğu:** 80 / 112 px.

## Elevation & Depth
Düz bir sistem. Gölge yalnız şu üç yerde:
- **Süzülen ürün kartı:** `0 24px 60px -24px rgba(15,17,21,.35)`.
- **Karo hover okları:** `0 6px 16px -8px`.
- **SpotlightCard:** açık tema gölgesi.

Derinlik çerçeve-kart üst üste binmesiyle ve ışıkla kuruluyor.

## Shapes
- Hap (9999 px): düğmeler, menü kapsülü, anahtar.
- Karolar 22 px, proje kartları 28 px, video çerçevesi ve teklif kartı 32 px.

## Components
### Buttons
- **Birincil:** Mürekkep hap, sağda 36 px camgöbeği ok noktası. Hover'da nokta 0.5 px kayıp -8° döner. Etrafında React Bits **Magnet** (hafif manyetik çekim) var.
- **Çerçeveli:** `line` çerçeve, hover'da mürekkep çerçeve.

### Işık anahtarı (Signature)
- `role="switch"`, 56×32 px. Açıkken mürekkep ray ve camgöbeği düğme (hafif hale).
- Etiket genişliği iki durumda da sabit (CLS yok).

### Işık düzeneği (Signature)
- LUCA MR 1001 kesiti (`ray-spot-white-1200.webp`, zemini beyaza çekilmiş), `mix-blend-multiply` ile oturtuluyor.
- Mercekten 44° açılı, bulanık sıcak huzme ve mercek parlaması.
- Açılış: sayfa yüklendikten 0.9 sn sonra 1.2 sn içinde yanıyor. Kaydırınca huzme uzuyor.
- **A1:** Spot video çerçevesinin üst kenarındaki rayda; huzme sola, çerçeveye ve başlığa düşüyor. Kapalıyken video `brightness(.55)`.
- **A2:** Spot başlığın üstündeki rayda; huzme başlığın üstünden geçiyor. Kapalıyken başlık `#868C96`.

### Ürün karosu
- Kesit zemini üzerinde iki aşamalı ışık:
  1. Önce çekirdek parlama (0.5 sn, ölçek 0.75 → 1).
  2. Sonra ortam ışığı (1.3 sn, 100 ms gecikmeli).
- Aynı anda görsel 1.045 ölçekleniyor ve sağ altta beyaz ok halkası beliriyor.

### Süzülen ürün kartı
- React Bits **SpotlightCard** (açık tema, sıcak spot) ve **Magnet** (eğim 5°).
- Kaydırınca yukarı süzülüyor.

### Navigation
- Beyaz, 76 px sabit header. Ortada gri kapsül menü; hover'da beyaz hap, aktif sayfa beyaz hap + camgöbeği nokta.
- Sağda "Ürün kodu ara" hapı (⌘K / Ctrl+K diyaloğu), dil seçici (TR / EN / AR) ve mürekkep "Teklif alın" (WhatsApp, sayfaya göre mesaj; Magnet).
- **Mega menü** (Ürünler, Uygulamalarımız, Kurumsal; İletişim düz bağlantı): header altında tam genişlik beyaz panel (32 px köşe, `shadow-menu`). Solda liste (ürün sayılarıyla; 8'den fazlaysa yukarıdan aşağı iki sütun), sağda üzerine gelinen / odaklanan öğenin kesiti ya da fotoğrafı. Açılış: opaklık + 6 px, 220 ms. Hover (90 ms gecikme), tıklama, klavye (↓ açar, ↑ ↓ Home End gezinir, Esc kapatır ve odağı geri verir). Dokunmatikte ilk dokunuş açar. Veri `components/site/menu.ts`.
- Mobilde gruplar akordeon.
- Mobilde tam ekran menü: büyük başlıklar, teklif düğmesi, dil hapları. "İçeriğe geç" bağlantısı klavyede ilk odak.

### İç sayfa başlığı (PageHeader)
- Ekmek kırıntısı, solda büyük başlık (Display) + giriş metni, sağda isteğe bağlı görsel. Tüm iç sayfalar bununla açılır (`components/site/PageHeader.tsx`).

### Ürün kartı ve katalog
- **Ürün kartı:** 4:5 karo, hover / odakta sıcak ışık (fotoğraf opak olduğu için `multiply` ile üstte), görsel 1.045, ok halkası. Metin veriden: kod, seri, `W · K · IP` (`components/products/ProductCard.tsx`, veri `lib/catalog.ts`; istemciye yalnız hafif kart listesi gider).
- **Kategori tarayıcı:** kod / seri araması, yalnız veride en az iki değeri olan filtreler (güç kovaları, renk sıcaklığı, IP, gövde rengi), sıralama, canlı sayı (`aria-live`), boş durum. Mobilde filtreler "Filtrele" düğmesinin arkasında.
- **Teknik pafta:** kod büyük başlık + adın geri kalanı; anahtar değer şeridi (W, lm, K, CRI, IP, ölçü); renk numuneleri (`lib/swatches.ts`, arayüz rengi değil); dokümanlar hap bağlantı; şartname tabloları; uyarılar akordeonu; koyu teklif kartı; benzer ürünler.

### Görüntüleyici (diyalog)
- Proje fotoğrafları ve sertifikalar: tam ekran koyu zemin, Esc / kapat, önceki / sonraki (ok tuşları RTL'de yer değiştirir), odak tuzağı, kaydırma kilidi.

### Durum renkleri
- `success` (#166534) ve `danger` (#A12020): yalnız form geri bildirimi; açık zeminde AA.

### Yazı kartı ve makale
- Kart: 22 px görsel karo, tarih (`formatDate`, tek biçim; Arapçada Latin rakam), başlık. Makale: 68ch ölçü, 18 px / 1.75 gövde, giriş paragrafı Title lg.

### Ana sayfa bölümleri (karşılaştırma, üretim, nedenler)
- **Karşılaştırma:** iki hâlli fotoğraf, `clip-path` ile açılır; beyaz yuvarlak tutamak (`role="slider"`), üst köşelerde "Işık açık / kapalı" etiketleri, altında "Temsili karşılaştırma" notu.
- **Üretim bandı (koyu):** ink zemin, sol metin + 2×2 teknik nokta (paper/20 üst çizgi), sağda üst üste binen fotoğraf + kesit karosu ve beyaz kod kartları (`shadow-float`). Rakam bandıyla art arda gelmez.
- **Nedenler:** ikon kutusu yok; mürekkep üst çizgili 2×2 tipografik düzen, her maddede bir bağlantı. İddialar `data/claims.ts`'ten.

### Armatür noktası (Hotspot)
- Proje fotoğrafının üstünde 16 px camgöbeği nokta + nabız; hover / odakta etiket (dokunmatikte daima açık).
- Katalogla eşleşen armatür ürün sayfasına, emin olunmayan kategoriye gider. Eşleşme tablosu: `docs/design/hotspot-map.md`.

### Rakam bandı
- "Işık altında" (sahibin seçimi): koyu bant, raydaki spot bant görünür olunca yanar ve huzmesi sayan rakamlara düşer; altında etiket + tek renk logo döngüsü (hover'da durur; ayrıca erişilebilir durdur / oynat düğmesi). "Künye" varyantı kaldırıldı.
- Bağlam satırları yalnız sitede yazan bilgiye dayanır.

## Motion
- **Lenis** yumuşak kaydırma.
- **Başlık:** kelime kelime bulanıktan nete (saf CSS `hero-word`, 0.55 sn, 90 ms aralık; JS beklemez).
- **Reveal (`data-reveal="soft"`):** 400 ms, en fazla 300 ms toplam gecikme. Fail-open: yalnız `MotionRoot`'un izlemeye aldığı öğe gizlenir; sonradan eklenenleri MutationObserver yakalar.
- **Rakamlar:** React Bits **CountUp**.
- **Bölüm girişleri:** `data-reveal="soft"` (bulanıklık + yükselme). Yalnız `html.motion-ok` varken çalışıyor; içerik varsayılan olarak görünür.
- **Referanslar:** React Bits **LogoLoop** (hover'da duruyor, kenarlar soluyor).
- **Easing:** out-expo `cubic-bezier(0.16,1,0.3,1)`.
- **Video:** hero videosunun sağ üstünde duraklat / oynat düğmesi (WCAG 2.2.2).
- **`prefers-reduced-motion`:** Video oynamıyor (poster gösteriliyor). Işık baştan açık. CountUp, Magnet ve LogoLoop kendi reduce dallarına geçiyor. Parallax kapalı.

## Do's and Don'ts
### Do:
- **Do** ürünü kesit olarak tek ton `cutout` zemin (#F4F3F5) üzerinde gösterin; kesit görselinin zemini de bu tona çekilmiş olmalı (gren ve vinyet yok).
- **Do** ışığı gerçek bir armatüre bağlayın (spot, karo).
- **Do** sayılarda `tabular-nums` kullanın ve sayan rakamların yüksekliğini sabitleyin.
- **Do** satırları sabit olan başlıklarda satırı elle bölün; font değişiminde satır kırılmasın.

### Don't:
- **Don't** krem zemin ve ince serif kullanmayın (reddedilen yön).
- **Don't** camgöbeğini metin ya da geniş dolgu olarak kullanmayın.
- **Don't** imleci izleyen dekoratif hale, gradyan metin ya da gökkuşağı overlay kullanmayın.
- **Don't** three.js/ogl tabanlı arka plan efektleri (LightRays, Prism) eklemeyin.
- **Don't** doğrulanmamış iddia yazmayın ("aynı gün dönüş" gibi).
