# Armatür noktaları (hotspot) — eşleşme tablosu

**Kapsam:** Ana sayfadaki "Uygulamalardan" şeridi. Kaynak: `data/home.ts › PROJECTS`.

**Yöntem:**
- Fotoğraftaki armatür, katalogdaki ürün görselleriyle görsel olarak karşılaştırıldı.
  - Katalog: `data/products.ts` ve `public/images/products/**`.
  - İncelenen gruplar: Sarkıt (139), Lineer (13), Endüstriyel (32), Dış Mekan (73, ikincil görseller dahil), Aplik (53), Abajur (30), Bronz (10).
- **Doğrudan:** Gövde formu, rengi ve açıklığı katalogdaki ürünle birebir örtüşüyorsa ürün sayfasına bağlanır (`productId`).
- **Kategori:** Emin olunamayanlar ürün grubuna gider.

**Konum:** Fotoğrafın kendi oranına göre yüzde. Kart 4:3 `object-cover` kırptığı için konum `coverPosition()` ile çerçeveye taşınır (`components/home/Hotspot.tsx`).

## Tablo

| Fotoğraf | Nokta (x, y %) | Armatür | Bağlantı | Güven | Gerekçe |
|---|---|---|---|---|---|
| `spaces/cafe` (Kafe ve Bistro) | 36, 16 | Siyah, çok yüzlü geometrik sarkıt; tek açık yüzden ışık | **MS 181** → `/products/pendant/ms-181` | **Yüksek** | Kesik yüzlü küp gövde, mat siyah dış, tek yüzü açık. MS 181 görselleriyle (001, 002 ölçü çizimi) birebir. Fotoğrafta iç yüzey ışıktan beyaz görünüyor; katalogda altın iç yüzey ampulle aydınlanıyor. |
| `spaces/cafe` | 89.3, 10.8 | Tavanda gömme yuvarlak downlight | Kategori: Sıva Altı | Orta | Gömme spot olduğu kesin. Model okunmuyor; Sıva Altı grubunda 140 benzer ürün var. |
| `spaces/living` (Yaşam Alanları) | 50.2, 15.3 | Beyaz yarım küre (kubbe) sarkıt | Kategori: Sarkıt | Düşük | Katalogda beyaz kubbe sarkıt yok. En yakın form MS 180 (siyah kubbe + akordeon), ama farklı ürün. |
| `spaces/office` (Plaza ve Ofis) | 72.4, 23.8 | Siyah, açık halka LED sarkıt | Kategori: Lineer | Düşük | Katalogdaki halkalar kapalı disk (MS 503: dolu difüzör) ya da beyaz halka + orta downlight (MS 504). Fotoğraftaki açık halka ikisine de uymuyor. |
| `spaces/custom` (Özel Tasarım) | 64.3, 45 | Kademeli halka avize (özel üretim) | Kategori: Sarkıt | Düşük | Projeye özel üretilmiş. Katalogda karşılığı yok. |
| `spaces/industrial` (Üretim Tesisleri) | 62, 20.3 | Altıgen gövdeli sarkıtlar | Kategori: Endüstriyel Aydınlatma | Düşük | Endüstriyel grupta altıgen armatür yok (etanj, panel, highbay, lineer). Tesis bağlamı nedeniyle bu gruba bağlandı. |
| `spaces/outdoor` (Dış Mekan) | 41.4, 69 | Cephede dar huzmeli yukarı-aşağı aplik | Kategori: Dış Mekan | Orta | Yukarı-aşağı cephe apliği olduğu kesin (MO 110 / MO 130 / MO 135 ailesine benziyor). Fotoğrafta gövde çok küçük ve model ayırt edilemiyor. |

## Özet

- **Toplam:** 7 nokta.
- **Doğrudan ürün:** 1 (MS 181).
- **Kategori:** 6.

Sahip, bu fotoğraflardaki ürün kodlarını (özellikle cephe apliği ve gömme spot) bildirirse `data/home.ts`'te ilgili noktaya `productId` eklemek yeterli.

## Bento karolarındaki uygulama fotoğrafları

Ürün grupları (Bento) karosu hover'da grubun uygulama fotoğrafına geçer. Fotoğraf yalnız o ürün tipi gerçekten görünüyorsa eklendi (`data/categories.ts › APPLICATION_PHOTOS`).

| Grup | Fotoğraf | Görünen |
|---|---|---|
| Ray Spot | `spaces/store` (proje: uygulamalarimiz-1) | Raylı spotlar, mağaza tavanı |
| Sıva Altı | `spaces/corridor` (proje: uygulamalarimiz-10) | Tavanda gömme spotlar |
| Sarkıt | `spaces/restaurant` | Hasır sarkıtlar |
| Dış Mekan | `spaces/outdoor` | Cephe aplikleri |
| Aplik | `spaces/lobby` | Duvar aplikleri |
| Abajur ve Lambader | `spaces/lobby` | Abajurlar |
| Lineer | `spaces/office` | Halka / lineer sarkıtlar |
| Endüstriyel | `spaces/industrial` | Üretim tesisi |

**Fotoğrafı olmayanlar:** Sıva Üstü, Magnet, Bronz Koleksiyon, Acil Aydınlatma. Hover'da yalnız ürün ışığı yanıyor; uygun fotoğraf gelince tabloya eklenecek.
