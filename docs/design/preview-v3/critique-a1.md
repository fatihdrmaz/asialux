# Critique — A1 (`/preview/a1`)

⚠️ **DEGRADED: single-context** — orkestrasyon kuralı gereği alt-ajan kullanılmadı. Assessment A (tasarım incelemesi) ve Assessment B (`impeccable detect` + tarayıcı kanıtı) aynı bağlamda yapıldı.

- **Tarih:** 2026-12-05.
- **Mod:** Persuade (ana sayfa). H7 ve H10 n/a.
- **Kanıt:** Production build. Playwright 1440 / 390 ekran görüntüleri, ışık açık ve kapalı durumları, 8 sn hareket kaydı, LCP/CLS ölçümü (kısıtlı ağ, CPU 4×) ve `impeccable detect` (iki viewport, DESIGN.md'li ve DESIGN.md'siz).

## Design Health Score

| # | Heuristic | İlk | Son | Not |
|---|---|---|---|---|
| 1 | Visibility of System Status | 3 | **4** | Anahtar durumu (`aria-checked`, etiket, ışık ve video parlaklığı) tutarlı. Etiket genişliği sabitlendi. |
| 2 | Match Between System and Real World | 3 | 3 | Gerçek ürün (LUCA MR 1001) ve gerçek proje görüntüsü kullanılıyor. Kopya Türkçe. |
| 3 | User Control and Freedom | 4 | 4 | Işık ziyaretçinin kontrolünde. Proje şeridi sürüklenebilir ve oklarla da geziliyor. |
| 4 | Consistency and Standards | 3 | 3 | Hap düğme dili ve tek vurgu tutarlı. Önizleme renkleri henüz token değil. |
| 5 | Error Prevention | 3 | 3 | Persuade yüzeyinde risk düşük. |
| 6 | Recognition Rather Than Recall | 3 | 3 | Kategori adı ve ürün sayısı karoda görünüyor. |
| 7 | Flexibility and Efficiency | n/a | n/a | Persuade. |
| 8 | Aesthetic and Minimalist Design | 3 | 3 | Spot, çerçeve ve başlık tek bir sahne kuruyor. Çerçevenin üstündeki boşluk masaüstünde biraz geniş. |
| 9 | Error Recovery | 3 | 3 | — |
| 10 | Help and Documentation | n/a | n/a | Persuade. |
| | **Toplam** | **25/32 (%78)** | **26/32 (%81)** | Good |

**Design specificity:** Özgün. Işığın açılması Asialux'un ürünüyle (ray spot) doğrudan ilişkili; kategori şablonu değil.

## Bulgular ve durum

| ID | P | Bulgu | Durum |
|---|---|---|---|
| F1 | P1 | Mobilde CLS 0.022. Neden: anahtar etiketi "kapalı" → "açık" olunca kısalıyor, 390 px'te buton satırı iki satırdan teke iniyor, altındaki istatistik ve çerçeve kayıyor. | **Düzeltildi.** Etiket iki durumu üst üste tutan sabit genişlikli ızgara oldu. CLS 0. |
| F2 | P1 | Teklif bandında doğrulanmamış "aynı gün dönüş" iddiası. | **Düzeltildi.** "Teknik ekibimiz size dönüş yapsın." |
| F3 | P2 | Spot kesitinin etrafında gri hale; video çerçevesinin köşesini örtüyor. Neden: görsel zemini #F1EEF2 ve `z-index`/`transform` katmanı `multiply` karışımını izole ediyordu. | **Düzeltildi.** Zemini beyaza çekilmiş kesit (`ray-spot-white-1200.webp`). Aynalama yalnız görselde. `z-index` yerine DOM sırası. |
| F4 | P2 | Mobil header'da "Teklif alın" görünüyor ve iki satıra kırılıyor (Magnet'in inline `display` stili `hidden` sınıfını eziyordu). | **Düzeltildi.** Dış sarmalayıcıda `hidden sm:block`, düğmede `whitespace-nowrap`. |
| F5 | P2 | BlurText `flex-wrap` ile kırıldığı için font değişiminde satır sayısı değişebiliyor. | **Düzeltildi.** Başlık 3 sabit satır; her satırda ayrı BlurText; `sr-only` tam metin. |
| F6 | P2 | Kelimeler arasında çift boşluk (BlurText boşluğu ile eklenen `gap-x` çakışıyordu). | **Düzeltildi.** |
| F7 | P3 | Masaüstünde video çerçevesinin üstündeki 150 px boşluk spot için ayrıldı. Başlık sütunu alta hizalı olduğu için A'ya göre biraz daha uzun bir hero. | Açık: sahip A2 ile karşılaştırınca karar verir. |
| F8 | P3 | `/ar/preview/a1`: önizleme kopyası Türkçe sabit. RTL'de spot aynalanmıyor. | Kapsam dışı (önizleme tr). Canlıya geçişte çözülecek. |

**Ölçüm (son):**
- **LCP:** 744 ms masaüstü, 644 ms mobil. A'da 784 ve 788 ms.
- **CLS:** 0.
- **`impeccable detect`:** 0 bulgu.

**Questions skipped:** Orkestrasyon görevi; yön seçimi sahipte.
