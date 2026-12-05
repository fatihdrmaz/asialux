---
name: Asialux
description: Çok dilli premium aydınlatma ürün kataloğu (mevcut / "önce" durumu)
colors:
  brand-blue: "#1d4ed8"
  brand-blue-deep: "#1e40af"
  brand-blue-light: "#60a5fa"
  brand-blue-tint: "#eff6ff"
  ink: "#1a1a1a"
  ink-soft: "#3d3d3d"
  body-text: "#4b5563"
  muted-text: "#6b7280"
  border: "#e5e7eb"
  surface: "#ffffff"
  surface-alt: "#f9fafb"
  night: "#1a1a1a"
  logo-cyan: "#019ee2"
typography:
  display-hero:
    fontFamily: "Playfair Display, serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Playfair Display, serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  full: "9999px"
spacing:
  gutter: "1rem"
  grid-gap: "1.5rem"
  section: "5rem"
  section-lg: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "1rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.brand-blue-deep}"
  button-hero-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.md}"
    padding: "1rem 2rem"
  card-category:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  card-feature:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "2rem"
  chip-eyebrow:
    backgroundColor: "{colors.brand-blue-tint}"
    textColor: "{colors.brand-blue}"
    rounded: "{rounded.full}"
    padding: "0.375rem 1rem"
---

# Design System: Asialux (mevcut durum)

> **Bu belge sitenin bugünkü halini kayıt altına alır.** Sitenin yeniden tasarımı planlanıyor ve yön henüz seçilmedi. Yeni tasarım seçildiğinde bu dosya, Impeccable `new-work` akışıyla **değiştirilecek**. O zamana kadar burası referans ve "anti-referans" olarak okunmalı, yeni ekranlar için kural kaynağı olarak okunmamalı. Değerler kaynak koddan (`tailwind.config.ts`, `app/globals.css`, `components/*`) ve render edilmiş sayfadan çıkarıldı. Normalde sahibe sorulan nitel kararlar (Creative North Star, renk adları vb.) **Açık soru** olarak bırakıldı. `.impeccable/design.json` sidecar dosyası bu tur yazılmadı.

## Overview

**Creative North Star:** Açık soru. Mevcut sistemin bilinçli bir metaforu yok.

Gözlemlenen karakter "genel premium şablon" diye özetlenebilir. Tam ekran fotoğraflı hero'nun üstünde serif gradyan başlık ve iki CTA var. Ardından her biri ortalanmış Playfair başlık, gri alt başlık, kart ızgarası ve scroll'da yukarı kayarak beliren içerikten oluşan dokuz bölüm geliyor. Açık zemin (beyaz / `gray-50`) ile iki koyu bant (Stats, CTA) dönüşümlü kullanılıyor. Vurgu rengi Tailwind mavisi (`#1d4ed8`). Logonun kendi rengi camgöbeği-mavi (`#019ee2`). Sayfanın en üstünde logo CSS `invert` ile turuncuya dönüyor.

**Key Characteristics:**
- Serif display (Playfair Display 700) ile sans gövde (Inter) eşleşmesi.
- Tek vurgu rengi mavi (`#1d4ed8`). Bu renk, logonun camgöbeği-mavisiyle (`#019ee2`) aynı değil.
- Yuvarlatılmış kartlar (12–16px), ince gri çerçeve, hover'da yukarı kalkma ve mavi gölge.
- Her bölüm ve her kart framer-motion `whileInView` ile fade-up yapıyor.
- Görsel yoğun. Görseller hover'da `scale-110` ile büyüyor.

## Colors

Sistemde nötr beyaz-gri zemin ve tek mavi vurgu var. Logo rengi bu sisteme bağlı değil.

### Primary
- **Brand Blue** (#1d4ed8, Tailwind `primary-600`): birincil düğmeler (`.btn-primary`, "Daha fazlasını gör", "Tüm yazılar"), hover'daki metin rengi, odak halkası, `::selection`.
- **Brand Blue Deep** (#1e40af): düğme hover rengi.
- **Brand Blue Light** (#60a5fa / `primary-400`): koyu zemindeki istatistik rakamları, hero vurgu çizgisi.
- **Brand Blue Tint** (#eff6ff / `primary-50`): eyebrow pill'leri ve ikon karoları.

> Not: `tailwind.config.ts` dosyasında `primary` paleti Tailwind'in `blue` paletinin birebir kopyası. README ise "altın/turuncu" diyor. Bu çelişki bilinçli bir karar değil.

### Neutral
- **Ink** (#1a1a1a, `dark-950`): başlıklar, koyu bantlar (Stats, CTA, Footer).
- **Ink Soft** (#3d3d3d, `dark-900`): kart başlıkları, hero'daki açık düğmenin metni.
- **Body Text** (#4b5563, `gray-600`): alt başlıklar ve gövde metni.
- **Muted** (#6b7280, `gray-500`): tarih, breadcrumb.
- **Border** (#e5e7eb, `gray-200`) ve `gray-100`: kart çerçeveleri.
- **Surface Alt** (#f9fafb, `gray-50`): Features, References ve Blog bölümlerinin zemini.

### Logo
- **Logo Cyan** (#019ee2): `public/images/logo-w.webp` dosyasındaki pikselden örneklendi.
  - Sayfanın en üstünde, şeffaf header'da logoya `invert` filtresi uygulanıyor (`components/Header.tsx:143`). Bu durumda logo turuncu (#fe611d) ve beyaz görünüyor.
  - Böylece aynı logo iki farklı renkte görünüyor (`docs/design/baseline/header-top-logo-inverted-1440.webp` ve `header-scrolled-logo-1440.webp`).
  - **Açık soru:** Marka rengi hangisi?

## Typography

**Display Font:** Playfair Display (`next/font/google`, `--font-playfair`)
**Body Font:** Inter (`--font-inter`), yedek `system-ui`
**Arapça:** Ayrı bir font tanımlı değil. Her iki ailede de Arapça glif olmadığından `ar` dilinde sistem fontuna düşülüyor.

**Character:** Klasik "lüks" kısayolu: yüksek kontrastlı didone serif ile nötr grotesk.

### Hierarchy
- **Display / Hero** (700, `text-5xl` → `md:text-7xl` → `lg:text-8xl`, yani 3/4.5/6rem, line-height 1.1, `tracking-tight`): yalnızca hero H1'de kullanılıyor. `.text-gradient` sınıfıyla beyazdan maviye gradyan metin.
- **Headline** (700, `text-4xl` → `md:text-5xl`, Features'ta `lg:text-6xl`): her bölümün ortalanmış H2'si.
- **Title** (600–700, 1–1.25rem, Inter): kart başlıkları.
- **Body** (400, 1.125rem alt başlıklar; 15px Features; 1rem genel): `gray-600`.
- **Label** (600, 0.75rem, uppercase, `tracking-widest`): eyebrow pill ("Değerlerimiz"), ürün detayındaki bölüm üst etiketleri.

## Layout

- **Konteyner:** Tailwind `container mx-auto px-4`. Container için özel max-width tanımlı değil. Ürün detayında `max-w-6xl` kullanılıyor.
- **Bölüm ritmi:** Her bölümde `py-section` (5rem), `md:py-section-lg` (6rem) var. Tüm bölümlerin ritmi eşit; aralarında öncelik farkı yok.
- **Ana sayfa sırası:** Hero (tam ekran) → Ürün Grupları (2/4 sütun) → Neden Asialux (1/2/4) → Stats (koyu, 2/4) → Referanslar (2/3/4/7) → Premium Tasarımlar (1/3) → Uygulama Alanları (1/2/3) → CTA (koyu) → Son Yazılar (1/2/3) → Footer (koyu).
- **Header:** Sabit, 72px. Hero üstünde şeffaf; scroll'da beyaz zemin. Mobilde hamburger açılınca tam ekran panel geliyor.
- **Kesme noktaları:** Tailwind varsayılanları (sm 640, md 768, lg 1024, xl 1280).

## Elevation & Depth

Hibrit bir sistem: kartlar `shadow-sm` ile durur, hover'da mavi tonlu büyük gölgeye geçer. Koyu bantlarda bulanık mavi "glow" lekeleri var.

### Shadow Vocabulary
- **Card rest** (`shadow-sm`): Features, References ve ürün detay kartları.
- **Card hover** (`0 25px 50px -12px rgba(29,78,216,.15), 0 0 0 1px rgba(29,78,216,.08)`, `.card-hover`): tüm kartlar.
- **Primary glow** (`0 10px 15px -3px rgba(29,78,216,.5)`, hover'da daha da büyüyor, `.btn-primary`): CTA düğmesi.
- **Ambient blobs** (`bg-primary-500/20 blur-3xl`, 384px daireler): CTA bölümünün arka planı.

## Shapes

- Düğmeler `rounded-lg` (8px); ürün detay CTA'sı `rounded-xl` (12px).
- Kategori ve referans kartları `rounded-xl` (12px).
- Features, Showcase, Applications, Blog ve ürün detay bölümleri `rounded-2xl` (16px).
- Eyebrow, hero rozeti ve kaydırma göstergesi `rounded-full`.
- Görseller kart içinde `object-cover` ile kırpılıyor. Kategori görsellerinin altında koyu gradyan var.

## Components

### Buttons
Birincil düğme için dört farklı tarif var:
1. `.btn-primary`: mavi, 1rem/2rem padding, glow, hover'da `scale(1.05)`.
2. Hero açık düğmesi: `bg-white/95`, `shadow-xl`, hover'da `scale(1.02)`.
3. Showcase ve Blog düğmeleri: mavi, `px-6 py-3` / `px-5 py-2.5`, `shadow-md`.
4. Ürün detay düğmesi: mavi, `rounded-xl`.

Ghost düğme (`.btn-ghost` / hero ikincil düğmesi): `bg-white/10`, `backdrop-blur`, beyaz çerçeve.

### Chips
- **Eyebrow pill:** `bg-primary-50`, `text-primary-600`, uppercase.
- **Ürün özellik çipi:** beyaz zemin, gri çerçeve, `rounded-lg`.
- **Kullanım alanı çipi:** `bg-primary-50`, `rounded-xl`.

### Cards / Containers
- Beyaz zemin, `border-gray-100/200`, 12–16px köşe, 24–32px iç boşluk.
- Hover'da `-translate-y-1/-2`, mavi gölge, görselde `scale-110`.

### Navigation
- Masaüstü: 6 metin bağlantısı, arama ikonu ve dil menüsü (Globe + kod). Aktif sayfa göstergesi yok.
- Mobil: hamburger ile açılan tam ekran liste ve dil düğmeleri.

### Signature: WhatsApp düğmesi
- Sağ altta kalıcı, yeşil, yuvarlak.
- Sayfa bağlamına göre (kategori veya ürün) hazır mesajla açılıyor (`contexts/WhatsAppMessageContext.tsx`).

## Do's and Don'ts

Bu bölüm mevcut sistemin kurallarını değil, **yeniden tasarımda tekrarlanmaması gereken** ve `docs/design/baseline-critique.md` raporuyla kanıtlanmış kalıpları listeler.

### Do:
- **Do** ürün kodunu, teknik tabloyu ve indirilebilir dokümanları ürün sayfasında birinci sınıf tutun. Mevcut sitenin en güçlü yanı bunlar.
- **Do** bağlama göre WhatsApp mesajını koruyun.

### Don't:
- **Don't** gradyan metin (`.text-gradient`) ve koyu zeminde renkli glow kullanmayın.
- **Don't** tıklanamayan kartlara `cursor-pointer` ve hover-zoom vermeyin (Applications, Showcase).
- **Don't** RTL'de `space-x-*`, `ml-*`, `left-*` ve sağı gösteren ok ikonlarını yönsüz bırakmayın. Bunların yerine mantıksal (`ms-`/`me-`, `gap-`) özellikler ve `rtl:` varyantları kullanın.
- **Don't** her bölümü aynı "ortalanmış başlık + alt başlık + ızgara + fade-up" kalıbıyla kurmayın.
