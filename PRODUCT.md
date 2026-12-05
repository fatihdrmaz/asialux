# Product

<!-- impeccable:product-schema 1 -->

> **Durum:** Bu dosya Impeccable `init` adımının karşılığıdır, ancak `init` normalde sahiple yapılan bir görüşmeyle doldurulur. Bu tur görüşme yapılmadı: aşağıdaki her şey **depodaki koddan ve metinlerden çıkarıldı**. Kanıtı olmayan noktalar **Açık soru** olarak işaretlendi. Sahip onaylayana kadar bu dosya bir taslaktır.

## Platform

web

## Users

**Açık soru (doğrulanmadı):** Birincil kullanıcılar ve önem sırası. Çalışma hipotezi:

- Mimarlar ve iç mimarlar: proje için armatür seçen, teknik veri (watt, lümen, ışık rengi, gövde rengi) ve indirilebilir doküman (datasheet, 2D/3D) arayan kişiler.
- Müteahhitler ve proje firmaları: toplu teklif isteyen, uygulama referansı görmek isteyen kişiler.
- Bayiler ve satıcılar: model/stok koduyla ürün bulan, kataloğu tarayan kişiler.
- Son kullanıcılar: evi ya da işyeri için ürün seçen kişiler.

Koddaki ipuçları: ürün kodu ile arama (`components/ProductCodeSearch.tsx`, "Kod veya isim (örn. MR 10, LUCA)"), ürün detayında teknik tablo + indirilebilir dokümanlar + "Teklif / Bilgi Al" (`app/[locale]/products/[categorySlug]/[slug]/page.tsx`), WhatsApp ile ürün/kategori bazlı hazır mesaj (`contexts/WhatsAppMessageContext.tsx`). Bunlar mimar, bayi ve proje kullanıcısına işaret ediyor; hangisinin öncelikli olduğu bilinmiyor.

## Product Purpose

Asialux'un aydınlatma ürün kataloğu ve kurumsal sitesi. Ziyaretçi 12 kategorideki ~603 ürünü inceler, teknik bilgiye ve dokümanlara ulaşır, sonra WhatsApp, telefon, e-posta ya da iletişim formuyla teklif/bilgi ister. Sitede fiyat, sepet ve online satış yok.

**Açık soru:** Başarının ölçüsü nedir? (WhatsApp konuşması mı, form teklifi mi, bayi başvurusu mu, ihracat sorgusu mu?)

## Positioning

Kaynak: `messages/tr.json` → `aboutPage`.

- Asialux, **2022'de Masialux'tan ayrılarak kurulmuş kardeş marka**dır; "aynı deneyim, aynı ürün portföyü, aynı kalite anlayışı".
- Masialux'un aydınlatma ailesi 2005'ten beri faaliyette.
- Kendini "premium", "ihracat odaklı", "Avrupa standartları", "üretimden satışa" olarak tanımlıyor.

**Açık soru:** Rakip bir aydınlatma markasının doğru olarak söyleyemeyeceği ayırt edici iddia hangisi? (Kendi üretim mi? Özel tasarım/proje desteği mi? Teslim süresi mi? Bronz koleksiyon gibi bir imza seri mi?) Şu anki metinler ("Üstün Kalite", "Modern Tasarım") herhangi bir markaya uyuyor.

**Açık soru:** Masialux adı sitede nasıl yer almalı? Ürün açıklamalarında "Masialux" geçiyor (örn. "Masialux Ledli Ray Spot Armatür MR 1001"; `data/productDetailsScraped.json`), sertifika dosyaları da Masialux adına (`public/images/certificates/`).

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

- **Diller:** tr (varsayılan, önek yok), en, de, ru, ar. Arapça RTL. `localePrefix: 'as-needed'`, tarayıcı dili ile otomatik yönlendirme yok (`middleware.ts`, `i18n.ts`). Çeviri metinleri `messages/*.json` dosyalarında, ürün detay çevirileri `data/productDetailTranslations.ts` dosyasında.
- **Stack:** Next.js 14 App Router, next-intl 3, Tailwind 3, framer-motion, lucide-react. Vercel'de yayında (Analytics, Speed Insights) ve GA kullanılıyor.
- **Ürün verisi** statik TypeScript ve JSON dosyalarında (`data/`). CMS yok. Görseller `public/images/products/` altında.
- **Blog** statik (`data/blog.ts`).
- **Fiyat, stok, sepet ve kullanıcı hesabı yok.**
- **Açık soru:** Bayi/ihracat için ayrı bir akış (bayi başvurusu, toplu teklif, katalog PDF) gerekli mi?

## Brand Commitments

- Ad: **ASIALUX**, logo alt yazısı "LIGHTING DESIGN" (`public/images/logo-w.webp`).
- Logo dosyası siyah yazı ve **camgöbeği-mavi (#019EE2)** işaretten oluşuyor.
- Header, sayfanın en üstünde logoya CSS `invert` uyguluyor (`components/Header.tsx:143`). Bu yüzden ziyaretçi her sayfanın ilk ekranında logoyu **turuncu (#FE611D) + beyaz** görüyor. Scroll edince logo mavi + siyah oluyor.
- **Açık soru:** Marka rengi ne? Üç aday var:
  - logo dosyasının camgöbeği-mavisi (#019EE2)
  - invert sonucu oluşan turuncu
  - arayüzün vurgu rengi olan Tailwind mavisi (#1d4ed8)

  README ise "altın/turuncu" diyor. Hangisinin bağlayıcı olduğu belli değil. Logonun beyaz zemin dışında kullanılacak (negatif) resmi bir versiyonu var mı?
- **Açık soru:** Ses tonu. Mevcut metinlerde "premium", "zarafet", "mekânın ruhu" gibi ifadeler var. Bunun korunacak bir marka sesi mi yoksa yer tutucu mu olduğu bilinmiyor.

## Evidence on Hand

- **Referans logoları (7):** Avec, Bambi, Bluemint, Chamada Hotels, Giovanni Gentile, Gratis, Kronotrop (`public/images/references/`). Hangi projede hangi ürünün kullanıldığı bilgisi yok.
- **Sertifikalar:** ISO 9001 ve CE belgeleri ile kategori bazlı belgeler (`public/images/certificates/`). Belgelerin çoğu Masialux adına.
- **Proje ve uygulama görselleri:**
  - `public/images/premium/` (3 adet)
  - `public/images/applications/`
  - `public/images/project/`
  - `public/images/ozel tasarım/`

  **Açık soru:** Bunlar gerçek tamamlanmış projeler mi, render/temsili görseller mi? Proje adı ve konum bilgisi var mı?
- **İstatistikler:** Ana sayfada "50+ ülkeye ihracat, 1000+ tamamlanan proje, 20+ yıllık tecrübe, 500+ ürün çeşidi" yazıyor (`components/Stats.tsx`, değerler sabit kodlu).
  - **Açık soru:** Bu sayıların kaynağı ne?
  - Katalogda 603 ürün var.
  - "20+ yıl" ancak Masialux'un 2005'i sayılırsa doğru.
- **Bulunmayanlar:** Gerçek müşteri yorumu, vaka çalışması ve basın içeriği yok. Gelecekteki tasarım işi bunları **uydurmamalı**.

## Product Principles

Taslak; sahip onayı bekliyor.

1. **Ürün kataloğun kahramanıdır.** 603 ürün ve teknik verisi sitenin asıl değeri. Dekorasyon ürünün önüne geçmemeli.
2. **Teklife giden yol hiçbir sayfada kopmamalı.** WhatsApp, telefon ve form her bağlamda (kategori, ürün) hazır olmalı.
3. **Beş dil eşit vatandaştır.** Arapça RTL ve Kiril metin, Türkçe kadar özenli görünmeli.
4. **İddia kanıtla gelir.** Sayı, referans ve sertifika gerçek kaynağa bağlanmadan büyütülmez.

## Accessibility & Inclusion

Projeye özgü bir standart belirlenmedi. **Açık soru:** WCAG 2.2 AA hedefleniyor mu? Mevcut durumdaki bilinen boşluklar `docs/design/baseline-critique.md` dosyasında: `<html>` öğesinde `lang`/`dir` yok, RTL'de yön hataları var, ürün sayfasında başlık seviyeleri atlanıyor.
