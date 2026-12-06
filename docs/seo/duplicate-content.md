# Kopya içerik analizi (2026-12-06)

Soru: asialux.com.tr ürün, kategori ve kurumsal metinleri kardeş firma sitesi masialux.com ile ne kadar aynı, bunun
arama görünürlüğüne riski ne, ne yapılmalı?

## Özet

| Ölçüm | Sonuç |
| --- | --- |
| **TR ürün sayfaları, masialux.com'da birebir geçen metin** | **%77,0** (kelime ağırlıklı; 42 karşılaştırılabilir ürün) |
| TR ürün sayfaları, ürün başına dağılım | 33 / 42 ürün ≥ %70 birebir; 13 ürün ≥ %90 |
| masialux paragraflarının asialux sayfasında birebir bulunma oranı (TR) | %79 |
| **EN ürün sayfaları, masialux EN metniyle birebir** | **%4,5** (asialux EN kendi makine çevirisi, masialux EN ayrı çeviri; anlam aynı) |
| AR ürün sayfaları | masialux'ta Arapça sürüm yok → çapraz alan adı kopyası yok |
| Kategori giriş metinleri, ana sayfa, üretim / nedenler / SSS | %0–2 (özgün, yeni tasarımda yazılmış) |
| Hakkımızda | %45 ortak 5'li kelime dizisi; 18 cümleden 7'si birebir (marka adı değiştirilmiş) |
| Ürün sayfası sözcüklerinin site içi kalıp metin payı (montaj / güvenlik uyarıları, garanti) | ≈ %85 |

**Sonuç:** Türkçe ürün sayfaları içerik olarak masialux.com ürün sayfalarının kopyası. Teknik veri (güç, lümen, IP) ortak
olabilir; sorun, açıklama + uyarı + garanti metinlerinin kelimesi kelimesine aynı olması ve sayfada başka özgün metin
bulunmaması. Google aynı içeriği taşıyan sayfalardan birini "standart" seçip diğerini sonuçlarda göstermez; daha eski,
kaynak görünen ve aynı ürün kodlarını kullanan masialux.com'un seçilmesi **büyük olasılıkla** beklenir (Search Console'da
doğrulanacak: *Sayfa dizine ekleme › "Yinelenen, Google kullanıcıdan farklı bir standart sayfa seçti"* ve
*"Tarandı – şu anda dizine eklenmedi"* satırları).

## Yöntem

- **Örneklem:** masialux.com sitemap'indeki 518 Türkçe ürün adresinden ürün koduyla eşleşen 427'si içinden, kategorilere
  dağıtılmış 51 ürün (sabit tohumlu rastgele seçim): sıva altı 6, dış mekân 6, sarkıt 6, ray spot 5, sıva üstü 5,
  abajur 4, acil 4, aplik 4, magnet 4, endüstriyel 4, lineer 3. Bronz koleksiyonun masialux karşılığı bulunamadı.
- **masialux tarafı:** ürün sayfaları içeriği tarayıcıda JavaScript ile `/api/products/{id}` uç noktasından yüklüyor;
  Google sayfayı render ettiği için bu metni görür. Karşılaştırma bu API'nin TR ve EN alanlarıyla yapıldı (başlık, kısa
  açıklama, ayrıntı metni, mekanik / optik özellikler). İstekler arasında 1,2 sn beklendi.
- **asialux tarafı:** canlı ürün sayfasının sunucu HTML'i (`main`), ekmek kırıntısı, teklif kartı ve "benzer ürünler"
  çıkarılarak.
- **Ölçü:** sayfadaki her metin öğesi (en az 4 kelimelik paragraf, madde, tablo hücresi) normalize edildi (küçük harf,
  noktalama yok, "Masialux"/"Asialux" → aynı belirteç) ve masialux metninde **birebir** geçip geçmediğine bakıldı; oran
  kelime sayısıyla ağırlıklandırıldı. İkinci ölçü olarak 5'li kelime dizisi (shingle) örtüşmesi hesaplandı (TR ≈ %80).
- **Dışarıda kalanlar (9 ürün):** asialux sayfası çok ince olanlar (MS 916, MS 159, MR 1090: 4–6 kelime ürün metni) ve
  masialux API'sinde ayrıntı metni boş olanlar (acil aydınlatma 4 ürün, MJ 100, MJ 106). Bunlar "kopya yok" değil,
  "karşılaştırılacak metin yok" demek.

### Kategoriye göre (TR, birebir kelime oranı)

| Grup | Oran | Not |
| --- | --- | --- |
| Sarkıt | %98 | |
| Abajur / lambader | %98 | |
| Magnet | %94 | |
| Ray spot | %87 | |
| Sıva altı | %85 | |
| Sıva üstü | %80 | |
| Lineer | %71 | |
| Endüstriyel | %55 | 2 ürün; LED bar metni kısmen farklı |
| Dış mekân | %40 | Uyarılar aynı; alt başlık şablondan geliyor (aşağıda "veri hatası") |
| Aplik | %33 | Açıklama asialux'ta yeniden yazılmış, uyarılar aynı |

## Bulguya eşlik eden veri hataları (kopya analizinde ortaya çıktı)

Ürün kaydı olmayan ürünlerde detay verisi "şablon" bir üründen dolduruluyor (`data/productDetails.ts › getProductDetail`).
Sonuç olarak:

- **25 ürün (3 dilde 75 sayfa)** alt başlıkta ve açıklamada **başka bir ürünün kodunu ve değerlerini** gösteriyor. Örnek:
  MD 126 sayfası "MİNİA Serisi … MD 010 | 3 W", 170 lm diyor; masialux kaydında MD 126 Liva serisi 8 W, 820 lm.
  Aynı durum: MD 151-1…6, MD 164-55, MD 165-55, MD 170, MD 171, MD 603, MD 1002, MD 1003 (MD 010 verisi);
  MR 1021-100 ve MR 1070 (MR 1001 verisi); MR 1020-60 (MR 1010-60); MS 630, MS 650, MS 702 (MS 700-70);
  MD 121-2-60 (MD 122-2-60); MD 601-1-100 (MD 160-1-100); MS 620, MS 621 (MS 619); MS 912 (MS 151).
- **Dış mekân: 74 üründen 68'inin alt başlığı "Çift Yönlü Duvar Aplik"** — lambader, bahçe ve kazıklı çim ürünlerinde de.
- Örneklemde güç değeri farkları: MS 700-90 (asialux 12 W / masialux 20 W), MS 619 (33 W / 32 W), MD 126 (3 W / 8 W).

Bunlar B2B alıcı için yanlış teknik bilgi demek; SEO'dan önce düzeltilmeli (bkz. action-plan.md, ilk 30 gün).

## Risk değerlendirmesi

| Risk | Olasılık | Etki |
| --- | --- | --- |
| TR ürün sayfalarının "yinelenen" sayılıp sonuçlarda masialux'un gösterilmesi | Yüksek | Ürün kodu aramalarında ("MR 1001", "md 101 sıva altı") asialux görünmez ya da masialux'un altında kalır |
| Site geneli kalite sinyali: 600 ürün × 3 dil sayfanın büyük kısmı kopya / kalıp / ince | Orta | Kategori ve blog sayfalarının sıralaması da dolaylı olarak etkilenebilir (Google'ın yararlı içerik değerlendirmesi site düzeyinde de çalışır) |
| Manuel işlem (spam cezası) | Düşük | Kardeş firma, izinli içerik; yalnız kopya içerik ceza sebebi değildir, görünürlük kaybı sebebidir |
| EN sayfaları | Orta | Kelime kopyası yok ama anlam aynı ve makine çevirisi; "düşük katma değer" riski |
| AR sayfaları | Düşük (kopya açısından) | masialux'ta Arapça yok → Arapça aramada rakipsiz alan; ama çeviri kalitesi insan kontrolsüz |

## Çözüm seçenekleri

| Seçenek | Artısı | Eksisi | Öneri |
| --- | --- | --- | --- |
| **1. Özgünleştirme** (ürün başına 80–150 kelimelik özgün açıklama; uyarı / garanti metnini tek sayfaya taşıma) | Sayfalar kendi başına sıralanabilir; asialux markası kendi içeriğiyle güçlenir | İçerik emeği (600 ürün); kademeli yapılmalı | **Evet, öncelikli** |
| 2. Çapraz alan adı canonical (asialux ürün → masialux ürün) | Kopya sinyali tamamen temizlenir | asialux ürün sayfaları Google'dan çıkar, trafik ve teklif talepleri masialux'a gider; "Masialux adı görünmez" ilkesiyle çelişir (kaynak kodda hedef adres görünür) | Hayır (yalnız asialux'un hiç yatırım yapmayacağı ürünler için düşünülebilir) |
| 3. Ürün sayfalarına `noindex` | Kopya riski kalkar | Ürün kodu ve uzun kuyruk trafiği tamamen kaybolur; kategori sayfaları da zayıflar | Hayır |
| 4. Hiçbir şey yapmamak | Emek yok | Google ürün aramalarında büyük olasılıkla masialux'u seçer | Hayır |
| 5. Masialux tarafında farklılaştırma (onların metnini değiştirmek) | İki marka da özgünleşir | asialux'un kontrolünde değil | Kardeş firmayla konuşulabilir; tek başına yetmez |

### Önerilen sıra

1. **Veri hatalarını düzelt** (25 ürün + dış mekân alt başlıkları) — kopya değil, doğruluk sorunu; ilk iş.
2. **Kalıp metni ayır** (kod işi): montaj / güvenlik uyarıları ve garanti şartları her üründe ~400 kelime ve masialux'la
   aynı. Bunları grup başına tek bir "Montaj, güvenlik ve garanti" sayfasına taşı; ürün sayfasında 1 cümle + bağlantı
   kalsın. Bu tek adım ürün sayfasındaki kopya kelime oranını tahminen %77'den %20–30'a indirir (teknik tablo ortak kalır).
   Ön koşul: ürün sayfasında yerine konacak özgün metin (aksi hâlde sayfa ince kalır) → 3. adımla birlikte yayınlanmalı.
3. **Özgün ürün metni** (içerik işi), öncelik sırası:
   1. İnce sayfalar (74 ürün: 66 sarkıt, 5 abajur, 3 ray spot) — şu an neredeyse boş.
   2. Satış önceliği yüksek gruplar: ray spot, magnet, sıva altı, lineer (B2B proje ürünleri; kod aramaları burada).
   3. Diğer gruplar.
   Şablon (ürün başına): ne için (mekân / uygulama), optik ve ışık (huzme, CRI, UGR, renk sıcaklıkları — yalnız doğrulanmış
   değerler), montaj (kesim ölçüsü, ray tipi), proje notu (DALI / dim seçeneği, RAL), dokümanlar. Seri bazında bir kez
   yazılıp üründe değişen değerlerle tamamlanabilir; aynı seri içinde birebir tekrar etmemeli.
4. **Hakkımızda**: 7 birebir cümle yeniden yazılmalı (aşağıda liste).
5. **EN / AR**: özgünleştirilen TR metin insan kontrollü çevrilmeli; makine çevirisi yalnız geçici.

### Hakkımızda: masialux.com/hakkimizda ile birebir aynı cümleler

`messages/*.json › aboutPage` içinde, marka adı dışında birebir:

- storyP2: "Bu yaklaşım yalnızca aydınlatma değil; mekânın ruhuna dokunan, yaşam alanlarını dönüştüren ışık deneyimleri yaratır."
- qualityIntro: "… için kalite, yalnızca bir standart değil; ışığın, tasarımın ve mühendisliğin mükemmel bir dengede buluştuğu …"
- qualityP1: "Zamana gösterilen özen ve kaliteye olan bağlılık, üretim politikamızın temelini oluşturur."
- qualityP1: "Kalite, AR-GE aşamasında başlayan bir yolculuktur ve bu yolculuk ürün montajına kadar süren titiz bir denetim …"
- qualityP1: "Kullandığımız her malzeme, yalnızca estetik ve dayanıklılık açısından değil; insan sağlığına ve doğaya duyarlı …"
- qualityP2: "… aydınlatmayı yalnızca bir teknik unsur olarak değil, mekânın ruhunu şekillendiren bir sanat formu olarak …"
- productionP1: "Hedefimiz, yalnızca ürün üretmek değil; ışığın kalitesini, estetiğini ve verimliliğini ileri teknolojiyle birleştir…"

## Teknik not: indirilebilir dokümanlar

Ürün sayfalarındaki 872 indirme bağlantısı (452 PDF, 420 ZIP; örneklem 60/60 çalışıyor) `/downloads/…` adresinden
masialux.com'a proxy'leniyor. Datasheet PDF'lerinde "Design by Masialux" ve "www.masialux.com" yazıyor; aynı dosyalar
masialux.com'da da yayında. Bu PR ile `/downloads/*` yanıtlarına `X-Robots-Tag: noindex, nofollow` eklendi
(indirme çalışır, arama sonuçlarında asialux adresiyle Masialux markalı PDF görünmez). Kalıcı çözüm: Asialux markalı
datasheet'ler (içerik / tasarım işi).

## Tekrar üretmek

Betikler bu raporla birlikte saklanmadı (geçici çalışma alanı). Yöntem yukarıda; yeniden ölçüm için aynı 51 ürünle
`/api/products/{id}` (masialux) ve canlı asialux sayfası karşılaştırılır. Özgünleştirme ilerledikçe 3 ayda bir
ölçülmesi önerilir; hedef TR birebir oranı < %30.
