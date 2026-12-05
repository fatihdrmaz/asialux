# A2 — Rakamlar ve referans markalar bandı

⚠️ **DEGRADED: single-context** (orkestrasyon kuralı gereği alt-ajan yok).

- **Kapsam:** Yalnız `/tr/preview/a2` sayfasındaki rakam ve referans bandı. Diğer sayfalara dokunulmadı.
- **Varyant seçimi:** `?band=1` (varsayılan) ve `?band=2`.
- **A1:** Eski bant olduğu gibi kaldı.

## Önce (`band-0-before.webp`, sahibin işaretlediği hâl)

**Layout değerlendirmesi** (Impeccable `layout` soruları):
- **Okuma sırası:** Bulanık bakışta 4 rakam okunuyor, logolar kayboluyor. İkincil öğe olarak bile algılanmıyor.
- **Gruplama:** İki bölüm araya giren bir çizgiyle ayrılmış. "Rakamlar" ile "markalar" arasında anlam bağı kurulmamış.
- **Ritim:** Her rakam aynı genişlikte bir kolonda, aralarında geniş boşluk. Tek bir aralık değeri tekrarlanıyor.
- **Yapı ve hiza:** Etiket konteynerin içinde, logo şeridi tam genişlikte. Sol kenarlar birbirini tutmuyor.
- **Yoğunluk:** Logolar 44 px yükseklikte, %70 opaklıkta ve gri tonlu. Boylar tutarsız: Bluemint ince bir çizgi, Gratis dolu bir leke. Bluemint neredeyse görünmüyor.

**Heuristik puanları** (bölüm düzeyi; Persuade; H5, H7, H9 ve H10 bu bölüm için n/a):

| # | Heuristic | Önce |
|---|---|---|
| 1 | Visibility | 3 |
| 2 | Real world match | 3 |
| 3 | Control | 3 (şerit hover'da duruyor) |
| 4 | Consistency | **2** (hiza uyumsuzluğu) |
| 6 | Recognition | **2** (logolar okunmuyor) |
| 8 | Aesthetic & minimalist | **1** (boş, hiyerarşisiz, sıradan) |
| | **Toplam** | **14/24 (%58)**, Acceptable |

**Öncelikli bulgular:**

| ID | P | Bulgu |
|---|---|---|
| B1 | P1 | Logolar okunmuyor ve optik boyları tutarsız (Bluemint, Gratis). |
| B2 | P1 | Hiza uyumsuzluğu: etiket konteynerde, şerit tam genişlikte. |
| B3 | P2 | Rakamlar hero hizasına bağlı değil; bölüm boşlukta yüzüyor. |
| B4 | P2 | Rakamlar bağlamsız; sayı yalnız başına duruyor. |
| B5 | P2 | Bölümün markanın ışık temasıyla bir bağı yok. |

## Ortak düzeltmeler (iki varyant)

**Logo hazırlığı** (Python/Pillow, tek seferlik):
- Her logo beyaz zeminden arındırıldı ve mürekkebe göre kırpıldı.
- İki sürüm üretildi (`public/images/references/norm/`):
  - **mono:** koyu gri #2B2F36
  - **color:** orijinal renkler
- Görüntüleme boyutu **mürekkep yoğunluğu ve en-boy oranına göre optik olarak eşitlendi**: aynı görsel ağırlık; yüksekliğe göre değil. Gratis küçüldü, Chamada ve Giovanni büyüdü, Bluemint 168 px genişlikte okunur hâle geldi.
- Gratis'in balonun içindeki beyaz yazısı korundu: zemin, kenarlardan taşan dolguyla (flood fill) ayrıldı.
- Hover'da orijinal renge 0.5 sn'lik geçiş.

**Rakamlar:**
- Hero ile aynı sol hiza.
- Mürekkep üst çizgi.
- Etiketler aynen: "Ülkeye ihracat", "Tamamlanan proje", "Yıllık tecrübe", "Ürün çeşidi".
- Altında kısa, sitede zaten bulunan bilgiye dayalı bağlam: "İstanbul'dan ihracat", "Konuttan üretim tesisine", "2005'ten bu yana", "12 ürün grubunda".
- CountUp korundu; yükseklik sabit (CLS yok).

## Sonra

### Band 1 — "Künye" (`band-1-desktop.webp`, `band-1-mobile.webp`)
**Tarif:** Hero ile aynı 5/7 ızgarada, solda 2×2 büyük rakam, sağda aynı yükseklikte uzanan sabit logo ızgarası (tek renk, hover'da renkli) ve son hücrede "Uygulamalarımız" bağlantısı.

| # | Sonra | Not |
|---|---|---|
| 1 | 3 | — |
| 2 | 3 | — |
| 3 | 3 | — |
| 4 | **4** | İki blok üstten ve alttan hizalı; başlıklar aynı çizgide. |
| 6 | **4** | Yedi logo sabit duruyor, hepsi okunur. |
| 8 | **3** | Sıkı ve düzenli. Sakin, ama "an" yaratmıyor. |
| | **20/24 (%83)**, Good | |

### Band 2 — "Işık altında" (`band-2-desktop.webp`, `band-2-mobile.webp`)
**Tarif:** Tam genişlik koyu proje bandında, raydaki spot bant görünür olunca yanıyor ve huzmesi sayan rakamların üstüne düşüyor. Altındaki açık şeritte etiket ile yavaş, hover'da duran tek renkli logo döngüsü aynı konteynerde hizalı.

| # | Sonra | Not |
|---|---|---|
| 1 | 3 | — |
| 2 | 3 | — |
| 3 | 3 | Döngü hover'da duruyor. |
| 4 | **4** | Etiket ve şerit aynı konteynerde, 3/9 kolon. |
| 6 | **3** | Logolar okunur, ama hareket hâlinde. |
| 8 | **4** | A2'nin ışık temasını sürdüren tek bir "an". |
| | **20/24 (%83)**, Good | |

**Mekanik kontrol:**
- `impeccable detect`: iki varyant, 1280 ve 390 genişlikte **0 bulgu**.
  - Band 2'deki ilk sıcak `radial-gradient` havuzu "spotlight glow" olarak işaretlenmişti; doğrusal ılık tona çevrildi.
- Yatay taşma yok.

**Ek düzeltme:** LogoLoop, mobilde otomatik ızgara kolonu içeriğe göre büyüdüğü için sonsuz güncelleme döngüsüne giriyordu ("Maximum update depth exceeded").
- Kolon `grid-cols-1` + `min-w-0` ile sabitlendi.
- `logos` ve `renderItem` modül seviyesinde sabit referans yapıldı. Aynı koruma A1'in referans şeridine de uygulandı.

## Açık kalanlar
- **Giovanni Gentile:** Kaynak PNG'de "G" simgesinin solu zaten kırpık. Düzgün sonuç için sahipten vektör (SVG) logolar istenmeli. Bu, tüm logolar için en temiz çözüm olur.
- **Band 2'nin koyu bandı ve teklif kartı:** İkisi aynı sayfada; aralarındaki açık logo şeridi ayırıyor, ama ikisi de koyu. Sahip Band 2'yi seçerse teklif kartının tonu yeniden değerlendirilebilir.
