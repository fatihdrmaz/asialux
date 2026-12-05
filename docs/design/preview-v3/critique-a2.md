# Critique — A2 (`/preview/a2`)

⚠️ **DEGRADED: single-context** — orkestrasyon kuralı gereği alt-ajan kullanılmadı. Assessment A ve B aynı bağlamda yapıldı.

- **Tarih:** 2026-12-05.
- **Mod:** Persuade. H7 ve H10 n/a.
- **Kanıt:** A1 ile aynı.

## Design Health Score

| # | Heuristic | İlk | Son | Not |
|---|---|---|---|---|
| 1 | Visibility of System Status | 3 | **4** | Işık kapalıyken başlık gri, açıkken mürekkep. Durum hem anahtarda hem içerikte görülüyor. |
| 2 | Match Between System and Real World | 3 | 3 | Ray, başlığın üstünde bir tavan rayı gibi okunuyor. |
| 3 | User Control and Freedom | 4 | 4 | — |
| 4 | Consistency and Standards | 3 | 3 | Video çerçevesi A ile birebir aynı. |
| 5 | Error Prevention | 3 | 3 | — |
| 6 | Recognition Rather Than Recall | 3 | 3 | — |
| 7 | Flexibility and Efficiency | n/a | n/a | — |
| 8 | Aesthetic and Minimalist Design | 3 | **4** | Spot, huzme ve başlık tek bir "aydınlatılan kelime" anı kuruyor. Sağ sütun sakin kalıyor. |
| 9 | Error Recovery | 3 | 3 | — |
| 10 | Help and Documentation | n/a | n/a | — |
| | **Toplam** | **25/32 (%78)** | **27/32 (%84)** | Good |

## Bulgular ve durum

| ID | P | Bulgu | Durum |
|---|---|---|---|
| F1 | P1 | 390 px'te yatay taşma: ışık düzeneği (%118 genişlik) ve döndürülmüş huzme sayfayı genişletiyor. | **Düzeltildi.** Sayfa kökünde `overflow-x-clip`; 390 / 768 / 1440 px'te `scrollWidth` = `clientWidth`. |
| F2 | P1 | Anahtar etiketi genişliği yüzünden CLS 0.014. | **Düzeltildi.** CLS 0. |
| F3 | P1 | Doğrulanmamış "aynı gün dönüş" iddiası. | **Düzeltildi.** |
| F4 | P2 | Işık kapalıyken başlık rengi #C4C8CF (1.6:1). Ziyaretçi ışığı kapatırsa başlık okunmuyor. | **Düzeltildi.** #868C96, büyük metin için 3.38:1. Hâlâ "sönük" okunuyor. |
| F5 | P2 | Huzme başlığın sağından geçiyordu, kelimeleri aydınlatmıyordu. | **Düzeltildi.** Düzenek sola alındı, huzme genişletildi. Eksen "mimariyle / birlikte" üzerinden geçiyor. |
| F6 | P2 | Spot gövdesi başlığın üst harfine değiyordu. | **Düzeltildi.** Başlık 26 px aşağı alındı (`lg:pt-[196px]`). |
| F7 | P2 | Spot çevresinde gri hale (bkz. A1 F3). | **Düzeltildi.** |
| F8 | P3 | Rayın sol ucu viewport kenarından taşıyor. Bilinçli (tavan rayı), ama dar tablette (768) kesik görünebilir. | Açık, izleniyor. |
| F9 | P3 | `/ar/preview/a2`: RTL'de spot aynalanmıyor, kopya Türkçe. | Kapsam dışı. |

**Ölçüm (son):**
- **LCP:** 772 ms masaüstü, 636 ms mobil. A'da 784 ve 788 ms.
- **CLS:** 0.
- **`impeccable detect`:** 0 bulgu.

**Questions skipped:** Orkestrasyon görevi.
