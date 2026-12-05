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
  cutout-top: "#f1eef2"
  cutout-bottom: "#faf8fa"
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
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.8125rem"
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
    backgroundColor: "{colors.cutout-top}"
    rounded: "{rounded.tile}"
  media-frame:
    backgroundColor: "#e9ebee"
    rounded: "{rounded.frame}"
  project-card:
    rounded: "{rounded.card}"
---

# Design System: Asialux — Yön A "Stüdyo"

> 2026-12-05'te sahip **Yön A "Stüdyo"**yu seçti. Bu belge o yönü tanımlıyor; önizlemeleri `/preview/a`, `/preview/a1` ve `/preview/a2`. Önceki "Mekân hikâyesi" sistemi reddedildi. Onun kaydı git geçmişinde ve `docs/design/redesign-preview.md` dosyasında.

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
- **Cutout** (#F1EEF2 → #FAF8FA): ürün kesiti karolarının zemini. Kesit görsellerinin kendi zeminiyle aynı gradyan olduğu için ürün dikişsiz oturur.

### Light
- **Warm light** (#FFC168 civarı): Işık huzmesi, mercek parlaması ve karolardaki ışık. Yalnız ışık efektlerinde kullanılır.
- **Light-off text** (#868C96): A2'de ışık kapalıyken başlık rengi (büyük metin için 3.38:1).

### Named Rules
**The One Dot Rule.** Camgöbeği bir "nokta"dır: düğme içindeki ok halkası, anahtar düğmesi. Geniş alan dolgusu olmaz.

**The Real Light Rule.** Sıcak ışık yalnız gerçek bir armatürden gelir: spot huzmesi veya ürün karosunun arkası. Dekoratif hale kullanılmaz.

## Typography

**Font:** Onest (`next/font`; latin, latin-ext, cyrillic). Arapça sayfalarda IBM Plex Sans Arabic'e düşer.

### Hierarchy
- **Display** (700, `clamp(2.75rem,5.4vw,5rem)`, 0.98, -0.035em): Hero başlığı. Satırlar elle bölünür: "Işığı mimariyle / birlikte / tasarlayın."
- **Headline** (700, `clamp(2rem,3.6vw,3.25rem)`, -0.03em): bölüm başlıkları, `text-balance`.
- **Figure** (700, `clamp(2.75rem,5vw,4.5rem)`, -0.04em, tabular): istatistikler.
- **Title** (600, 17px): karo ve kart başlıkları.
- **Body** (400, 17px / 1.65, `#5B616E`): en fazla 44–48ch.
- **Label** (400, 13px): sayaç ve ünite etiketleri.

## Layout
- **Konteyner:** 1440 px. Yan boşluk 20 px (mobil) / 40 px.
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
- Beyaz, 76 px header. Ortada gri kapsül menü; hover'da beyaz hap.
- Sağda "Ürün kodu ara" hapı ve mürekkep "Teklif alın" (Magnet).

## Motion
- **Lenis** yumuşak kaydırma.
- **Başlık:** React Bits **BlurText**, kelime kelime bulanıktan nete.
- **Rakamlar:** React Bits **CountUp**.
- **Bölüm girişleri:** `data-reveal="soft"` (bulanıklık + yükselme). Yalnız `html.motion-ok` varken çalışıyor; içerik varsayılan olarak görünür.
- **Referanslar:** React Bits **LogoLoop** (hover'da duruyor, kenarlar soluyor).
- **Easing:** out-expo `cubic-bezier(0.16,1,0.3,1)`.
- **`prefers-reduced-motion`:** Video oynamıyor (poster gösteriliyor). Işık baştan açık. BlurText, CountUp, Magnet ve LogoLoop kendi reduce dallarına geçiyor. Parallax kapalı.

## Do's and Don'ts
### Do:
- **Do** ürünü kesit olarak `cutout` gradyanı üzerinde gösterin.
- **Do** ışığı gerçek bir armatüre bağlayın (spot, karo).
- **Do** sayılarda `tabular-nums` kullanın ve sayan rakamların yüksekliğini sabitleyin.
- **Do** satırları sabit olan başlıklarda satırı elle bölün; font değişiminde satır kırılmasın.

### Don't:
- **Don't** krem zemin ve ince serif kullanmayın (reddedilen yön).
- **Don't** camgöbeğini metin ya da geniş dolgu olarak kullanmayın.
- **Don't** imleci izleyen dekoratif hale, gradyan metin ya da gökkuşağı overlay kullanmayın.
- **Don't** three.js/ogl tabanlı arka plan efektleri (LightRays, Prism) eklemeyin.
- **Don't** doğrulanmamış iddia yazmayın ("aynı gün dönüş" gibi).
