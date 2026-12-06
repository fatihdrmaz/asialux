# Ürün metinleri çevirisi (EN / AR)

Sahip kararı (2026-12-06): EN / AR sayfalarda eksik ürün metinleri **yapay zekâ ile çevrildi ve gösteriliyor**
(önceki "yarı Türkçe alanı gizle" mantığı kaldırıldı). Çeviriler ürün verisinden ayrı bir katmanda durur.

| Dosya | Ne |
| --- | --- |
| `data/translations/products.en.json`, `products.ar.json` | Çeviri belleği: TR kaynak → çeviri, `status`, alan, kullanan ürün kodları |
| `data/translations/index.ts` | Sayfa üretiminde bellek önce, sözlük (`data/productDetailGlossary.ts`) sonra |
| `docs/translations/review-en.csv`, `review-ar.csv` | Gözden geçirme tablosu (Excel'de açılır; ayraç `;`) |
| `scripts/translations.mjs` | CSV ↔ bellek |
| `scripts/translations-check.ts` | EN / AR çıktıda Türkçe kalan alan sayısı (şu an 0) |

Kapsam: 344 alt başlık, 413 açıklama, ad / özellik / teknik değer / uyarı / garanti satırları. Ürün koduna göre
şablonlandığı için ~3.000 ürün-alan 396 (EN) / 400 (AR) benzersiz satıra indi. Tüm satırlar `durum = machine`.

## Düzeltme akışı

1. `docs/translations/review-ar.csv` dosyasında yalnız `ceviri` ve `durum` sütunlarını düzeltin
   (onaylanan satırda `durum = reviewed`). `tr_kaynak` sütununa dokunmayın: eşleştirme anahtarıdır.
2. `node scripts/translations.mjs import ar docs/translations/review-ar.csv`
3. `node scripts/translations.mjs export` (CSV'yi bellekle eşitler) → commit.

`{code}` sayfada ürünün koduyla dolar; silmeyin.

## Terim tercihleri

Ürün kodları, seri adları (LIMA, CARLA …) ve birimler (W, lm, mA, V, K, IP) çevrilmez. Arapçada da `W` yazılır.

| TR | EN | AR |
| --- | --- | --- |
| Ray spot | Track spot | سبوت ريل |
| Sıva üstü | Surface-mounted | مثبت على السطح |
| Sıva altı | Recessed | مدمج |
| Sarkıt | Pendant | إضاءة معلّقة |
| Lineer | Linear | خطية |
| Aplik | Wall light | إضاءة جدارية |
| Etanj | Vapour-proof | مانعة لتسرب الماء |
| Yüksek tavan | High-bay | للأسقف العالية |
| Projektör | Floodlight | كشاف |
| Kazıklı çim | Garden spike light | إضاءة حدائق بوتد أرضي |
| Magnet ray | Magnetic track | مسار مغناطيسي |
| Acil aydınlatma ve yönlendirme | Emergency and exit sign | إضاءة طوارئ وإرشاد |
| Özel Koleksiyon | Special Collection | المجموعة الخاصة |
| Armatür | Luminaire | وحدة إضاءة |
| Yetkili servis | Authorised (technical) service | الخدمة (الفنية) المعتمدة |

## Bilinen kaynak sorunları (TR veride, çeviride korunarak aktarıldı)

- Bazı ürünlerde alt başlık / açıklama şablondan geliyor ve başka bir ürünün kodunu taşıyor (ör. MR 1001, MD 122-2-60,
  MS 700-70). TR sayfada da aynı; kaynak düzeltilince çeviri satırı da değişir.
- Bazı garanti / montaj başlıkları kazımadan yarım geldi ("…n barkodunun, model ve seri numarasının …"); anlamı tamamlanarak çevrildi.
