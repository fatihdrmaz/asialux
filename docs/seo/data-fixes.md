# Ürün verisi düzeltmeleri (2026-12-06)

Kaynak: SEO denetimi P0-1 ([audit.md](audit.md)). Kural: doğru değer **ürünün kendi kaynağından** alındı; kaynağı
bulunamayan alan **boş bırakıldı** (uydurulmadı) ve aşağıda ayrıca listelendi. Sahip kararı: Asialux ürünlerinde CRI > 90.

## Özet

| | Önce | Sonra |
| --- | --- | --- |
| Başka ürünün kodunu gösteren ürün (ad, alt başlık, açıklama, teknik değer, **indirme dosyası**) | **97 ürün** (3 dilde 2.007 alan) | **0** |
| "CRI 80" yazan ürün | 15 (magnet; 18 kayıt, 3 dilde 45 satır) | **0** |
| Dış mekânda adıyla çelişen tip (lambader / bahçe ürününde "duvar aplik") | 29 ürün | **0** |
| Dış mekânda "Çift Yönlü Duvar Aplik" ibaresi | 70 / 73 ürün | 11 (Moss / Jiwa serisi; ifade bu ürünlerin **kendi** kaydından geliyor, dokunulmadı) |

Düzeltilen ürün: **110** (3 dilde 330 sayfa): dış mekân 59, magnet 15, sıva altı 15, endüstriyel 12, ray spot 3,
sıva üstü 3, lineer 2, sarkıt 1. Alan bazında değişiklik (TR): alt başlık 96, teknik değerler 96, açıklama 94,
indirmeler 94, gövde rengi 84, kullanım alanları 74, özellikler 73, ışık rengi 72, başka üründen gelen uyarı / garanti
metni 13, ad 1. EN / AR aynı veriden üretildiği için aynı düzeltmeleri aldı; yeni TR metinlerin 57 satırı makine çevirisi
katmanına eklendi (`data/translations`, `docs/translations/review-*.csv`, durum `machine`).

Denetim: `npx tsx scripts/product-data-check.ts` → `otherCode 0, cri80 0, outdoorType 0` (hata varsa çıkış kodu 1).
Önce / sonra dökümü: `npx tsx scripts/product-detail-dump.ts <dosya.json>`.

## Neden oluyordu (kod)

`data/productDetails.ts › getProductDetail`:

1. **Şablon devralma**: kaydı olmayan sıva altı ürünü MD 010'un, sıva üstü ürünü MS 700-70'in, dış mekân ürünü
   MO 110'un **tüm** detayını alıyordu (alt başlık, açıklama, teknik değer, renk, **datasheet / çizim dosyaları**).
   Artık şablondan yalnız genel metin (montaj / güvenlik uyarıları, garanti) gelir (`genericOnly`).
2. **Yanlış takma adlar** kaldırıldı: MD 121-2-60 → MD 122-2-60, MS 620 / MS 621 → MS 619, MRM 300-60 → MRM 109.
3. **Elle kopyalanmış kayıtlar**: MR 1021-100 ve MR 1070, MR 1001'in metnini ve değerlerini taşıyordu; MS 912 MS 151'in
   alt başlığını; 12 endüstriyel ürün (MK, MO 100/101 etanj, MPS, MYT) MJ 100'ün kazınmış kaydını (polikarbon etanj
   metni + MJ 100 datasheet'i) taşıyordu.
4. Kaynaklı yeni kayıtlarda `sourceRef` alanı kaynağı belgeler (`data/productDetailsScraped.json`).

## Kaynaklar

- **Ürünün kendi kaynak kaydı**: kardeş firmanın ürün veritabanındaki aynı kodlu kayıt (ürün API'si; kısa açıklama,
  güç / ışık akısı / kesim ölçüsü tablosu, IP, ışık açısı, mekanik / optik özellikler, gövde ve ışık rengi, kullanım
  alanları). Aile ürünlerinde (ör. MD 126 = MD 126-118 / -100 / -85) varyantların değerleri birlikte verildi.
  Markalı alt başlıklarda marka adı Asialux.
- **Ürünün kendi datasheet'i** (`/downloads/<kod>/Datasheet-<kod>.pdf`): MS 620, MS 621 (kaynak veritabanında yok),
  MR 1020-60 (alt başlık).
- Kaynak kayıt adresleri tabloda "kaynak kayıt #id" olarak verildi (`/api/products/<id>`).

## CRI (sahip kararı)

Magnet grubundaki 18 kazınmış kayıtta "CRI: 80" → **"CRI: > 90"** (3 dil; değer dilden bağımsız). Sitede 14 ürün
etkilendi: MRM 100, 101, 102-1…5, 103-3, 103-4, 104, 105, 106, 107, 109. 15. ürün MRM 300-60 "CRI 80"u MRM 109'un
kaydından alıyordu; o takma ad kaldırıldığı için artık CRI satırı yok (boş bırakılanlar). Başka grupta "CRI 80" yoktu.
**Not:** ürün datasheet'leri (ör. MS 619, MR 1020-60) CRI için "80 / 90" seçeneği gösteriyor; sitede tek değer
"> 90" yazıyor. Datasheet'ler güncellenmedikçe bu fark sürer.

## Boş bırakılanlar (kaynak bulunamadı)

| Ürün | Boş alan | Neden |
| --- | --- | --- |
| MK 200, MK 300, MK 400 (sensörlü), MO 100-60, MO 100-120, MO 101-60, MO 101-120 (etanj), MPS 300-30, MYT 100, MYT 101, MYT 102, MYT 103 (yüksek tavan) | Alt başlık, açıklama, özellik, teknik değer, renk, kullanım alanı, indirme, uyarı / garanti | Kaynak veritabanında bu kodlar yok, `/downloads` altında kendi datasheet'leri yok. Önceki içerik MJ 100'ündü. Sayfada ad ve görsel kalıyor |
| MRM 300-60 | Tümü (ad ve görsel dışında) | Kaynakta MRM 300-60 yok (MRM 3001 bir trimless ray, farklı ürün); önceki veri MRM 109'undu |
| MS 912 | Alt başlık | Önceki alt başlık MS 151'indi; kendi kaynağı yok |
| Kaynaklı 81 kaydın 78'i | İndirmeler | `/downloads` altında kendi dosyası yok (yalnız MD 121-2-60, MS 620, MS 621 bulundu). Önceki bağlantılar MD 010 / MS 700-70 / MO 110 / MS 619 dosyalarıydı. Kaynak veritabanında bazı ürünlerin datasheet eki var; sitede proxy yolu yok (ayrı iş) |
| Kaynaklı 81 kayıt | Açıklama | Kaynakta ayrı uzun açıklama yok; önceki metin şablondan / başka üründen geliyordu |
| MO 209, 209-1, 210, 210-1, 211, 212, 213, 214, 220 | Güç / ışık akısı | Kaynakta boş (duylu ürünler: G9) |
| MO 248, 248-2, 248-3, 249-1…3, 250-1…3 | Güç / ışık akısı, özellik, ışık rengi | Kaynak kaydında boş |

## Sahip kararı bekleyenler

| Konu | Durum |
| --- | --- |
| **MD 601-1-100** | **Çözüldü (sahip kararı 2026-12-06):** ürün kaldırıldı, tr / en / ar adresleri MD 160-1-100'e 301, sitemap'ten çıktı |
| **MPS 300-30** | **Çözüldü (sahip kararı 2026-12-06):** ürün kaldırıldı, tr / en / ar adresleri MP 300-30'a 301, sitemap'ten çıktı |
| MO 248 ↔ kaynak MO 248-1 | Kaynakta MO 248-1 / -2 / -3 var; sitede MO 248, MO 248-2, MO 248-3. MO 248, MO 248-1'in kaydından dolduruldu (alt başlık, IP, renk aynı aile) |
| MO 248 / 249 / 250 adı | Katalog adı "DIŞ MEKAN LAMBADER", kaynak "Dış Mekan Bahçe Armatür". Alt başlık kaynağa göre; ad değişmedi |
| MO 227 | Sitede 7,5 W; kaynak kayıtta 4,5 W ve 7,5 W iki satır var (dış mekân güç değerleri `detailMap`'te, bu işte değiştirilmedi) |
| MO 131 | Sitede "Voltaj: 22 V" (kaynak kayıtta da 22); büyük olasılıkla 220 V yazım hatası, doğrulanmadan değiştirilmedi |

## Değişiklik listesi (TR; EN / AR aynı veriden)

Kısaltma: "—" boş. İndirmelerde `/downloads/` öneki atıldı.

| Ürün | Alan | Eski | Yeni | Kaynak |
| --- | --- | --- | --- | --- |
| MK 200 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 200 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 300 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MK 400 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-120 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 100-60 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-120 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MO 101-60 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MPS 300-30 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 100 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 101 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 102 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Alt başlık | POLİKARBON etanj armatür ; | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Açıklama | Asialux Polikarbon Etanj Armatür | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Gövde rengi | Siyah, Beyaz, RAL | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Işık rengi | 2700, 3000, 4000, 6500 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Kullanım alanları | Fabrikalar, Otoparklar, Tüneller, Garajlar, Şantiye Alanları, Depolar, Nemli ve Tozlu Dış Ortamlar | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | İndirmeler | MJ100/Datasheet-MJ100.pdf | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MYT 103 | Uyarı / garanti metni | başka ürünün kaydından | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MS 620 | Alt başlık | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 619 \| 33 W | Asialux Nora Serisi Sıva Üstü Lineer Armatür MS 620 \| 32W | /downloads/MS620/Datasheet-MS620.pdf |
| MS 620 | Açıklama | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 619 | — | /downloads/MS620/Datasheet-MS620.pdf |
| MS 620 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 33W; Lümen: 2750 lm | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 32W; Lümen: 2517 lm; IP Koruma Sınıfı: IP20; Işık Kaynağı: Mid Power LED; Uzunluk: 1000 mm | /downloads/MS620/Datasheet-MS620.pdf |
| MS 620 | Özellikler | Gövde: Metal sıvama gövde; Uygulama Şekli: Elektronik balast ile; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü Sarkıt ve Lineer | Gövde: Alüminyum enjeksiyon gövde; Reflektör Tipi: Mat ve opal pleksiglas seçenekleri; Uygulama Şekli: Elektronik balast ile; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü | /downloads/MS620/Datasheet-MS620.pdf |
| MS 620 | Kullanım alanları | Dekorasyon, Süpermarketler, Mağazalar, Evler | — | /downloads/MS620/Datasheet-MS620.pdf |
| MS 620 | İndirmeler | MS619/Datasheet-MS619.pdf | MS620/Datasheet-MS620.pdf; MS620/Montajklavuz-MS620.pdf; MS620/2D-MS620.zip; MS620/3D-MS620.zip | /downloads/MS620/Datasheet-MS620.pdf |
| MS 621 | Alt başlık | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 619 \| 33 W | Asialux Nora Serisi Sıva Üstü Lineer Armatür MS 621 \| 32W | /downloads/MS621/Datasheet-MS621.pdf |
| MS 621 | Açıklama | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 619 | — | /downloads/MS621/Datasheet-MS621.pdf |
| MS 621 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 33W; Lümen: 2750 lm | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 32W; Lümen: 2450 lm; IP Koruma Sınıfı: IP20; Işık Kaynağı: Mid Power LED; Uzunluk: 1000 mm | /downloads/MS621/Datasheet-MS621.pdf |
| MS 621 | Özellikler | Gövde: Metal sıvama gövde; Uygulama Şekli: Elektronik balast ile; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü Sarkıt ve Lineer | Gövde: Alüminyum enjeksiyon gövde; Reflektör Tipi: Mat ve opal pleksiglas seçenekleri; Uygulama Şekli: Elektronik balast ile; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü | /downloads/MS621/Datasheet-MS621.pdf |
| MS 621 | Kullanım alanları | Dekorasyon, Süpermarketler, Mağazalar, Evler | — | /downloads/MS621/Datasheet-MS621.pdf |
| MS 621 | İndirmeler | MS619/Datasheet-MS619.pdf | MS621/Datasheet-MS621.pdf; MS621/Montajklavuz-MS621.pdf; MS621/2D-MS621.zip; MS621/3D-MS621.zip | /downloads/MS621/Datasheet-MS621.pdf |
| MRM 100 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12W; Işık Akısı: 957 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12W; Işık Akısı: 957 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 101 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 10 W; Işık Akısı: 656 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 10 W; Işık Akısı: 656 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 102-1 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 5 W; Işık Akısı: 162 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 5 W; Işık Akısı: 162 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 102-2 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 8,5 W; Lümen: 303 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 8,5 W; Lümen: 303 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 102-3 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 13,5 W; Lümen: 475 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 13,5 W; Lümen: 475 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 102-4 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 17 W; Lümen: 648 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 17 W; Lümen: 648 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 102-5 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 24 W; Lümen: 954 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 24 W; Lümen: 954 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 103-3 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 25 W; Lümen: 2248 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 25 W; Lümen: 2248 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 103-4 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 32 W; Lümen: 3008 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 32 W; Lümen: 3008 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 104 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 9 W; Işık Akısı: 282 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 9 W; Işık Akısı: 282 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 105 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 9 W; Işık Akısı: 709 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 9 W; Işık Akısı: 709 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 106 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12 W; Işık Akısı: 1057 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12 W; Işık Akısı: 1057 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 107 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12 W; Lümen: 1057 lm; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 12 W; Lümen: 1057 lm; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 109 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 4,5 W; CRI: 80 | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 4,5 W; CRI: > 90 | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Alt başlık | MAGNET Ray Sarkıtınızı; | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Açıklama | Asialux Magnet Ray Sarkıt Armatür | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Teknik değerler | IP  Koruma Sınıfı: IP 20; Gerilim: 48 V DC; Aktif Güç: 4,5 W; CRI: 80 | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Özellikler | Gövde: Metal gövde; Reflektör Derecesi: 15 °- 30 ° – 45 ° – 60 °; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Manyetik Ray Sarkıt | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Gövde rengi | Siyah, Beyaz, RAL | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Işık rengi | 2700, 3000, 4000, 6500 | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Kullanım alanları | Dekorasyon, Süpermarketler, Mağazalar, Evler | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | İndirmeler | MRM109/Datasheet-MRM109.pdf; MRM109/2D-MRM109.zip; MRM109/3D-MRM109.zip | — | Sahip kararı (2026-12-06): CRI > 90 |
| MRM 300-60 | Uyarı / garanti metni | başka ürünün kaydından | — | Sahip kararı (2026-12-06): CRI > 90 |
| MO 201 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 201 | Asialux Dorika Serisi Dış Mekan Armatür MO 201 \| 5W | kaynak kayıt #309 |
| MO 201 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 201 | — | kaynak kayıt #309 |
| MO 201 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 380 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 380 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #309 |
| MO 201 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #309 |
| MO 201 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #309 |
| MO 201 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #309 |
| MO 201 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #309 |
| MO 201 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #309 |
| MO 202 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 202 | Asialux Dorika Serisi Dış Mekan Armatür MO 202 \| 8W | kaynak kayıt #310 |
| MO 202 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 202 | — | kaynak kayıt #310 |
| MO 202 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 480 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 480 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #310 |
| MO 202 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #310 |
| MO 202 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #310 |
| MO 202 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #310 |
| MO 202 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #310 |
| MO 202 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #310 |
| MO 203 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 203 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 203 | kaynak kayıt #464 |
| MO 203 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 203 | — | kaynak kayıt #464 |
| MO 203 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #464 |
| MO 203 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #464 |
| MO 203 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #464 |
| MO 203 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #464 |
| MO 203 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #464 |
| MO 203 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #464 |
| MO 204 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 204 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 204 | kaynak kayıt #465 |
| MO 204 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 204 | — | kaynak kayıt #465 |
| MO 204 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 2 x 3 W; Işık Akısı: 480 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 2 x 3 W; Işık Akısı: 480 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #465 |
| MO 204 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #465 |
| MO 204 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #465 |
| MO 204 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #465 |
| MO 204 | Kullanım alanları | — | Dekorasyon, Süpermarketler, Mağazalar, Evler | kaynak kayıt #465 |
| MO 204 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #465 |
| MO 204-1 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 204-1 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 204-1 | kaynak kayıt #519 |
| MO 204-1 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 204-1 | — | kaynak kayıt #519 |
| MO 204-1 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 4 W; Işık Akısı: 320 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 4 W; Işık Akısı: 320 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #519 |
| MO 204-1 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #519 |
| MO 204-1 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #519 |
| MO 204-1 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #519 |
| MO 204-1 | Kullanım alanları | — | Dekorasyon, Süpermarketler, Mağazalar, Evler | kaynak kayıt #519 |
| MO 204-1 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #519 |
| MO 205 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 205 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 205 | kaynak kayıt #466 |
| MO 205 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 205 | — | kaynak kayıt #466 |
| MO 205 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 800 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 800 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #466 |
| MO 205 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam | kaynak kayıt #466 |
| MO 205 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #466 |
| MO 205 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #466 |
| MO 205 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #466 |
| MO 205 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #466 |
| MO 206 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 206 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 206 | kaynak kayıt #467 |
| MO 206 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 206 | — | kaynak kayıt #467 |
| MO 206 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 280 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 280 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #467 |
| MO 206 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #467 |
| MO 206 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #467 |
| MO 206 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #467 |
| MO 206 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #467 |
| MO 206 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #467 |
| MO 207 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 207 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 207 | kaynak kayıt #468 |
| MO 207 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 207 | — | kaynak kayıt #468 |
| MO 207 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 500 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 500 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #468 |
| MO 207 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #468 |
| MO 207 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #468 |
| MO 207 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #468 |
| MO 207 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #468 |
| MO 207 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #468 |
| MO 208 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 208 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 208 | kaynak kayıt #469 |
| MO 208 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 208 | — | kaynak kayıt #469 |
| MO 208 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 340 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 340 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #469 |
| MO 208 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #469 |
| MO 208 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #469 |
| MO 208 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #469 |
| MO 208 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #469 |
| MO 208 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #469 |
| MO 209 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 209 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 209 | kaynak kayıt #470 |
| MO 209 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 209 | — | kaynak kayıt #470 |
| MO 209 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #470 |
| MO 209 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #470 |
| MO 209 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #470 |
| MO 209 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #470 |
| MO 209 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #470 |
| MO 209 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #470 |
| MO 209-1 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 209-1 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 209-1 | kaynak kayıt #471 |
| MO 209-1 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 209-1 | — | kaynak kayıt #471 |
| MO 209-1 | Teknik değerler | — | IP Koruma Sınıfı: IP54; Duy Tipi: G9 | kaynak kayıt #471 |
| MO 209-1 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #471 |
| MO 209-1 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #471 |
| MO 209-1 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #471 |
| MO 209-1 | Kullanım alanları | — | Dekorasyon, Süpermarketler, Mağazalar, Evler | kaynak kayıt #471 |
| MO 209-1 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #471 |
| MO 210 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 210 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 210 | kaynak kayıt #472 |
| MO 210 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 210 | — | kaynak kayıt #472 |
| MO 210 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: 2 x G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: 2 x G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #472 |
| MO 210 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #472 |
| MO 210 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #472 |
| MO 210 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #472 |
| MO 210 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #472 |
| MO 210 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #472 |
| MO 210-1 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 210-1 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 210-1 | kaynak kayıt #520 |
| MO 210-1 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 210-1 | — | kaynak kayıt #520 |
| MO 210-1 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: 2 x G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: 2 x G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #520 |
| MO 210-1 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #520 |
| MO 210-1 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #520 |
| MO 210-1 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #520 |
| MO 210-1 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #520 |
| MO 210-1 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #520 |
| MO 211 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 211 | Asialux Dorika Serisi Dış Mekan Armatür \| MO 211 | kaynak kayıt #473 |
| MO 211 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 211 | — | kaynak kayıt #473 |
| MO 211 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #473 |
| MO 211 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Opal Cam | kaynak kayıt #473 |
| MO 211 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #473 |
| MO 211 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #473 |
| MO 211 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #473 |
| MO 211 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #473 |
| MO 212 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 212 | Asialux Dorika Serisi Dış Mekan Armatür MO 212 | kaynak kayıt #474 |
| MO 212 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 212 | — | kaynak kayıt #474 |
| MO 212 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #474 |
| MO 212 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Opal Cam | kaynak kayıt #474 |
| MO 212 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #474 |
| MO 212 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #474 |
| MO 212 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #474 |
| MO 212 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #474 |
| MO 213 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 213 | Asialux Dorika Serisi Dış Mekan Armatür MO 213 | kaynak kayıt #475 |
| MO 213 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 213 | — | kaynak kayıt #475 |
| MO 213 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #475 |
| MO 213 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Opal Cam | kaynak kayıt #475 |
| MO 213 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #475 |
| MO 213 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #475 |
| MO 213 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #475 |
| MO 213 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #475 |
| MO 214 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 214 | Asialux Dorika Serisi Dış Mekan Armatür MO 214 | kaynak kayıt #476 |
| MO 214 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 214 | — | kaynak kayıt #476 |
| MO 214 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9 | Voltaj: 220 V; Frekans: 50 Hz; Duy: G9; IP Koruma Sınıfı: IP54 | kaynak kayıt #476 |
| MO 214 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Opal Cam | kaynak kayıt #476 |
| MO 214 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #476 |
| MO 214 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #476 |
| MO 214 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #476 |
| MO 214 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #476 |
| MO 215 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 215 | Asialux Dorika Serisi Dış Mekan Armatür \| MO 215 | kaynak kayıt #477 |
| MO 215 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 215 | — | kaynak kayıt #477 |
| MO 215 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 600 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 600 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #477 |
| MO 215 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #477 |
| MO 215 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #477 |
| MO 215 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #477 |
| MO 215 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #477 |
| MO 215 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #477 |
| MO 216 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 216 | Asialux Dorika Serisi Dış Mekan Armatür MO 216 | kaynak kayıt #478 |
| MO 216 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 216 | — | kaynak kayıt #478 |
| MO 216 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 300 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 300 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #478 |
| MO 216 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #478 |
| MO 216 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #478 |
| MO 216 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #478 |
| MO 216 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #478 |
| MO 216 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #478 |
| MO 217 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 217 | Asialux Dorika Serisi Dış Mekan Armatür MO 217 | kaynak kayıt #479 |
| MO 217 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 217 | — | kaynak kayıt #479 |
| MO 217 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 580 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 580 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #479 |
| MO 217 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #479 |
| MO 217 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #479 |
| MO 217 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #479 |
| MO 217 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #479 |
| MO 217 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #479 |
| MO 218 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 218 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 218 | kaynak kayıt #480 |
| MO 218 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 218 | — | kaynak kayıt #480 |
| MO 218 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 480 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 480 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #480 |
| MO 218 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #480 |
| MO 218 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #480 |
| MO 218 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #480 |
| MO 218 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #480 |
| MO 218 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #480 |
| MO 219 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 219 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 219 | kaynak kayıt #481 |
| MO 219 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 219 | — | kaynak kayıt #481 |
| MO 219 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #481 |
| MO 219 | Özellikler | — | Gövde: Alüminyum Gövde | kaynak kayıt #481 |
| MO 219 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #481 |
| MO 219 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #481 |
| MO 219 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #481 |
| MO 219 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #481 |
| MO 220 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 220 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 220 | kaynak kayıt #482 |
| MO 220 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 220 | — | kaynak kayıt #482 |
| MO 220 | Teknik değerler | — | IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #482 |
| MO 220 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #482 |
| MO 220 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #482 |
| MO 220 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #482 |
| MO 220 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #482 |
| MO 220 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #482 |
| MO 221 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 221 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 221 | kaynak kayıt #483 |
| MO 221 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 221 | — | kaynak kayıt #483 |
| MO 221 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #483 |
| MO 221 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #483 |
| MO 221 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #483 |
| MO 221 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #483 |
| MO 221 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #483 |
| MO 221 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #483 |
| MO 222 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 222 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 222 | kaynak kayıt #484 |
| MO 222 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 222 | — | kaynak kayıt #484 |
| MO 222 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 4 W; Işık Akısı: 240 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 4 W; Işık Akısı: 240 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #484 |
| MO 222 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #484 |
| MO 222 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #484 |
| MO 222 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #484 |
| MO 222 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #484 |
| MO 222 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #484 |
| MO 223 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 223 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 223 | kaynak kayıt #485 |
| MO 223 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 223 | — | kaynak kayıt #485 |
| MO 223 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 760 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 760 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #485 |
| MO 223 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #485 |
| MO 223 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #485 |
| MO 223 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #485 |
| MO 223 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #485 |
| MO 223 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #485 |
| MO 224 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 224 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 224 | kaynak kayıt #486 |
| MO 224 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 224 | — | kaynak kayıt #486 |
| MO 224 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 2 x 4 W; Işık Akısı: 420 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 2 x 4 W; Işık Akısı: 420 lm; Işık Kaynağı: COB LED | kaynak kayıt #486 |
| MO 224 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #486 |
| MO 224 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #486 |
| MO 224 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #486 |
| MO 224 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #486 |
| MO 224 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #486 |
| MO 225 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 225 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 225 | kaynak kayıt #487 |
| MO 225 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 225 | — | kaynak kayıt #487 |
| MO 225 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 700 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 700 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #487 |
| MO 225 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #487 |
| MO 225 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #487 |
| MO 225 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #487 |
| MO 225 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #487 |
| MO 225 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #487 |
| MO 226 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 226 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 226 | kaynak kayıt #488 |
| MO 226 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 226 | — | kaynak kayıt #488 |
| MO 226 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 7.5 W; Işık Akısı: 430 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 7.5 W; Işık Akısı: 430 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #488 |
| MO 226 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #488 |
| MO 226 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #488 |
| MO 226 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #488 |
| MO 226 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #488 |
| MO 226 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #488 |
| MO 227 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 227 | Asialux Dorika Serisi Dış Mekan Aplik Armatür \| MO 227 | kaynak kayıt #489 |
| MO 227 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 227 | — | kaynak kayıt #489 |
| MO 227 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 7.5 W; Işık Akısı: 385 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 7.5 W; Işık Akısı: 385 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #489 |
| MO 227 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #489 |
| MO 227 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #489 |
| MO 227 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #489 |
| MO 227 | Kullanım alanları | — | Balkonlar ve verandalar, Bahçe ve teraslar, Giriş kapıları, Dekorasyon, Mağazalar, Evler | kaynak kayıt #489 |
| MO 227 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #489 |
| MO 228 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 228 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 228 | kaynak kayıt #490 |
| MO 228 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 228 | — | kaynak kayıt #490 |
| MO 228 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 24 W; Işık Akısı: 1200 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 24 W; Işık Akısı: 1200 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: COB LED | kaynak kayıt #490 |
| MO 228 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #490 |
| MO 228 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #490 |
| MO 228 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #490 |
| MO 228 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #490 |
| MO 228 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #490 |
| MO 229 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 229 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 229 | kaynak kayıt #491 |
| MO 229 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 229 | — | kaynak kayıt #491 |
| MO 229 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #491 |
| MO 229 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #491 |
| MO 229 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #491 |
| MO 229 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #491 |
| MO 229 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #491 |
| MO 229 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #491 |
| MO 230 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 230 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 230 | kaynak kayıt #492 |
| MO 230 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 230 | — | kaynak kayıt #492 |
| MO 230 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #492 |
| MO 230 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #492 |
| MO 230 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #492 |
| MO 230 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #492 |
| MO 230 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #492 |
| MO 230 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #492 |
| MO 231 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 231 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 231 | kaynak kayıt #493 |
| MO 231 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 231 | — | kaynak kayıt #493 |
| MO 231 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 180 lm; Koruma Sınıfı: IP54 | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 180 lm; Koruma Sınıfı: IP54; IP Koruma Sınıfı: IP54; Işık Kaynağı: LED | kaynak kayıt #493 |
| MO 231 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #493 |
| MO 231 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #493 |
| MO 231 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #493 |
| MO 231 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #493 |
| MO 231 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #493 |
| MO 232 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 232 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 232 | kaynak kayıt #494 |
| MO 232 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 232 | — | kaynak kayıt #494 |
| MO 232 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 10 W; Işık Akısı: 680 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 10 W; Işık Akısı: 680 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #494 |
| MO 232 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #494 |
| MO 232 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #494 |
| MO 232 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #494 |
| MO 232 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #494 |
| MO 232 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #494 |
| MO 233 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 233 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 233 | kaynak kayıt #495 |
| MO 233 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 233 | — | kaynak kayıt #495 |
| MO 233 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 10 W; Işık Akısı: 680 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 10 W; Işık Akısı: 680 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #495 |
| MO 233 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #495 |
| MO 233 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #495 |
| MO 233 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #495 |
| MO 233 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #495 |
| MO 233 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #495 |
| MO 234 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 234 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 234 | kaynak kayıt #496 |
| MO 234 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 234 | — | kaynak kayıt #496 |
| MO 234 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #496 |
| MO 234 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #496 |
| MO 234 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #496 |
| MO 234 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #496 |
| MO 234 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #496 |
| MO 234 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #496 |
| MO 235 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 235 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 235 | kaynak kayıt #497 |
| MO 235 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 235 | — | kaynak kayıt #497 |
| MO 235 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 420 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #497 |
| MO 235 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #497 |
| MO 235 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #497 |
| MO 235 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #497 |
| MO 235 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #497 |
| MO 235 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #497 |
| MO 236 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 236 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 236 | kaynak kayıt #498 |
| MO 236 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 236 | — | kaynak kayıt #498 |
| MO 236 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #498 |
| MO 236 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #498 |
| MO 236 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #498 |
| MO 236 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #498 |
| MO 236 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #498 |
| MO 236 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #498 |
| MO 237 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 237 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 237 | kaynak kayıt #499 |
| MO 237 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 237 | — | kaynak kayıt #499 |
| MO 237 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 360 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #499 |
| MO 237 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #499 |
| MO 237 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #499 |
| MO 237 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #499 |
| MO 237 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #499 |
| MO 237 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #499 |
| MO 238 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 238 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 238 | kaynak kayıt #500 |
| MO 238 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 238 | — | kaynak kayıt #500 |
| MO 238 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 15 W; Işık Akısı: 900 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 15 W; Işık Akısı: 900 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: COB LED | kaynak kayıt #500 |
| MO 238 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #500 |
| MO 238 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #500 |
| MO 238 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #500 |
| MO 238 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #500 |
| MO 238 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #500 |
| MO 239 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 239 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 239 | kaynak kayıt #501 |
| MO 239 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 239 | — | kaynak kayıt #501 |
| MO 239 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 5 W; Işık Akısı: 300 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: COB LED | kaynak kayıt #501 |
| MO 239 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #501 |
| MO 239 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #501 |
| MO 239 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #501 |
| MO 239 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #501 |
| MO 239 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #501 |
| MO 240 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 240 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 240 | kaynak kayıt #502 |
| MO 240 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 240 | — | kaynak kayıt #502 |
| MO 240 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 1100 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 1100 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #502 |
| MO 240 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #502 |
| MO 240 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #502 |
| MO 240 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #502 |
| MO 240 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #502 |
| MO 240 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #502 |
| MO 241 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 241 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 241 | kaynak kayıt #503 |
| MO 241 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 241 | — | kaynak kayıt #503 |
| MO 241 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 1100 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 16 W; Işık Akısı: 1100 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #503 |
| MO 241 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #503 |
| MO 241 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #503 |
| MO 241 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #503 |
| MO 241 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #503 |
| MO 241 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #503 |
| MO 242 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 242 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 242 | kaynak kayıt #504 |
| MO 242 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 242 | — | kaynak kayıt #504 |
| MO 242 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 20 W; Işık Akısı: 590 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 20 W; Işık Akısı: 590 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #504 |
| MO 242 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #504 |
| MO 242 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #504 |
| MO 242 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #504 |
| MO 242 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #504 |
| MO 242 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #504 |
| MO 243 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 243 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 243 | kaynak kayıt #505 |
| MO 243 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 243 | — | kaynak kayıt #505 |
| MO 243 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 460 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 460 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #505 |
| MO 243 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #505 |
| MO 243 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #505 |
| MO 243 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #505 |
| MO 243 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #505 |
| MO 243 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #505 |
| MO 244 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 244 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 244 | kaynak kayıt #506 |
| MO 244 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 244 | — | kaynak kayıt #506 |
| MO 244 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #506 |
| MO 244 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #506 |
| MO 244 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #506 |
| MO 244 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #506 |
| MO 244 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #506 |
| MO 244 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #506 |
| MO 245 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 245 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 245 | kaynak kayıt #507 |
| MO 245 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 245 | — | kaynak kayıt #507 |
| MO 245 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 12 W; Işık Akısı: 720 lm; IP Koruma Sınıfı: IP54; Işık Kaynağı: SMD LED | kaynak kayıt #507 |
| MO 245 | Özellikler | — | Gövde: Alüminyum gövde; Cam: Şeffaf Cam Detay | kaynak kayıt #507 |
| MO 245 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #507 |
| MO 245 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #507 |
| MO 245 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #507 |
| MO 245 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #507 |
| MO 246 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 246 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 246 | kaynak kayıt #508 |
| MO 246 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 246 | — | kaynak kayıt #508 |
| MO 246 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 590 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 8 W; Işık Akısı: 590 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #508 |
| MO 246 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #508 |
| MO 246 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #508 |
| MO 246 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #508 |
| MO 246 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #508 |
| MO 246 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #508 |
| MO 247 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 247 | Asialux Dorika Serisi Dış Mekan Lambader Armatür \| MO 247 | kaynak kayıt #509 |
| MO 247 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 247 | — | kaynak kayıt #509 |
| MO 247 | Teknik değerler | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 250 lm | Voltaj: 220 V; Frekans: 50 Hz; Aktif Güç: 6 W; Işık Akısı: 250 lm; IP Koruma Sınıfı: IP65; Işık Kaynağı: SMD LED | kaynak kayıt #509 |
| MO 247 | Özellikler | — | Gövde: Alüminyum gövde | kaynak kayıt #509 |
| MO 247 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #509 |
| MO 247 | Işık rengi | 2700, 3000, 4000, 6500 | 3000 | kaynak kayıt #509 |
| MO 247 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #509 |
| MO 247 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #509 |
| MO 248 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 248 | kaynak kayıt #510 |
| MO 248 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248 | — | kaynak kayıt #510 |
| MO 248 | Teknik değerler | — | IP Koruma Sınıfı: IP65; Duy Tipi: E27 | kaynak kayıt #510 |
| MO 248 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #510 |
| MO 248 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #510 |
| MO 248 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #510 |
| MO 248 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #510 |
| MO 248-2 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248-2 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 248-2 | kaynak kayıt #511 |
| MO 248-2 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248-2 | — | kaynak kayıt #511 |
| MO 248-2 | Teknik değerler | — | IP Koruma Sınıfı: IP65; Duy Tipi: E27 | kaynak kayıt #511 |
| MO 248-2 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #511 |
| MO 248-2 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #511 |
| MO 248-2 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #511 |
| MO 248-2 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #511 |
| MO 248-3 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248-3 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 248-3 | kaynak kayıt #512 |
| MO 248-3 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 248-3 | — | kaynak kayıt #512 |
| MO 248-3 | Teknik değerler | — | IP Koruma Sınıfı: IP65; Duy Tipi: E27 | kaynak kayıt #512 |
| MO 248-3 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #512 |
| MO 248-3 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #512 |
| MO 248-3 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #512 |
| MO 248-3 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #512 |
| MO 249-1 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-1 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 249-1 | kaynak kayıt #513 |
| MO 249-1 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-1 | — | kaynak kayıt #513 |
| MO 249-1 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #513 |
| MO 249-1 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #513 |
| MO 249-1 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #513 |
| MO 249-1 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #513 |
| MO 249-1 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #513 |
| MO 249-2 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-2 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 249-2 | kaynak kayıt #514 |
| MO 249-2 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-2 | — | kaynak kayıt #514 |
| MO 249-2 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #514 |
| MO 249-2 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #514 |
| MO 249-2 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #514 |
| MO 249-2 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #514 |
| MO 249-2 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #514 |
| MO 249-3 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-3 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 249-3 | kaynak kayıt #515 |
| MO 249-3 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 249-3 | — | kaynak kayıt #515 |
| MO 249-3 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #515 |
| MO 249-3 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #515 |
| MO 249-3 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #515 |
| MO 249-3 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #515 |
| MO 249-3 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #515 |
| MO 250-1 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-1 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 250-1 \| Ø60 | kaynak kayıt #516 |
| MO 250-1 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-1 | — | kaynak kayıt #516 |
| MO 250-1 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #516 |
| MO 250-1 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #516 |
| MO 250-1 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #516 |
| MO 250-1 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #516 |
| MO 250-1 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #516 |
| MO 250-2 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-2 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 250-2 \| Ø50 | kaynak kayıt #517 |
| MO 250-2 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-2 | — | kaynak kayıt #517 |
| MO 250-2 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #517 |
| MO 250-2 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #517 |
| MO 250-2 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #517 |
| MO 250-2 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #517 |
| MO 250-2 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #517 |
| MO 250-3 | Alt başlık | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-3 | Asialux Dorika Serisi Dış Mekan Bahçe Armatür \| MO 250-3 \| Ø30 | kaynak kayıt #518 |
| MO 250-3 | Açıklama | Asialux Dış Mekan Aydınlatma Çift Yönlü Duvar Aplik MO 250-3 | — | kaynak kayıt #518 |
| MO 250-3 | Teknik değerler | — | IP Koruma Sınıfı: IP65 | kaynak kayıt #518 |
| MO 250-3 | Gövde rengi | Siyah, Beyaz, RAL | — | kaynak kayıt #518 |
| MO 250-3 | Işık rengi | 2700, 3000, 4000, 6500 | — | kaynak kayıt #518 |
| MO 250-3 | Kullanım alanları | — | Bahçeler ve peyzaj alanları, Yürüyüş yolları, Parklar ve yeşil alanlar, Site ve bina girişleri, Villa ve konut çevreleri, Teraslar ve açık alanlar, Otel ve sosyal tesislerin dış mekanları, Dekoratif çevre aydınlatmaları | kaynak kayıt #518 |
| MO 250-3 | İndirmeler | MO110/Datasheet-MO110.pdf; MO110/Montajklavuz-MO110.pdf; MO110/2D-MO110.zip; MO110/3D-MO110.zip | — | kaynak kayıt #518 |
| None | Alt başlık | Asialux ÖZEL KOLEKSİYON Serisi  MODERN SARKIT Armatür \| MS 151 | — | — (kaynak yok; başka ürünün verisi kaldırıldı) |
| MR 1020-60 | Alt başlık | Asialux LANZO Serisi Ledli Ray Spot Armatür MR 1010-60 \| 8W – 10W | Asialux LANZO Serisi Ledli Ray Spot Armatür MR 1020-60 \| 8W – 10W | Kendi datasheet’i: MR102060/Datasheet-MR102060.pdf |
| MR 1021-100 | Alt başlık | Asialux Luca Serisi Ledli Ray Spot Armatür MR 1001 \| 20W – 27W | Asialux Zena Serisi Ray Spot Armatür MR 1021-100 \| 20W – 27W | kaynak kayıt #103 |
| MR 1021-100 | Açıklama | Asialux Ledli Ray Spot Armatür MR 1001, mağaza, ofis ve konut projelerinde yönlendirilebilir aydınlatma çözümü sunar. Alüminyum enjeksiyon gövde, yüksek saflıkta alüminyum reflektör ve elektrostatik toz boya ile üretilmiştir. | — | kaynak kayıt #103 |
| MR 1021-100 | Teknik değerler | Sürücü Akımı: 500 mA – 800 mA; Gerilim: 220V; Frekans: 50 Hz; Aktif Güç: 20W – 27W; Lümen: 2380 lm – 3150 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 20W – 27W; Lümen: 2107 lm – 2780 lm; IP Koruma Sınıfı: IP20; Işık Açısı: 15° – 30° – 45° – 60° | kaynak kayıt #103 |
| MR 1021-100 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Ray Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #103 |
| MR 1021-100 | İndirmeler | (adres yok); (adres yok); (adres yok); (adres yok); (adres yok) | — | kaynak kayıt #103 |
| MR 1070 | Alt başlık | Asialux Luca Serisi Ledli Ray Spot Armatür MR 1001 \| 20W – 27W | Asialux Grado Serisi Ray Spot Armatür MR 1070 \| 10W – 12W – 15W – 20W – 33W – 40W | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MR 1070 | Açıklama | Asialux Ledli Ray Spot Armatür MR 1001, mağaza, ofis ve konut projelerinde yönlendirilebilir aydınlatma çözümü sunar. Alüminyum enjeksiyon gövde, yüksek saflıkta alüminyum reflektör ve elektrostatik toz boya ile üretilmiştir. | — | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MR 1070 | Teknik değerler | Sürücü Akımı: 500 mA – 800 mA; Gerilim: 220V; Frekans: 50 Hz; Aktif Güç: 20W – 27W; Lümen: 2380 lm – 3150 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W – 12W – 15W – 20W – 33W – 40W; Lümen: 1008 lm – 1170 lm – 1636 lm – 2121 lm – 3281 lm – 3980 lm; IP Koruma Sınıfı: IP20 | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MR 1070 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Ray Spot | Gövde: Alüminyum gövde; Optik: Ayarlanabilir optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MR 1070 | Gövde rengi | Siyah, Beyaz, RAL | Siyah | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MR 1070 | İndirmeler | (adres yok); (adres yok); (adres yok); (adres yok); (adres yok) | — | kaynak kayıt #113, kaynak kayıt #114, kaynak kayıt #115 |
| MD 1002 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Viggo Serisi Sıva Altı Armatür MD 1002 \| 8W – 10W – 12W – 15W | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1002 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1002 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 8W – 10W – 12W – 15W; Lümen: 596 lm – 732 lm – 852 lm – 1110 lm; Kesim Ölçüsü: 55 mm – 75 mm – 95 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 36° – 60° | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1002 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde ve optik lens; Reflektör Tipi: Krom Reflektör; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1002 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1002 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #230, kaynak kayıt #231, kaynak kayıt #232 |
| MD 1003 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Voko Serisi Sıva Altı Armatür MD 1003 \| 5W – 12W – 20W – 35W | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 1003 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 1003 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 5W – 12W – 20W – 35W; Lümen: 517 lm – 1170 lm – 2121 lm – 3465 lm; Kesim Ölçüsü: 30 mm – 45 mm – 65 mm – 85 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 35° – 55° | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 1003 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 1003 | Gövde rengi | Siyah, Beyaz, RAL | Siyah, Beyaz | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 1003 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #233, kaynak kayıt #234, kaynak kayıt #235, kaynak kayıt #236 |
| MD 121-2-60 | Alt başlık | Asialux alba Serisi sıva altı Spot Armatür Md 122-2-60 \| 20W | Asialux Alba Serisi Sıva Altı Armatür MD 121-2-60 \| 20W – GU10 | kaynak kayıt #167 |
| MD 121-2-60 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 122-2-60 | — | kaynak kayıt #167 |
| MD 121-2-60 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 20W; Lümen: 2330 lm; Işık Kaynağı: Mid Power LED veya GU 10 Ampul | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 20W – 27W; Lümen: 1996 lm – 2727 lm; Kesim Ölçüsü: 120 x 250 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 45°; Duy Tipi: GU10 | kaynak kayıt #167 |
| MD 121-2-60 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #167 |
| MD 121-2-60 | İndirmeler | MD122260/Datasheet-MD122260.pdf; MD122260/Montajklavuz-MD122260.pdf; MD122260/2D-MD122260.zip; MD122260/3D-MD122260.zip | MD121260/Datasheet-MD121260.pdf; MD121260/Montajklavuz-MD121260.pdf; MD121260/2D-MD121260.zip; MD121260/3D-MD121260.zip | kaynak kayıt #167 |
| MD 121-2-60 | Ad | ALBA SERİSİ \| MD 122-2-60 SIVA ALTI | ALBA SERİSİ MD 121-2-60 SIVA ALTI SPOT | kaynak kayıt #167 |
| MD 126 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Liva Serisi Sıva Altı Armatür MD 126 \| 8W – 15W – 20W | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 126 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 126 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 8W – 15W – 20W; Lümen: 820 lm – 1605 lm – 2090 lm – 2107 lm; Kesim Ölçüsü: 55 mm – 75 mm – 90 mm – 100 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 24° – 36° | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 126 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde ve reflektör | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 126 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 126 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #237, kaynak kayıt #238, kaynak kayıt #239, kaynak kayıt #240 |
| MD 151-1 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-1 \| 12W | kaynak kayıt #196 |
| MD 151-1 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #196 |
| MD 151-1 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 12W; Lümen: 1260 lm; Kesim Ölçüsü: 75 mm; IP Koruma Sınıfı: IP65; Işık Açısı: 55° | kaynak kayıt #196 |
| MD 151-1 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #196 |
| MD 151-1 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #196 |
| MD 151-1 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #196 |
| MD 151-2 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-2 \| 15W | kaynak kayıt #197 |
| MD 151-2 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #197 |
| MD 151-2 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 15W; Lümen: 1530 lm; Kesim Ölçüsü: 95 mm; IP Koruma Sınıfı: IP65; Işık Açısı: 55° | kaynak kayıt #197 |
| MD 151-2 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #197 |
| MD 151-2 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #197 |
| MD 151-2 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #197 |
| MD 151-3 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-3 \| 20W | kaynak kayıt #198 |
| MD 151-3 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #198 |
| MD 151-3 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 20W; Lümen: 2251 lm; Kesim Ölçüsü: 115 mm; IP Koruma Sınıfı: IP65 | kaynak kayıt #198 |
| MD 151-3 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #198 |
| MD 151-3 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #198 |
| MD 151-3 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #198 |
| MD 151-4 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-4 \| 27W | kaynak kayıt #199 |
| MD 151-4 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #199 |
| MD 151-4 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 27W; Lümen: 3058 lm; Kesim Ölçüsü: 135 mm; IP Koruma Sınıfı: IP65 | kaynak kayıt #199 |
| MD 151-4 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #199 |
| MD 151-4 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #199 |
| MD 151-4 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #199 |
| MD 151-5 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-5 \| 33W | kaynak kayıt #200 |
| MD 151-5 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #200 |
| MD 151-5 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 33W; Lümen: 3531 lm; Kesim Ölçüsü: 175 mm; IP Koruma Sınıfı: IP65; Işık Açısı: 55° | kaynak kayıt #200 |
| MD 151-5 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #200 |
| MD 151-5 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #200 |
| MD 151-5 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #200 |
| MD 151-6 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Noya Serisi Sıva Altı Armatür MD 151-6 \| 38W | kaynak kayıt #201 |
| MD 151-6 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #201 |
| MD 151-6 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 38W; Lümen: 4056 lm; Kesim Ölçüsü: 200 mm; IP Koruma Sınıfı: IP65; Işık Açısı: 55° | kaynak kayıt #201 |
| MD 151-6 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Optik: Optik lens; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #201 |
| MD 151-6 | Gövde rengi | Siyah, Beyaz, RAL | Beyaz | kaynak kayıt #201 |
| MD 151-6 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #201 |
| MD 164-55 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Luna Serisi Sıva Altı Armatür MD 164-55 \| 10W | kaynak kayıt #145 |
| MD 164-55 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #145 |
| MD 164-55 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W; Lümen: 998 lm; Kesim Ölçüsü: 75 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 45° | kaynak kayıt #145 |
| MD 164-55 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #145 |
| MD 164-55 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #145 |
| MD 165-55 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Luna Serisi Sıva Altı Armatür MD 165-55 \| 10W | kaynak kayıt #146 |
| MD 165-55 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #146 |
| MD 165-55 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W; Lümen: 998 lm; Kesim Ölçüsü: 75 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 45° | kaynak kayıt #146 |
| MD 165-55 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #146 |
| MD 165-55 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #146 |
| MD 170 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Reta Serisi Sıva Altı Armatür MD 170 \| 10W – 12W – 15W – 20W – 27W – 38W | kaynak kayıt #147, kaynak kayıt #148, kaynak kayıt #149 |
| MD 170 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #147, kaynak kayıt #148, kaynak kayıt #149 |
| MD 170 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W – 12W – 15W – 20W – 27W – 38W; Lümen: 998 lm – 1158 lm – 1620 lm – 2100 lm – 2134 lm – 2727 lm – 2754 lm – 3770 lm; Kesim Ölçüsü: 155 x 155 mm – 135 x 135 mm – 115 x 115 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 15° – 30° – 45° – 60° | kaynak kayıt #147, kaynak kayıt #148, kaynak kayıt #149 |
| MD 170 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #147, kaynak kayıt #148, kaynak kayıt #149 |
| MD 170 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #147, kaynak kayıt #148, kaynak kayıt #149 |
| MD 171 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Diara Serisi Sıva Altı Armatür MD 171 \| 10W – 12W – 15W – 20W – 27W – 38W | kaynak kayıt #150, kaynak kayıt #151, kaynak kayıt #152 |
| MD 171 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #150, kaynak kayıt #151, kaynak kayıt #152 |
| MD 171 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W – 12W – 15W – 20W – 27W – 38W; Lümen: 998 lm – 1158 lm – 1620 lm – 2100 lm – 2134 lm – 2727 lm – 2754 lm – 3770 lm; Kesim Ölçüsü: 115 mm – 135 mm – 155 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 15° – 30° – 45° – 60° | kaynak kayıt #150, kaynak kayıt #151, kaynak kayıt #152 |
| MD 171 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Reflektör Tipi: Yüksek saflıkta aluminyum reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #150, kaynak kayıt #151, kaynak kayıt #152 |
| MD 171 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #150, kaynak kayıt #151, kaynak kayıt #152 |
| MD 603 | Alt başlık | Asialux MİNİA Serisi sıva altı Spot Armatür Md 010 \| 3 W | Asialux Lena Serisi Sıva Altı Armatür MD 603 \| 32W | kaynak kayıt #244 |
| MD 603 | Açıklama | Asialux Ledli Sıva Altı Spot Armatür MD 010 | — | kaynak kayıt #244 |
| MD 603 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W; Lümen: 170 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 32W; Lümen: 2944 lm; Kesim Ölçüsü: 55 x 990 mm; IP Koruma Sınıfı: IP20; Işık Açısı: 120° | kaynak kayıt #244 |
| MD 603 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Özel Lens; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Altı Spot | Gövde: Alüminyum gövde; Difüzör: Opal Difüzör; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #244 |
| MD 603 | Gövde rengi | Siyah, Beyaz, RAL | Siyah, Beyaz | kaynak kayıt #244 |
| MD 603 | İndirmeler | MD010/Datasheet-MD010.pdf; MD010/Montajklavuz-MD010.pdf; MD010/2D-MD010.zip; MD010/3D-MD010.zip | — | kaynak kayıt #244 |
| MS 630 | Alt başlık | Asialux ORNA Serisi sıva üstü Spot Armatür Ms 700-70 \| 10W | Asialux Tinta Serisi Sıva Üstü Armatür MS 630 \| 10W - GU10 | kaynak kayıt #277 |
| MS 630 | Açıklama | Asialux Ledli Sıva Üstü Spot Armatür MS 700-70 | — | kaynak kayıt #277 |
| MS 630 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10 W; Lümen: 1180 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W; Lümen: 998 lm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 45°; Duy Tipi: GU10 | kaynak kayıt #277 |
| MS 630 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü Spot | Gövde: Alüminyum gövde ve reflektör; Cam: Tamperli cam; Boyama Tipi: Elektrostatik toz boya | kaynak kayıt #277 |
| MS 630 | İndirmeler | MS70070/Datasheet-MS70070.pdf; MS70070/2D-MS70070.zip; MS70070/3D-MS70070.zip | — | kaynak kayıt #277 |
| MS 650 | Alt başlık | Asialux ORNA Serisi sıva üstü Spot Armatür Ms 700-70 \| 10W | Asialux Rekta Serisi Sıva Üstü Armatür MS 650 \| 3W – 6W – 9W | kaynak kayıt #279, kaynak kayıt #280, kaynak kayıt #281 |
| MS 650 | Açıklama | Asialux Ledli Sıva Üstü Spot Armatür MS 700-70 | — | kaynak kayıt #279, kaynak kayıt #280, kaynak kayıt #281 |
| MS 650 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10 W; Lümen: 1180 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 3W – 6W – 9W; Lümen: 302 lm – 606 lm – 910 lm; IP Koruma Sınıfı: IP20; Işık Açısı: 30° – 45° | kaynak kayıt #279, kaynak kayıt #280, kaynak kayıt #281 |
| MS 650 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü Spot | Gövde: Alüminyum gövde; Optik: Optik lens | kaynak kayıt #279, kaynak kayıt #280, kaynak kayıt #281 |
| MS 650 | İndirmeler | MS70070/Datasheet-MS70070.pdf; MS70070/2D-MS70070.zip; MS70070/3D-MS70070.zip | — | kaynak kayıt #279, kaynak kayıt #280, kaynak kayıt #281 |
| MS 702 | Alt başlık | Asialux ORNA Serisi sıva üstü Spot Armatür Ms 700-70 \| 10W | Asialux Shain Serisi Sıva Üstü Armatür MS 702 \| 10W – 15W – 20W – 30W – 40W | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |
| MS 702 | Açıklama | Asialux Ledli Sıva Üstü Spot Armatür MS 700-70 | — | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |
| MS 702 | Teknik değerler | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10 W; Lümen: 1180 lm; Işık Kaynağı: Mid Power LED | Gerilim: 220V; Frekans: 50 Hz.; Aktif Güç: 10W – 15W – 20W – 30W – 40W; Lümen: 1008 lm – 1636 lm – 2125 lm – 2970 lm – 3980 lm; IP Koruma Sınıfı: IP65; Işık Açısı: 60° | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |
| MS 702 | Özellikler | Gövde: Alüminyum enjeksiyon gövde ve enjeksiyon kafa; Reflektör Tipi: Yüksek saflıkta alüminyum reflektör; Uygulama Şekli: Elektronik balast ile soket veya rozanslı; Boyama Tipi: Elektrostatik toz boya; Kullanım Şekli: Sıva Üstü Spot | Gövde: Alüminyum gövde; Optik: Optik lens | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |
| MS 702 | Gövde rengi | Siyah, Beyaz, RAL | Siyah, Beyaz | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |
| MS 702 | İndirmeler | MS70070/Datasheet-MS70070.pdf; MS70070/2D-MS70070.zip; MS70070/3D-MS70070.zip | — | kaynak kayıt #267, kaynak kayıt #268, kaynak kayıt #269, kaynak kayıt #270 |

## Çelişkili veriler — kaynakla çözüm (2026-12-06, ikinci tur)

Kaynak: kardeş firmanın aynı kodlu ürün kaydı (`https://masialux.com/api/products/<id>`) ve ürünün kendi datasheet'i
(`/downloads/<kod>/Datasheet-<kod>.pdf`). İkisi birbirini doğruluyorsa uygulandı; kaynakta da çelişki / eksik varsa
değiştirilmedi.

| Ürün | Konu | Sitede (önce) | Kaynakta | Karar | Kaynak |
| --- | --- | --- | --- | --- | --- |
| MD 621-4 | Güç | Alt başlık 5,93 W, teknik tablo 5 W | 5 W, 515 lm | **Alt başlık 5 W** (açıklamaya güç ve ışık akısı eklendi) | kaynak kayıt #202; Datasheet-MD6214.pdf |
| MD 621-7 | Güç | Alt başlık 11,2 W, teknik tablo 8 W | 8 W, 811 lm | **Alt başlık 8 W** | kaynak kayıt #203; Datasheet-MD6217.pdf |
| MS 1000-150 | Güç | Alt başlık 27 / 38 W, teknik tablo 27 / 30 W | 27 / 38 W | **Teknik tablo 27 W – 38 W** | kaynak kayıt #282; Datasheet-MS1000150.pdf |
| MS 1000-150 | Işık akısı | 3150 / 4150 lm | Datasheet 3150 / 4150 lm; kaynak kayıt 2780 / 3765 lm | Değiştirilmedi (iki kaynak çelişiyor; site datasheet ile aynı) | aynı |
| MD 165-55 | Seri | Katalog adı Quta, kaynak alt başlık Luna | Luna | **Luna**: katalog adı "LUNA SERİSİ MD 165-55 SIVA ALTI SPOT", metin Luna | kaynak kayıt #146 (datasheet yok) |
| MO 134 | Yön | Alt başlık tek, açıklama çift yönlü | Datasheet: "ÇİFT YÖNLÜ DUVAR APLİK" | **Çift yönlü** | Datasheet-MO134.pdf |
| MJ 102 | Malzeme | Alt başlık alüminyum, ad / açıklama polikarbon | Datasheet: "Polikarbon ekstrüzyon gövde", opal polikarbon difüzör | **Polikarbon** (metinde zaten polikarbon; eski alt başlık metin katmanında değişmişti) | Datasheet-MJ102.pdf |
| MO 113, MO 114 | Yön | Alt başlık tek, açıklama çift yönlü | Kaynak kayıt: "Dış Mekan Armatür"; datasheet: aplik, duvar montaj — yön yok | Değiştirilmedi, metinde yön yazılmıyor | kaynak kayıt #297, #298; Datasheet-MO113/114.pdf |
| MO 200 | Tip | Katalog adı aplik, eski metin LED projektör | Kaynak kayıt: "Dış Mekan Armatür", SMD LED, 6 W, IP54; datasheet yok | Değiştirilmedi (aplik / projektör kaynakta belirtilmiyor) | kaynak kayıt #308 |
| MO 131 | Gerilim | 22 V | Kaynak kayıt da 22; datasheet gerilim yazmıyor | Değiştirilmedi | kaynak kayıt #302; Datasheet-MO131.pdf |
| Bronz Koleksiyon (10 ürün) | Teknik tablo ortak şablon | Her üründe 10 W, 1165 lm | Kaynakta MB kodlu kayıt ve datasheet yok | Değiştirilmedi | — |
