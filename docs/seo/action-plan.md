# SEO eylem planı (2026-12-06 →)

Kaynak bulgular: [audit.md](audit.md) (P0–P3), [duplicate-content.md](duplicate-content.md), [keywords.md](keywords.md).
Search Console adımları: [search-console.md](search-console.md).

**Kim:** **Kod** = geliştirici · **İçerik** = metin yazarı / teknik ekip (ürün bilgisi doğrulayan) · **Sahip** = karar,
hesap erişimi, dış ilişkiler.

## İlk 30 gün — doğruluk ve temel

| # | İş | Kim | Bağlı bulgu | Bitti sayılır |
| --- | --- | --- | --- | --- |
| 1 | PR #5'i incele, birleştir (meta şablonları, BreadcrumbList, Organization, dil bağlantıları, PDF noindex, arama noindex, sitemap) | Sahip + Kod | P1-1…P1-6, P2-5, P2-6 | Canlıda yeni `<title>`; Rich Results Test'te Breadcrumb / Organization geçerli |
| 2 | Search Console: mülk doğrulama, sitemap gönderme, ilk kontroller | Sahip | — | search-console.md 1–4. adımlar |
| 3 | **Yanlış ürün verisini düzelt**: 25 ürün (MD 126, MD 151-x, MD 170 …) gerçek kod / güç / lümen; 68 dış mekân ürününün tipi (aplik / lambader / bahçe / kazıklı) | İçerik (veri) + Kod | P0-1 | Hiçbir ürün sayfasında başka ürünün kodu geçmiyor (denetim betiğiyle 0) |
| 4 | Şablon devralmayı kapat: kaydı olmayan ürün başka ürünün alt başlık / açıklama / teknik değerini almasın; eksik alan boş kalsın | Kod | P0-1 | `data/productDetails.ts` |
| 5 | CRI çelişkisi: magnet tablolarında "CRI 80", ana sayfada "CRI > 90" — biri düzeltilsin | Sahip + İçerik | P1-7 | Tek doğru değer |
| 6 | Google İşletme Profili: sahiplik, ad / adres / telefon (aşağıda NAP), kategori, fotoğraf, web sitesi bağlantısı | Sahip | Yerel | Profil doğrulanmış, bilgiler siteyle aynı |
| 7 | Sosyal hesapları doğrula (instagram / facebook / linkedin `asialux`); şirketin değilse `data/site.ts › SOCIAL` düzelt | Sahip (+ Kod) | P2-8 | `sameAs` yalnız gerçek hesaplar |
| 8 | İnce sayfalar için ilk dalga: 3 ray spot (MR 1071, 1081, 1090) + en çok teklif gelen 20 sarkıt / abajur ürününe 80–150 kelimelik özgün metin | İçerik | P1-5 | 23 ürün > 150 kelime özgün |
| 9 | Hakkımızda: masialux ile birebir 7 cümleyi yeniden yaz (TR, sonra EN / AR insan kontrollü) | İçerik | P2-2 | duplicate-content.md listesi boş |

## 31–90 gün — özgünleştirme ve B2B içerik

| # | İş | Kim | Bağlı bulgu | Bitti sayılır |
| --- | --- | --- | --- | --- |
| 10 | Kalıp metni ayır: montaj / güvenlik uyarıları ve garanti → grup başına tek "Montaj, güvenlik ve garanti" sayfası; ürün sayfasında özet + bağlantı. **Özgün ürün metniyle aynı anda yayınlanmalı** | Kod + İçerik | P0-2 | Ürün sayfasında kalıp metin payı < %30 |
| 11 | Öncelikli gruplarda özgün ürün metni: ray spot (39), magnet (15), lineer (13), sıva altı (140; seri bazında) — şablon duplicate-content.md | İçerik | P0-2 | TR birebir kopya oranı < %30 (yeniden ölçüm) |
| 12 | Grup sayfalarına giriş metni + SSS (taslak: keywords.md; önce sıva altı ve magnet, sonra 10 grup) | İçerik (+ Kod: yerleşim) | P1-2 | 12 grup |
| 13 | **DWG / 2D-3D çizim kütüphanesi** sayfası (grup başına çizim listesi, ürüne bağlantı; EN "CAD blocks") | Kod + İçerik | keywords.md | Sayfa yayında, sitemap'te |
| 14 | Asialux markalı datasheet'ler (en azından öncelikli gruplar); sonra `/downloads` noindex kaldırılabilir | Sahip + Tasarım | P1-4 | Masialux adı geçmeyen PDF |
| 15 | Blog: 10 konudan ilk 4'ü (UGR, magnet ray rehberi, sıva altı kesim ölçüleri, acil aydınlatma yönetmeliği); yazar adı / unvanı; gerçek proje fotoğrafı | İçerik | P2-3 | 4 yazı |
| 16 | Blog kapak görsellerini yerel webp'e taşı (LCP 3,7 sn → < 2,5 sn), eski 6 yazıyı güncelle ya da birleştir | Kod + İçerik | P2-3 | Lighthouse mobil LCP < 2,5 sn |
| 17 | Grup adları (EN / AR): "Ray Spot" → "Track Spotlights", "راي سبوت" → "سبوت تراك" vb. (karar sahibin; keywords.md tablo) | Sahip → İçerik | P2-1 | Menü / H1 güncel |
| 18 | x-default kararı: ihracat için `/en` önerilir | Sahip → Kod | P2-4 | hreflang x-default güncel |
| 19 | Referans projeler: 5 proje sayfası (mekân, kullanılan ürün kodları, mimar / müteahhit adı izinle, fotoğraf) — hem içerik hem bağlantı kaynağı | Sahip + İçerik | Otorite | 5 proje sayfası |

## 91–180 gün — ölçek ve otorite

| # | İş | Kim | Bitti sayılır |
| --- | --- | --- | --- |
| 20 | Kalan grupların özgün ürün metni (sarkıt, aplik, dış mekân, sıva üstü, endüstriyel, acil, abajur) | İçerik | 600 ürünün tamamı özgün özetli |
| 21 | EN / AR metinlerin insan kontrolü (önce gruplar + öncelikli 100 ürün); AR'de Körfez terimleri (سبوت مدفون، ضد التوهج) | İçerik (çevirmen) | `docs/translations/review-*.csv` kapanmış |
| 22 | Blog 5–10. konular; her ay 1–2 yazı | İçerik | 10 yazı |
| 23 | Bağlantı kazanımı (aşağıdaki liste) — ayda 2–4 nitelikli bağlantı hedefi | Sahip | 6 ayda 15+ alan adından bağlantı |
| 24 | Görsel sitemap; büyük harfli ürün adresleri için küçük harfe 301 | Kod | P3-4, P3-6 |
| 25 | Search Console verisiyle anahtar kelime listesini yeniden sırala; düşük CTR'li sayfaların başlık / açıklamalarını test et | Sahip + İçerik | Aylık rapor |

## Yerel SEO ve NAP tutarlılığı (sahibin işi)

Sitedeki tek doğru kayıt (footer, iletişim sayfası, Organization yapısal verisi aynı):

```
Asialux
Bereketzade Mahallesi Okçumusa Cd. Yücel İş Merkezi No:13, Karaköy, Beyoğlu / İstanbul 34421
+90 212 244 06 05 · +90 533 781 65 05 (WhatsApp) · bilgi@asialux.com.tr
Pzt–Cum 09:00–18:00 · Cmt 09:00–14:00 · Pazar kapalı
https://www.asialux.com.tr
```

1. **Google İşletme Profili:** Haritada "Asialux Aydınlatma" kaydı var (iletişim sayfasındaki harita bu kayda bağlı).
   Sahipliği doğrulayın (business.google.com); ad, adres, telefon, saatler yukarıdakiyle **harfi harfine** aynı olsun;
   birincil kategori "Aydınlatma mağazası" ya da "Aydınlatma üreticisi" (hangisi gerçekse), ek kategoriler
   "Elektrik malzemeleri toptancısı" vb.; web sitesi alanı `https://www.asialux.com.tr`; ürün grubu fotoğrafları ve
   proje fotoğrafları; ayda 1 gönderi; müşteri yorumu isteyin (proje tesliminden sonra).
2. Aynı NAP ile: Bing Places, Apple Business Connect, Yandex Business; sektör rehberleri (aşağıda).
3. Eski kayıtlar: eski WordPress döneminden kalan dizin kayıtlarında farklı telefon / adres varsa güncelleyin.

## Bağlantı (backlink) fırsatları (sahibin işi)

Öncelik sırasıyla; her biri gerçek bir ilişkiye ya da projeye dayanmalı (ücretli link / link ağı **değil**):

1. **Referans projeler ve müşteriler**: sitede logosu olan markalar (Avec, Bambi, Bluemint, Chamada Hotels,
   Giovanni Gentile, Gratis, Kronotrop) ve diğer projeler — proje sayfası yayımlanınca mimar / müşteriden "aydınlatma:
   Asialux" bağlantısı isteyin.
2. **Mimarlık platformları**: Arkitera (proje / ürün haberleri), Archdaily ve Archello ürün kataloğu (EN; ihracat
   için), Designboom / Dezeen ürün bölümleri (yeni koleksiyon çıkınca), Houzz profesyonel profili.
3. **Sektör dernek ve portalları**: AGİD (Aydınlatma Gereçleri İmalatçıları Derneği), Aydınlatma Türk Milli Komitesi,
   ilgili ihracatçı birlikleri, İTO / TOBB üye rehberi — üyelik varsa profil + web sitesi bağlantısı.
4. **Fuarlar**: katılınan fuarların katılımcı listeleri (ör. aydınlatma ve yapı fuarları) — katılımcı sayfasında
   web sitesi bağlantısı.
5. **Bayi ve distribütörler**: bayilerin sitelerinde "markalarımız / Asialux" bağlantısı; ihracat distribütörlerinin
   (EN / AR) sitelerinde ülke diline uygun sayfaya (`/en`, `/ar`) bağlantı.
6. **Kardeş firma**: masialux.com'dan bağlantı istenirse kararı sahip verir (marka ayrımı ilkesi). Teknik olarak
   zararı yok; kopya içerik çözülmeden fayda sınırlı.
7. **Basın**: yeni koleksiyon / büyük proje için sektör dergilerine (Lighting / iç mimarlık yayınları) bülten.

## Gerçekçi beklenti

| Arama tipi | Örnek | Bugün | Beklenti | Koşul |
| --- | --- | --- | --- | --- |
| **Marka** | "asialux", "asialux aydınlatma" | Muhtemelen 1. sıra (Search Console'da doğrulanmalı) | 2–4 hafta içinde site bağlantıları (sitelinks) ile 1. sıra | GBP doğrulanmış, Organization verisi (PR #5); "masialux" ile karışma Search Console'da izlenmeli |
| **Ürün kodu** | "MR 1001", "md 101 sıva altı spot" | masialux.com aynı kodlar ve aynı metinle önde olmalı | Özgünleştirilen ürünlerde 2–4 ay içinde ilk sayfa (çoğunlukla masialux'un yanında, 2.–5. sıra); kopya kalan ürünlerde görünmezlik sürer | Veri hataları + kalıp metin + özgün özet (eylem 3, 10, 11) |
| **Teknik uzun kuyruk** | "ugr 19 sıva altı spot", "magnet ray sıva altı", "ray spot dwg" | Görünmüyor | 3–6 ayda bir kısmında ilk 10 | Blog + grup SSS + DWG sayfası |
| **Genel baş terimler (TR)** | "ray spot", "sıva altı spot", "lineer aydınlatma" | Görünmüyor | 6 ayda 2.–5. sayfa, 12 ayda ilk sayfa ancak içerik + bağlantı birlikte yürürse; e-ticaret siteleri ve büyük üreticiler kalıcı rakip | Tüm plan + 15+ nitelikli bağlantı |
| **EN ihracat** | "turkish lighting manufacturers", "magnetic track light manufacturer" | Görünmüyor | 6–12 ay | İnsan kontrollü EN, ihracat sayfası, EN platform bağlantıları |
| **AR** | "سبوت تراك", "سبوت مدفون" | Görünmüyor | Rekabet ve kopya riski düşük olduğu için en hızlı fırsat olabilir: 3–6 ay | AR metinlerin insan kontrolü, Körfez terimleri, AR bağlantı (distribütör) |

Ölçüt: aylık Search Console raporu — gösterim, tıklama, dizine eklenen sayfa sayısı (hedef: 3 ayda ürün sayfalarının
en az yarısı "dizine eklendi"), marka dışı sorgu payı.
