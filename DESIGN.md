---
name: Asialux
description: Premium aydınlatma kataloğu — "Mekân hikâyesi" (açık zemin, taş tonları, tek camgöbeği vurgu)
colors:
  paper: "#faf8f5"
  ink: "#1c1a18"
  stone-50: "#f7f4f0"
  stone-100: "#efeae3"
  stone-200: "#e3dcd2"
  stone-300: "#cfc6b9"
  stone-400: "#a99e90"
  stone-500: "#867b6e"
  stone-600: "#6b6157"
  stone-700: "#544c44"
  stone-800: "#3a352f"
  accent: "#019ee2"
  accent-ink: "#00709f"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.25rem, 4.5vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.875rem, 3vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.08
  body:
    fontFamily: "Commissioner, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Commissioner, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
rounded:
  none: "0px"
  pill: "9999px"
  panel: "1rem"
spacing:
  gutter: "1.25rem"
  gutter-md: "2.5rem"
  section: "5rem"
  section-lg: "8rem"
  page-max: "88rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.875rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.stone-800}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.875rem 1.5rem"
  photo-tile:
    backgroundColor: "{colors.stone-100}"
    rounded: "{rounded.none}"
  hotspot:
    backgroundColor: "{colors.accent}"
    size: "16px"
    rounded: "{rounded.pill}"
---

# Design System: Asialux

> ⚠️ **2026-12-05: Bu yön sahip tarafından reddedildi.** Krem zemin ve ince serif "klasik/dergi gibi" bulundu. Yerine üç yeni yön hazırlandı: `docs/design/preview-v2/README.md` (`/preview/a|b|c`). Seçim yapılınca bu dosya yeni yöne göre baştan yazılacak; o zamana kadar aşağıdaki sistem canlı ana sayfayı (PR #2) tanımlıyor.

> 2026-12-05 itibarıyla geçerli sistem (`feat/redesign-preview`). Önceki ("önce") sistemin kaydı ve eleştirisi `docs/design/baseline-critique.md` dosyasında.

## Overview

**Creative North Star: "Mekân hikâyesi"**

Site bir mimarlık monografisi gibi okunur. Kâğıt beyazı zemin, taş tonları ve büyük, kenardan kenara mekân fotoğrafları var. Işık ürünü, fotoğrafın içindeki **armatür noktası** ile tanıtılır: ziyaretçi mekândan ürüne geçer.

Ürün sayfası ise aynı dünyanın **teknik paftası**dır: ince çizgilerle bölünmüş bir şartname, sakin bir galeri ve tek bir net teklif eylemi.

Koyu tema yok. Dekoratif gradyan, cam efekti ve renkli parıltı da yok. Derinliği fotoğraf, ölçek farkı ve boşluk taşır.

**Key Characteristics:**
- Açık zemin (`paper`) ve taş katmanları (`stone-50`, `stone-100`). Mürekkep metin.
- Tek vurgu rengi **#019EE2** (logo rengi), yalnızca şu dört yerde:
  - odak halkası
  - aktif gezinme çizgisi
  - mekân sekmesinin alt çizgisi
  - fotoğraf üstündeki armatür noktası
- Display için Cormorant Garamond (dik, 500), metin ve arayüz için Commissioner.
- Kart yerine ince çizgiler: `border-stone-200/300`, pafta tablolarında `border-ink`.
- Hareket ölçülü ve tek elden:
  - üst düzey: Lenis yumuşak kaydırma
  - fotoğraf: parallax ve clip-reveal
  - mekân değişimi: perde açılışı
  - hover'da ok kayması ve altı çizili başlık

## Colors

### Primary
- **Logo Cyan** (#019EE2): yalnızca **metin olmayan** vurgular için. Paper üzerinde kontrastı yaklaşık 2.9:1 olduğundan metinde kullanılmaz.
- **Accent Ink** (#00709F): vurgunun metin olarak gerektiği nadir durumlar için (≥4.5:1).

### Neutral
- **Paper** (#FAF8F5): sayfa zemini.
- **Ink** (#1C1A18): metin ve birincil düğme.
- **Stone 50/100** (#F7F4F0 / #EFEAE3): bölüm zemini ve fotoğraf/ürün karosu zemini.
- **Stone 200/300** (#E3DCD2 / #CFC6B9): ayırıcı çizgiler, ikincil düğme çerçevesi.
- **Stone 600/700** (#6B6157 / #544C44): ikincil metin. Paper üzerinde AA sağlar.

### Named Rules
**The One Light Rule.** Camgöbeği ekranda bir "ışık noktası" gibidir: bir ekranda birkaç küçük öğeden fazlasında görünmez. Hiçbir zaman zemin, düğme dolgusu ya da gövde metni olmaz.

**The No-Blue-Legacy Rule.** `primary-*` ve `dark-*` Tailwind adları eski sayfalarla uyum için durur. Artık taş/mürekkep skalasına bağlılar, yeni kodda kullanılmaz.

## Typography

**Display Font:** Cormorant Garamond (500; latin, latin-ext, cyrillic).
**Body Font:** Commissioner (değişken; latin, latin-ext, cyrillic).
**Arapça:** Başlıkta Noto Naskh Arabic, metinde IBM Plex Sans Arabic. `html[lang="ar"]` altında CSS değişkenleriyle değişir.

**Character:** Ölçülü bir kitap serifi ile sakin bir grotesk. Lüks etkisi ölçekten ve boşluktan gelir, süsten gelmez.

### Hierarchy
- **Display** (500, `clamp(3rem, 7vw, 6rem)`, 0.98): ana sayfa H1.
- **Headline** (500, `clamp(2.25rem, 4.5vw, 4rem)`): bölüm başlıkları.
- **Title** (500, `clamp(1.875rem, 3vw, 2.75rem)`): ürün H1, ikincil bölüm başlıkları.
- **Body** (400, 17px / 1.65): giriş paragrafları; ölçü en fazla 46–60ch.
- **Label** (500, 13px, büyük harf değil): tanım etiketleri, sayaçlar.
- Sayısal değerler `tabular` (`tabular-nums lining-nums`).

### Named Rules
**The No-Kicker Rule.** Başlığın üstünde küçük büyük harfli etiket ("eyebrow") yoktur. Başlık kendi ağırlığını taşır.

## Layout

- **Konteyner:** `max-w-page` (88rem). Yan boşluk `px-5` (20px), `md:px-10` (40px).
- **Izgara:** 12 kolon. Ana sayfa başlık/giriş düzeni 7+4 ve 6+5. Mekân paneli 8+4. Ürün paftası 7+5, şartname 4+8.
- **Ritim:** Bölümler 80px (mobil) / 128px (masaüstü). Başlığın üstünde altından daha fazla boşluk bırakılır.
- **Tam genişlik:** Hero ve proje fotoğrafları kenardan kenara. Mekân fotoğrafları kendi oranlarında, böylece armatür noktaları her genişlikte doğru yerde.

## Elevation & Depth

Düz bir sistem. Derinlik fotoğraf, katman zemin (`paper` → `stone-50` → `stone-100`) ve çizgiyle kurulur.

Gölge yalnız üç yerde, ofsetli ve yumuşak:
- armatür noktası etiketi
- açılır dil menüsü
- galeri okları

## Shapes

- Fotoğraf ve ürün karoları köşesiz (0px): mimari, kesin kenar.
- Düğmeler ve çipler hap biçiminde (`rounded-full`).
- Panel ve diyaloglar `rounded-xl/2xl`. Yalnız arama penceresi ve dil menüsü panel kullanır.

## Components

### Buttons
- **Birincil:** Ink dolgu, paper metin, hap biçimi, 14×24px. Hover'da `stone-800`.
- **İkincil:** `stone-400` çerçeve, hover'da ink çerçeve.
- **Metin bağlantısı:** Altı çizili (`stone-300` → hover'da `ink`), sağda ok. Ok hover'da 4px kayar; RTL'de ters döner.

### Armatür noktası (Signature)
- 16px camgöbeği nokta, beyaz çerçeve, `animate-hotspot-pulse` (reduce-motion'da kapalı).
- Etiketi kategori adı, ürün sayısı ve ok içerir.
  - Hover/fokus'ta açılır.
  - Dokunmatikte (`hover: none`) daima görünür.
- Kategori sayfasına bağlanır. `data/spaces.ts` içinde `productId` verilirse doğrudan ürün sayfasına bağlanır.

### Mekân gezgini
- `role="tablist"` ile 6 mekân. Ok tuşlarıyla gezilir, RTL'de yön tersine döner.
- Aktif sekmenin altında camgöbeği çizgi.
- Fotoğraf değişimi okuma yönünde `clip-path` perdeyle olur (1s, out-expo).

### Teknik pafta (ürün sayfası)
- Anahtar değerler şeridi: Güç, Işık akısı, Renk sıcaklığı, CRI, IP, Ölçüler.
  - Değer kalıbından bulunur (`lib/specs.ts`), dilden bağımsızdır.
  - Üstte `border-ink`, hücreler arasında `stone-300` çizgi.
- Şartname tabloları: `th` etiketi, `td` değeri, satırlar arasında ince çizgi.
- Galeri: Embla. Dokunmatikte kaydırılır, masaüstünde ok ve küçük resimlerle gezilir. Ürün fotoğrafları `stone-100` üstünde `mix-blend-multiply` ile oturtulur.

### Navigation
- Kâğıt zeminli sabit header. Scroll'da alta 1px taş çizgi eklenir.
- Aktif sayfanın altında camgöbeği çizgi. Hover'da ink çizgi soldan açılır (RTL'de sağdan).
- Mobilde tam ekran kâğıt panel, display fontta büyük bağlantılar.

## Motion

- **Lenis:** Yumuşak kaydırma (süre 1.15). Dokunmatikte yerel kaydırma korunur. Reduce-motion'da devre dışı.
- **Reveal:** `data-reveal="rise|clip"`. İçerik varsayılan olarak görünürdür. Yalnızca `html.motion-ok` varken ve öğe ilk ekranda değilse animasyon olur. LCP öğeleri animasyonsuzdur.
- **Parallax:** framer-motion `useScroll`; hero %4, proje fotoğrafı %7.
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo). Bounce/elastic yok.

## Do's and Don'ts

### Do:
- **Do** ürünü mekânın içinde gösterin: yeni fotoğraf eklerken armatür noktası koordinatlarını `data/spaces.ts`'e yazın.
- **Do** fotoğrafları `public/images/spaces/<ad>-{800,1400}.webp` olarak, kaynaktan büyütmeden üretin.
- **Do** yönlü ikonlarda `rtl:-scale-x-100`, boşlukta `gap-*` / `ms-*` / `me-*` / `start-*` / `end-*` kullanın.
- **Do** sayısal değerleri `tabular` sınıfıyla dizin.

### Don't:
- **Don't** gradyan metin, renkli glow, cam bulanıklığı ya da gökkuşağı overlay kullanmayın.
- **Don't** ikon karosu + başlık + metin kartlarını sayfa iskeleti yapmayın; eyebrow/kicker eklemeyin.
- **Don't** camgöbeğini metin rengi ya da dolgu olarak kullanmayın; `#1d4ed8` mavisini geri getirmeyin.
- **Don't** logoya CSS filtresi (invert vb.) uygulamayın.
- **Don't** tıklanamayan öğelere `cursor-pointer` ya da hover-zoom vermeyin.
