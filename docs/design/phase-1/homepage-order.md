# Ana sayfa sırası ve yeni bölümler

## Sıra

1. **Hero:** Işık açılışı, ne yaptığımız.
2. **Ürün grupları:** Ne satıyoruz; katalog ziyaretçisi hemen gruba geçebilir.
3. **Aynı mekân, doğru ışıkla:** Işığın farkı, açık / kapalı karşılaştırma.
4. **Üretim bandı (koyu):** Işığı nasıl yapıyoruz; gerçek ürün kodlarıyla.
5. **Neden Asialux:** Üretimden projeye tek muhatap.
6. **Rakamlar + markalar (koyu, Band 2):** Kanıt.
7. **Projeler:** Nerede kullanıldı; armatür noktalarıyla.
8. **Yazılar**
9. **Teklif kartı**

**Gerekçe:**
- **Hikâye sırası:** Ne → ışığın farkı → nasıl → neden biz → kanıt → nerede → oku → iste. Her bölüm bir öncekinin doğal sorusunu yanıtlar.
- **İki koyu bant ayrı:** Sahibin önerdiği sırada (… → rakam bandı → üretim → …) koyu rakam bandı ile koyu üretim bandı art arda geliyordu. Araya açık "Neden Asialux" bölümü girdi.
- **Görsel ritim:** Beyaz → beyaz → beyaz (karşılaştırma) → koyu → beyaz → koyu + beyaz logo şeridi → gri (projeler) → beyaz → koyu kart.
- **Karşılaştırma ürün gruplarından sonra:** Ziyaretçi ürünü gördükten sonra "ışık mekânı nasıl değiştirir" sorusuna geçer; üretim anlatımı bunun cevabıdır.
- **Projeler kanıttan sonra:** Rakamlardan hemen sonra gerçek mekânlar.

## Yeni bölümler

| Bölüm | Bileşen | Not |
|---|---|---|
| Aynı mekân, doğru ışıkla | `components/home/LightCompare.tsx` | Asialux restoran projesi. "Işık kapalı" hâli görüntü işlemeyle üretildi; altında "Temsili karşılaştırma" notu var. Tutamak `role="slider"`: oklar ±2, PageUp/Down ±10, Home/End; RTL'de yönler ters. Dokunmatikte sürüklenir, dikey kaydırma bozulmaz. JS olmadan %50'de durur. |
| Üretim bandı | `components/home/ProductionBand.tsx` | Kafe projesi (fotoğraftaki sarkıt MS 181, eşleşme tablosuna göre doğrudan) ve LUCA MR 1001 kesiti. Kod kartları ürün sayfalarına gider. Dört teknik nokta `data/claims.ts`'ten gelir. |
| Neden Asialux | `components/home/Reasons.tsx` | İkon kutusu yok: mürekkep üst çizgi, başlık, metin, bağlantı (2×2). |

## İddialar (`data/claims.ts`)

Sahip 2026-12-06'da cevapladı; açık soru kalmadı.

| İddia | Karar | Sitede |
|---|---|---|
| İhracat | 50+ ülke | "50+ ülkeye ihracat" |
| Üretim yeri | Yazılmayacak (yer adı / adres hiçbir yerde geçmez) | "Kendi üretimimiz" |
| CRI > 90 | Doğru | "CRI > 90 optik" |
| MacAdam 3-step · UGR < 19 | Doğru | Üretim bandında |
| 3D tasarım aracı / 3D model | Yok | Kart çıkarıldı. Yerine doğru olan anlatılıyor: ürün başına datasheet, montaj kılavuzu ve 2D / 3D çizim dosyaları. |

**Yeni iddia eklenirse:** `verified: false` + genel `fallback` ile başlar; onaylanınca `verified: true` yapılır.
