# Audit — A1 ve A2

⚠️ **DEGRADED: single-context.**

Audit, A1 ve A2'nin ortak kodu (`DirectionAPlus.tsx`, `LightRig.tsx`, `components/ui/reactbits/*`) üzerinde yapıldı. İki varyant aynı skoru aldı.

## Skorlar (0–4)

| Boyut | İlk | Son | Gerekçe |
|---|---|---|---|
| Erişilebilirlik | 2 | **3** | Anahtar `role="switch"` ve `aria-checked` kullanıyor. Başlık `sr-only` ile tam okunuyor. A2'nin kapalı başlık kontrastı 3.38:1'e çıkarıldı. Odak halkası camgöbeği (global `:focus-visible`). Kalan: LogoLoop logo `alt`'ları var, ama hareket hover'da duruyor; klavye ile durdurma kontrolü yok (P3). |
| Performans | 3 | **4** | LCP A ile eşit ya da daha iyi. CLS 0. Yeni npm paketi yok; React Bits kopyaları yalnız önizleme sayfalarında (First Load 214 kB, A'da 188 kB). Video `preload="metadata"`. Görseller lazy. |
| Tema | 2 | 2 | Önizleme bileşenlerinde renkler hâlâ hex olarak yazılı (`#0f1115`, `#5b616e`…). DESIGN.md token'ları tanımlıyor; canlıya geçişte Tailwind token'larına taşınmalı (P2). |
| Responsive | 2 | **3** | A2'deki 390 px yatay taşma kapandı. Mobil header düğmesi düzeldi. 390 / 768 / 1440'ta taşma yok. Kalan: RTL'de spot aynalanmıyor (önizleme yalnız tr). |
| Anti-pattern | 4 | 4 | `impeccable detect` 0 bulgu. Gradyan metin, ikon karosu, eyebrow ve dekoratif glow yok. |
| **Toplam** | **13/20** | **16/20** | |

## Düzeltilen ana bulgular
1. **P1:** Mobilde CLS (anahtar etiketi genişliği) → sabit genişlikli etiket.
2. **P1:** A2'de mobil yatay taşma → `overflow-x-clip`.
3. **P2:** Global reduce-motion kuralı `transition-duration: 0.01ms` ile geri bildirim geçişlerini de öldürüyordu → yalnız animasyonları kapatacak şekilde daraltıldı (`app/globals.css`).
4. **P2:** Magnet'in inline `display` stili mobil gizlemeyi ezdi → sarmalayıcı düzeltildi.
5. **P2:** Kesit halesi, `multiply` izolasyonu → beyaz zeminli kesit ve DOM sırası.

## Açık kalanlar
- **P2:** Önizleme renkleri token'a taşınmalı (canlı ana sayfaya geçerken).
- **P3:** LogoLoop için klavye ile duraklatma.
- **P3:** RTL'de ışık düzeneğinin aynalanması (canlıya geçişte, i18n metinleriyle birlikte).
