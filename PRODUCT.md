# Product

<!-- impeccable:product-schema 1 -->

> **Durum:** İlk sürüm koddan çıkarıldı. 2026-12-05'te sahibin cevaplarıyla güncellendi: hedef kitle, marka rengi, istatistikler ve Masialux kararı artık **onaylı**. Hâlâ açık kalan noktalar **Açık soru** olarak işaretli.

## Platform

web

## Users

**Onaylı (sahip, 2026-12-05):** Premium segment.

Bu segmentte kimlerin olduğu repo kanıtlarından çıkarıldı:
- mimar ve iç mimarlar
- proje firmaları
- bayiler
- üst segment son kullanıcılar

Kanıtlar:
- ürün kodu ile arama
- teknik tablolar ve indirilebilir dokümanlar
- bağlama göre hazırlanan WhatsApp teklif mesajı

Bu grupların kendi aralarındaki öncelik sırası belirtilmedi.

## Product Purpose

Asialux'un aydınlatma ürün kataloğu ve kurumsal sitesi. Ziyaretçi 12 kategorideki ~603 ürünü inceler, teknik bilgiye ve dokümanlara ulaşır, sonra WhatsApp, telefon, e-posta ya da iletişim formuyla teklif/bilgi ister. Sitede fiyat, sepet ve online satış yok.

**Açık soru:** Başarının ölçüsü nedir? (WhatsApp konuşması mı, form teklifi mi, bayi başvurusu mu, ihracat sorgusu mu?)

## Positioning

Kaynak: `messages/tr.json` → `aboutPage`.

- Asialux, 2022'de İstanbul'da kurulmuş bir aydınlatma markasıdır. Arkasında 2005'ten bu yana sektörde biriken deneyim vardır.
- Kendini "premium", "ihracat odaklı", "Avrupa standartları", "üretimden satışa" olarak tanımlıyor.

**Açık soru:** Rakip bir aydınlatma markasının doğru olarak söyleyemeyeceği ayırt edici iddia hangisi? (Kendi üretim mi? Özel tasarım/proje desteği mi? Teslim süresi mi? Bronz koleksiyon gibi bir imza seri mi?) Şu anki metinler ("Üstün Kalite", "Modern Tasarım") herhangi bir markaya uyuyor.

Önceki firma adı sitede gösterilmez (bkz. Brand Commitments). Hakkımızda metni 2022'deki kuruluşu ve 2005'ten bu yana biriken deneyimi, başka bir marka adı anmadan anlatır.

## Operating Context

- Ürünler 12 kategoride. Adetler `data/products.ts` dosyasından:
  - Ray Spot 39, Sıva Üstü 38, Sıva Altı 140, Linear 13, Magnet 15
  - Endüstriyel 32, Acil Aydınlatma ve Yönlendirme 21, Dış Mekan 73
  - Aplik 53, Bronz Koleksiyon 10, Sarkıt 139, Abajur ve Lambader 30
  - Toplam 603.
- Ürün detayında şunlar var:
  - model ve stok kodu, kısa özellik çipleri, gövde rengi ve ışık rengi seçenekleri
  - özellik ve teknik tabloları, kullanım alanları
  - indirilebilir medya (Datasheet, Kullanım Kılavuzu, 2D/3D çizim)
  - montaj, güvenlik ve garanti uyarıları, benzer ürünler
- İletişim kanalları:
  - Karaköy / Beyoğlu / İstanbul adresi
  - iki telefon, bilgi@asialux.com.tr
  - kalıcı WhatsApp düğmesi (`components/WhatsAppButton.tsx`)
  - reCAPTCHA korumalı iletişim formu (`components/ContactForm.tsx`, `app/api/contact/route.ts`)
- Çalışma saatleri: hafta içi 09–18, cumartesi 09–14.

## Capabilities and Constraints

- **Diller:** `messages/` klasöründe tr, en, de, ru, ar var, ancak `i18n.ts` içinde **aktif olanlar yalnız tr (varsayılan, önek yok), en ve ar**. de ve ru mesaj dosyalarında 117 anahtar eksik, ürün verisi çevirisi de yok. Arapça RTL. `localePrefix: 'as-needed'`, tarayıcı dili ile otomatik yönlendirme yok (`middleware.ts`, `i18n.ts`). Çeviri metinleri `messages/*.json` dosyalarında, ürün detay çevirileri `data/productDetailTranslations.ts` dosyasında.
- **Stack:** Next.js 14 App Router, next-intl 3, Tailwind 3, framer-motion, lucide-react. Vercel'de yayında (Analytics, Speed Insights) ve GA kullanılıyor.
- **Ürün verisi** statik TypeScript ve JSON dosyalarında (`data/`). CMS yok. Görseller `public/images/products/` altında.
- **Blog** statik (`data/blog.ts`).
- **Fiyat, stok, sepet ve kullanıcı hesabı yok.**
- **Açık soru:** Bayi/ihracat için ayrı bir akış (bayi başvurusu, toplu teklif, katalog PDF) gerekli mi?

## Brand Commitments

- **Ad:** ASIALUX. Logo alt yazısı "LIGHTING DESIGN" (`public/images/logo-w.webp`).
- **Marka rengi (onaylı):** Logodaki camgöbeği-mavi **#019EE2**.
  - Arayüzdeki tek vurgu rengi budur ve az kullanılır.
  - Eski `#1d4ed8` mavisi ve logonun CSS `invert` ile turuncu görünmesi kaldırıldı.
- **Masialux (onaylı karar):** Masialux adı sitede **hiçbir yerde görünmez**: görünür metin, alt metin, link, meta ve JSON-LD dahil. Uygulama ayrıntıları `docs/design/redesign-preview.md` dosyasında.
- **Tasarım beklentisi (sahip):** "Premium, ucuz/sıradan görünmeyen" bir site. Hareket zengin ama ölçülü olmalı.
- **Açık soru:** Ses tonu. Mevcut metinlerdeki "premium", "zarafet" gibi ifadeler korunacak bir marka sesi mi?

## Evidence on Hand

- **Referans logoları (7):** Avec, Bambi, Bluemint, Chamada Hotels, Giovanni Gentile, Gratis, Kronotrop (`public/images/references/`). Hangi projede hangi ürünün kullanıldığı bilgisi yok.
- **Sertifikalar:** ISO 9001 ve CE belgeleri ile kategori bazlı belgeler (`public/images/certificates/`).
  - Belge görsellerinin hepsinde önceki firma unvanı yazıyor. Bu yüzden Hakkımızda sayfasında **gizlendi**.
  - **Açık soru:** Asialux adına düzenlenmiş belgeler var mı?
- **Proje ve uygulama görselleri:**
  - `public/images/premium/` (3 adet)
  - `public/images/applications/`
  - `public/images/project/`
  - `public/images/ozel tasarım/`

  **Açık soru:** Bunlar gerçek tamamlanmış projeler mi, render/temsili görseller mi? Proje adı ve konum bilgisi var mı?
- **İstatistikler (onaylı):** 50+ ülkeye ihracat, 1000+ tamamlanan proje, 20+ yıllık tecrübe, 500+ ürün çeşidi. Sahip bu rakamların doğru olduğunu teyit etti; aynen korunur (`components/home/StatsLedger.tsx`).
- **Bulunmayanlar:** Gerçek müşteri yorumu, vaka çalışması ve basın içeriği yok. Gelecekteki tasarım işi bunları **uydurmamalı**.

## Product Principles

Taslak; sahip onayı bekliyor.

1. **Ürün kataloğun kahramanıdır.** 603 ürün ve teknik verisi sitenin asıl değeri. Dekorasyon ürünün önüne geçmemeli.
2. **Teklife giden yol hiçbir sayfada kopmamalı.** WhatsApp, telefon ve form her bağlamda (kategori, ürün) hazır olmalı.
3. **Beş dil eşit vatandaştır.** Arapça RTL ve Kiril metin, Türkçe kadar özenli görünmeli.
4. **İddia kanıtla gelir.** Sayı, referans ve sertifika gerçek kaynağa bağlanmadan büyütülmez.

## Accessibility & Inclusion

Projeye özgü bir standart belirlenmedi. **Açık soru:** WCAG 2.2 AA resmi hedef mi?

Yeniden tasarım AA kontrastını ve `prefers-reduced-motion` tercihini esas alır. `<html lang dir>` artık dile göre ayarlanıyor. Başlık sırası düzeltildi.
