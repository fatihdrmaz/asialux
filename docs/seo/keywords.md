# Anahtar kelime ve içerik planı (2026-12-06)

## Önce okuyun: veri kaynağı ve sınırlar

- **Arama hacmi ölçülmedi.** Ücretli araç (Ahrefs, Semrush, Google Ads Anahtar Kelime Planlayıcı) kullanılmadı; bu belgede
  hiçbir hacim rakamı yok. "Öncelik" sütunu **gerekçeli tahmindir**: iş değeri (B2B teklif getirme olasılığı) ×
  ulaşılabilirlik (rakip türü, mevcut içerik).
- **Kanıt sütunu (AC):** ✓ = sorgu Google otomatik tamamlamada görüldü (2026-12-06; TR `gl=tr`, EN `gl=gb`,
  AR `gl=sa`). Otomatik tamamlama yalnız sorgunun **gerçekten arandığını** gösterir, ne kadar arandığını göstermez.
  — = denenmedi ya da görülmedi (teknik terimlerde normal).
- Search Console bağlandıktan 4–6 hafta sonra bu liste gerçek gösterim / tıklama verisiyle yeniden sıralanmalı
  (search-console.md › Sorgular).

## Otomatik tamamlamadan çıkan dersler

| Gözlem | Anlamı | Ne yapılmalı |
| --- | --- | --- |
| "ray spot **dwg**", "lineer aydınlatma **dwg**", "sarkıt aydınlatma **dwg**", "acil aydınlatma armatürü **dwg**", "track spotlight **cad block**", "magnetic track light **cad block**" | Mimarlar çizim dosyası arıyor. Asialux'ta 420 ZIP (2D / 3D çizim) var ama arama motoruna görünür bir sayfası yok | **"DWG / 2D-3D çizim kütüphanesi"** sayfası (grup başına çizim listesi, ürüne bağlantı). En yüksek B2B fırsatı |
| "led ray spot armatür **pozu**", "lineer armatür **pozu**", "yüksek tavan armatürü **poz**", "sıva altı led li dairesel downlight armatür **poz**" | Müteahhit / proje ekipleri birim fiyat poz numarası arıyor | Sahip doğrularsa ürün ↔ poz karşılık tablosu (yalnız doğru eşleşmeler) |
| "… fiyat", "… fiyatları", "trendyol", "koçtaş" | Perakende / fiyat niyeti; e-ticaret siteleri baskın | Hedeflenmez. Grup sayfalarında "proje fiyat teklifi" çağrısı yeterli |
| "magnet ray **sıva altı**", "magnet ray **sıva üstü**", "magnet ray **montajı**", "ölçüleri" | Magnet ray'de montaj tipi ve kurulum soruları | Magnet grup girişi + SSS (aşağıda taslak) |
| "sıva altı spot **ölçüleri**", "**kasası**", "sıva altı spot **kesim**" | Kesim ölçüsü kritik bilgi | Ürün sayfasında kesim ölçüsü satırı (veri varsa), grup SSS |
| "ugr 19 **nedir**", "cri 90 ne demek", "cri 90 ray spot" | Teknik terimler TR'de az ama var; EN'de daha çok ("ugr 19 downlight", "macadam 3 step") | Blog: UGR, CRI, MacAdam yazıları |
| TR "macadam" → yalnız "macadamia" | Türkçe'de "MacAdam" araması yok denecek kadar az | TR'de "renk tutarlılığı (MacAdam)" diye yazılır; EN'de hedeflenir |
| AR "سبوت لايت **ضد التوهج**" (kamaşmasız), "سبوت مدفون في الجبس" (alçıpana gömme), "سبوت تراك ماجنتك" | Körfez pazarında kamaşma kontrolü ve alçıpan montajı aranıyor | AR başlık / girişlerde "ضد التوهج" (UGR) ve "مدفون" kullanılmalı |
| EN "turkish lighting manufacturers", "lighting manufacturer in turkey", "lighting suppliers in turkey" | İhracat alıcısı tedarikçi arıyor | EN Hakkımızda / ihracat sayfası bu niyete göre (üretim yeri yazılmadan "Turkish manufacturer" ifadesi sahip onayına bağlı) |
| AR "هاي باي" → "هاي باي ماما" vb. | Arapça'da "high bay" transliterasyonu aydınlatma bağlamında değil | AR endüstriyel için "كشاف مستودعات" / "إضاءة المصانع" (doğrulanmadı, test edilmeli) |

## Terim önerileri (grup adları)

Grup adları (menü, H1) şu an: EN "Ray Spot", "Magnet", "Recessed"; AR "راي سبوت", "مغناطيسي", "مدمج". Arama dili farklı:

| Grup | TR (aranan) | EN önerisi | AR önerisi | Not |
| --- | --- | --- | --- | --- |
| ray-spot | Ray Spot ✓ | **Track Spotlights** ✓ | **سبوت تراك** ✓ | EN "Ray Spot" İngilizce'de aranmıyor |
| magnet | Magnet Ray Spot ✓ | **Magnetic Track Lighting** ✓ | **إضاءة مسار مغناطيسي** ✓ | |
| recessed | Sıva Altı Spot ✓ | Recessed Downlights ✓ | **سبوت مدفون / داون لايت** ✓ | "مدمج" yerine Körfez'de "مدفون" |
| surface-mounted | Sıva Üstü Spot ✓ | Surface-Mounted Downlights ✓ | سبوت سطحي (—) | |
| linear | Lineer Aydınlatma ✓ | Linear Pendant / Linear Lighting ✓ | اضاءة لينير ✓ | |
| pendant | Sarkıt Aydınlatma / Sarkıt Avize ✓ | Pendant Lights ✓ | اضاءة معلقة ✓ / ثريات ✓ | |
| outdoor | Dış Mekan Aydınlatma ✓ | Outdoor Wall Lights / Bollard Lights ✓ | اضاءة خارجية ✓ | |
| emergency-lighting | Acil Aydınlatma Armatürü ✓ | Emergency Exit Signs ✓ | اضاءة طوارئ ✓ | |

PR #5 yalnız `<title>` etiketlerinde bu terimleri kullanır; menü / H1 adlarını değiştirmek sahip kararı (marka dili).

## Ürün grubu bazında hedef aramalar

Niyet: **T** ticari araştırma (model / tedarikçi arıyor) · **B** bilgi · **N** navigasyon (marka / kod) · **P** fiyat /
perakende. Hedef sayfa: grup = `/products/<grup>`, ürün = ürün sayfası, blog = yeni yazı, DWG = önerilen çizim sayfası.

### Ray spot (`/products/ray-spot`, 39 ürün)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | ray spot, ray spot modelleri, ray spot aydınlatma | ✓ | T | grup | Yüksek |
| TR | led ray spot armatür | ✓ | T | grup | Yüksek |
| TR | ray spot dwg | ✓ | T (mimar) | DWG + ürün | Yüksek |
| TR | led ray spot armatür pozu | ✓ | T (müteahhit) | grup / poz tablosu | Orta |
| TR | cri 90 ray spot, ray spot 3000k, mağaza aydınlatma spotları | ✓ | T | grup + blog 3 | Orta |
| TR | trifaze ray spot, monofaze ray spot | — | T | grup (SSS) | Orta |
| TR | MR 1001, "mr 1020 ray spot" (kod) | — | N | ürün | Yüksek (kopya içerik çözülmeden zor) |
| EN | track spotlight, led track spotlights | ✓ | T | grup | Yüksek |
| EN | track spotlight cad block | ✓ | T | DWG | Orta |
| EN | cri 90 track light | ✓ | T | grup + blog | Orta |
| AR | سبوت تراك، سبوت تراك لايت، سبوت تراك اسود / ابيض | ✓ | T | grup | Yüksek (Arapça'da masialux yok) |

### Magnet ray (`/products/magnet`, 15 ürün)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | magnet ray, magnet ray spot, magnet ray aydınlatma | ✓ | T | grup | Yüksek |
| TR | magnet ray sıva altı / sıva üstü, magnet ray spot sıva üstü | ✓ | T | grup (SSS) | Yüksek |
| TR | magnet ray montajı, magnet ray spot ölçüleri | ✓ | B | grup SSS + blog 4 | Orta |
| TR | 48v magnet ray, magnet ray sarkıt, magnet lineer | — | T | grup | Orta |
| EN | magnetic track light, magnetic track lighting system | ✓ | T | grup | Yüksek |
| EN | magnetic track light cad block | ✓ | T | DWG | Orta |
| AR | اضاءة مسار مغناطيسي، سبوت تراك ماجنتك، اضاءة مغناطيسية معلقة | ✓ | T | grup | Yüksek |

### Sıva altı (`/products/recessed`, 140 ürün — en geniş grup)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | sıva altı spot, sıva altı spot modelleri, sıva altı spot aydınlatma | ✓ | T | grup | Yüksek |
| TR | sıva altı downlight armatür, sıva altı led downlight | ✓ | T | grup | Yüksek |
| TR | sıva altı spot ölçüleri, sıva altı spot kasası | ✓ | B | grup SSS + blog 5 | Orta |
| TR | ugr 19 sıva altı spot, kamaşmasız spot, trimless spot | — | T | grup + blog 1 | Orta |
| TR | baffle tavan aydınlatma (MBF serisi) | ✓ (baffle tavan) | T | ürün / grup | Düşük |
| EN | recessed downlight, recessed downlight led | ✓ | T | grup | Yüksek |
| EN | ugr 19 downlight, anti-glare downlight | ✓ / — | T | grup + blog 1 | Orta |
| AR | سبوت مدفون، سبوت مدفون في الجبس، سبوت لايت ضد التوهج، داون لايت | ✓ | T | grup | Yüksek |

### Sıva üstü (`/products/surface-mounted`)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | sıva üstü spot, sıva üstü spot modelleri, sıva üstü spot kare / yuvarlak | ✓ | T | grup | Yüksek |
| TR | sıva üstü downlight, sıva üstü led armatür | — | T | grup | Orta |
| EN | surface mounted downlight, surface mounted downlight black / square | ✓ | T | grup | Orta |
| AR | سبوت سطحي، داون لايت سطحي | — | T | grup | Orta |

### Lineer (`/products/linear`, Nora serisi)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | lineer aydınlatma, lineer aydınlatma armatürü, lineer aydınlatma modelleri | ✓ | T | grup | Yüksek |
| TR | lineer aydınlatma dwg, lineer aydınlatma ölçüleri | ✓ | T | DWG / grup | Orta |
| TR | lineer armatür pozu, ofis aydınlatma sıva üstü | ✓ | T | grup | Orta |
| TR | lineer aydınlatma nedir | ✓ | B | blog | Düşük |
| EN | linear pendant light, linear pendant light fixture | ✓ | T | grup | Orta |
| AR | اضاءة لينير، اضاءة لينير سقف | ✓ | T | grup | Orta |

### Sarkıt (`/products/pendant`, 140 ürün, özel koleksiyon)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | sarkıt aydınlatma, sarkıt aydınlatma modelleri, sarkıt avize, sarkıt avize modelleri | ✓ | T / P | grup | Orta (perakende ağır) |
| TR | sarkıt aydınlatma ofis, sarkıt aydınlatma armatürleri | ✓ | T | grup | Yüksek |
| TR | otel aydınlatma armatürleri, kafe / restoran sarkıt aydınlatma, projeye özel avize | ✓ / — | T | grup + /applications | Yüksek (özel tasarım vurgusu) |
| EN | led pendant lights, pendant lights for restaurant / hotel | ✓ | T | grup | Orta |
| AR | اضاءة معلقة، ثريات مودرن، اضاءة معلقة مودرن | ✓ | T | grup | Orta |

### Aplik (`/products/wall-light`)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | aplik modelleri, aplik lamba modelleri, duvar apliği | ✓ | P / T | grup | Düşük (perakende) |
| TR | otel koridor aplik, dekoratif duvar aplik | — | T | grup | Orta |
| EN | wall lights, indoor wall sconces | — | T | grup | Düşük |
| AR | اضاءة جدارية داخلية | ✓ | T | grup | Orta |

### Dış mekân (`/products/outdoor`, 74 ürün)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | dış mekan aydınlatma armatürü, dış mekan aplik, dış mekan aplik modelleri | ✓ | T | grup | Yüksek |
| TR | ip65 duvar aplik, ip65 dış mekan aplik | ✓ | T | grup | Orta (yalnız IP65 ürünler doğrulanırsa) |
| TR | bahçe aydınlatma armatürleri, kazıklı çim armatürü, bahçe aydınlatma direği | ✓ | T | grup (alt filtre) | Orta |
| TR | cephe aydınlatma armatürü, çift yönlü aplik | — | T | grup | Orta |
| EN | outdoor wall lights, ip65 outdoor wall lights, bollard lights | ✓ | T | grup | Orta |
| AR | اضاءة خارجية للواجهات، إضاءة خارجية جدارية، اضاءة خارجية للحديقة | ✓ | T | grup | Yüksek |

### Endüstriyel (`/products/industrial-lighting`)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | endüstriyel aydınlatma armatürleri, endüstriyel led aydınlatma | ✓ | T | grup | Orta |
| TR | yüksek tavan armatürü led, etanj armatür, etanj armatür 120 cm | ✓ | T | grup / ürün | Orta |
| TR | yüksek tavan armatürü poz, etanj armatür pozu | ✓ | T | grup | Orta |
| EN | high bay led lights, led high bay fixtures | ✓ | T | grup | Düşük (yoğun rekabet) |
| AR | كشافات مستودعات، اضاءة مصانع | — | T | grup | Düşük |

### Acil aydınlatma (`/products/emergency-lighting`, Yamas serisi)

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | acil aydınlatma armatürü, exit yönlendirme armatürü | ✓ | T | grup | Orta |
| TR | acil aydınlatma armatürü yönetmeliği, acil aydınlatma armatürü dwg | ✓ | B / T | blog 7 + DWG | Orta |
| EN | emergency exit sign, emergency exit sign with lights | ✓ | T | grup | Düşük |
| AR | اضاءة طوارئ، اضاءة مخرج طوارئ، وحدة اضاءة طوارئ | ✓ | T | grup | Orta |

### Abajur / lambader ve bronz koleksiyon

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | abajur modelleri, lambader modelleri | ✓ | P | grup | Düşük (perakende, IKEA vb.) |
| TR | bronz ray spot, bronz renk ray spot | ✓ | T | bronz grup | Orta (niş, rekabet az) |
| EN | bronze track light, bronze downlight | — | T | bronz grup | Düşük |

### Marka ve kurumsal

| Dil | Sorgu | AC | Niyet | Hedef | Öncelik |
| --- | --- | --- | --- | --- | --- |
| TR | asialux, asialux aydınlatma | — | N | ana sayfa | Yüksek (hemen) |
| TR | mimari aydınlatma, mimari aydınlatma projesi | ✓ | T / B | ana sayfa + /applications | Orta |
| TR | aydınlatma firmaları istanbul | ✓ | T | ana sayfa / iletişim (GBP) | Orta |
| EN | turkish lighting manufacturers, lighting manufacturer in turkey, lighting suppliers in turkey | ✓ | T | EN ana sayfa / hakkımızda | Yüksek (ihracat) |
| EN | architectural lighting manufacturers | ✓ | T | EN ana sayfa | Düşük (küresel rekabet) |
| AR | شركات اضاءة تركية | — | T | AR ana sayfa | Orta |

## Kategori sayfası taslakları (içerik önerisi — PR'a girmedi)

Yerleşim önerisi: grup sayfasında ürün listesinin **altında** (ürünler ilk ekranda kalsın) 120–200 kelimelik giriş +
4–6 soruluk SSS; SSS sayfada görünür olmalı (FAQPage yapısal verisi Google'da artık yalnız resmî / sağlık sitelerinde
zengin sonuç veriyor; işaretlenebilir ama zengin sonuç beklenmemeli). Köşeli parantezli değerler **sahip / teknik ekip
tarafından doğrulanmadan yayımlanmamalı**.

### Taslak 1 — Sıva Altı (`/products/recessed`)

**Başlık (H2):** Sıva altı LED spot ve downlight seçerken

Sıva altı armatürler asma tavanın içine gömülür ve tavanla aynı hizada kalır; ışık kaynağı görünmeden mekâna düzenli
bir aydınlık verir. Asialux sıva altı grubunda Viggo, Tesca, Mattia, Noya, Alba ve Lena gibi serilerde 140 model var:
sabit ve yönlendirilebilir spotlar, downlight'lar ve baffle tavan çözümleri.

Projede doğru modeli seçmek için üç değere bakın: **kesim ölçüsü** (tavandaki delik çapı; ürün sayfasındaki teknik
föyde), **ışık akısı ve huzme açısı** (koridor ve genel aydınlatmada geniş, vitrin ve vurgu için dar açı) ve **kamaşma
kontrolü**. Ofis, toplantı odası ve eğitim alanlarında UGR < 19 değerini sağlayan modeller göz konforu için önerilir
[hangi serilerin UGR < 19 olduğu doğrulanmalı]. Renk sıcaklığı 2700 K, 3000 K, 4000 K ve 6500 K seçeneklerinden
projenin tamamında aynı tutulmalı; gövde rengi siyah, beyaz ya da RAL koduna göre seçilebilir.

Her ürünün datasheet'i, montaj kılavuzu ve 2D / 3D çizim dosyaları ürün sayfasından indirilebilir. Adet, mekân ve
tavan detayını paylaşın; teknik ekibimiz projeye uygun modeli ve teklifi hazırlasın.

**Sık sorulan sorular**

1. *Sıva altı spot için tavanda ne kadar boşluk gerekir?* — Gömme derinliği modele göre değişir; her ürünün teknik
   föyünde gövde yüksekliği ve kesim ölçüsü yazar. Alçıpan tavanda genellikle [x–y cm] boşluk yeterlidir
   [teknik ekip doğrulamalı].
2. *Downlight ile spot arasındaki fark nedir?* — Downlight geniş ve homojen genel aydınlatma verir; spot daha dar
   huzmeyle bir noktayı vurgular, birçok modelde yönü ayarlanabilir.
3. *UGR < 19 ne demek, ne zaman gerekir?* — UGR, armatürün göz kamaştırma derecesidir. 19 ve altı, EN 12464-1'in
   ofis ve okuma / yazma alanları için verdiği sınırdır.
4. *Kısılabilir (dim) model var mı?* — [DALI / triyak dim seçeneği olan seriler listelenmeli].
5. *Çizim dosyalarını nereden indirebilirim?* — Ürün sayfasındaki "İndirilebilir ürün medyası" bölümünden 2D / 3D
   çizim ve datasheet.
6. *Toplu proje teklifi nasıl alınır?* — İletişim formu ya da WhatsApp üzerinden ürün kodu, adet ve teslim yerini
   iletin.

### Taslak 2 — Magnet Ray (`/products/magnet`)

**Başlık (H2):** Magnet ray sistemi: spotu istediğiniz yere taşıyın

Magnet ray sistemlerinde armatürler raya mıknatısla tutunur; vida ya da adaptör gerekmeden ray boyunca kaydırılabilir,
çıkarılıp başka bir modelle değiştirilebilir. Bu esneklik, ürün düzeni sık değişen mağazalar, showroom'lar, galeriler
ve konutta mutfak / salon aydınlatması için idealdir.

Asialux magnet grubunda yönlendirilebilir spotlar, lineer modüller ve sarkıt seçenekleri aynı ray üzerinde
birleştirilebilir. Sistem 48 V DC ile çalışır; ray beslemesi bir sürücü üzerinden yapılır, bu nedenle toplam güç
sürücü kapasitesine göre planlanmalıdır. Ray tipi tavana göre seçilir: asma tavanda sıva altı (gömme) ray, beton
tavanda sıva üstü ray, yüksek tavanlarda sarkıt askılı ray [Asialux'un sunduğu ray tipleri ve sürücü kapasiteleri
doğrulanmalı].

Ürün sayfalarında her modülün gücü, ışık akısı ve renk sıcaklığı (2700–6500 K) yazar; datasheet ve çizimler
indirilebilir. Ray uzunluğu, köşe / bağlantı parçaları ve modül adedini paylaşın, sistemi birlikte planlayalım.

**Sık sorulan sorular**

1. *Magnet ray ile klasik ray spot arasındaki fark nedir?* — Klasik ray spot 220 V raya adaptörle takılır; magnet
   sistemde modüller düşük gerilimli (48 V) raya mıknatısla tutunur, daha ince ray ve daha esnek yerleşim sağlar.
2. *Sıva altı mı sıva üstü magnet ray mı seçmeliyim?* — Asma tavan varsa sıva altı ray tavanla aynı hizada kalır;
   tavan beton ya da tadilat sınırlıysa sıva üstü ray kullanılır.
3. *Bir rayda kaç armatür çalışır?* — Toplam güç sürücünün kapasitesini aşmamalıdır; örnek: [x W sürücü ile y adet
   z W spot] [doğrulanmalı].
4. *Magnet ray montajı zor mu?* — Ray ve sürücü elektrik tesisatçısı tarafından bağlanır; modüller sonradan elle
   takılır, çıkarılır.
5. *Renk sadakati (CRI) değeri nedir?* — Ürün sayfasındaki teknik tabloda yazar. **Not:** magnet ürünlerinin teknik
   tablosunda şu an "CRI 80" yazıyor, ana sayfada "CRI > 90" iddiası var; yayından önce tutarlı hâle getirilmeli
   (audit.md P1-7).

## 10 blog konusu (B2B, teknik)

Her yazı: 900–1.500 kelime, yazar adı ve unvanı (teknik ekipten biri), gerçek proje fotoğrafı, ilgili grup ve ürünlere
2–4 bağlantı, sonunda teklif çağrısı. Önce TR yazılıp insan kontrollü EN / AR'ye çevrilmeli.

| # | Başlık (TR) | Hedef aramalar | Okuyucu | Bağlantı verilecek sayfa |
| --- | --- | --- | --- | --- |
| 1 | UGR nedir? Ofis ve eğitim alanlarında UGR < 19 nasıl sağlanır | ugr 19 nedir ✓, ugr 19 downlight ✓, kamaşmasız aydınlatma | Mimar, mühendis | sıva altı, lineer |
| 2 | MacAdam elipsi ve 3-step renk tutarlılığı: aynı projede neden tüm armatürler aynı tonda olmalı | macadam 3 step ✓ (EN), renk tutarlılığı | Mimar, iç mimar | ray spot, magnet |
| 3 | CRI ve R9: mağaza, otel ve restoranda renkleri doğru göstermek | cri 90 ne demek ✓, cri 90 ray spot ✓ | İç mimar, perakende | ray spot, magnet |
| 4 | Magnet ray sistemi projelendirme rehberi: ray tipi, 48 V sürücü, güç hesabı | magnet ray montajı ✓, magnet ray sıva altı ✓ | Mimar, elektrik proje | magnet |
| 5 | Sıva altı spot kesim ölçüleri ve asma tavan detayı (DWG indirmeli) | sıva altı spot ölçüleri ✓, kasası ✓, dwg ✓ | Mimar, müteahhit | sıva altı, DWG sayfası |
| 6 | Dış mekân armatüründe IP ve IK sınıfları: IP65, IP67 ne zaman gerekir | ip65 duvar aplik ✓, ip65 outdoor wall lights ✓ | Peyzaj mimarı, müteahhit | dış mekân |
| 7 | Acil aydınlatma ve yönlendirme armatürleri: yönetmelik, süre ve yerleşim | acil aydınlatma armatürü yönetmeliği ✓ | Müteahhit, yangın danışmanı | acil |
| 8 | DALI, 1-10 V ve triyak: otel ve ofis projelerinde dim seçimi | dali aydınlatma, dimmable downlight | Elektrik proje, otel | sıva altı, lineer, magnet |
| 9 | Mağaza aydınlatması: huzme açısı, lüks seviyesi ve ray spot yerleşimi | mağaza aydınlatma spotları ✓, mağaza aydınlatması nasıl olmalı ✓ | Perakende, iç mimar | ray spot, magnet |
| 10 | LED armatür teknik föyü nasıl okunur: lümen, verim (lm/W), L70 / L80, sürücü, garanti | led armatür seçimi, datasheet | Satın alma, bayi | tüm gruplar |

Ek fırsat (yazı değil, sayfa): **DWG / 2D-3D çizim kütüphanesi** — grup başına çizim listesi; ürün sayfalarına bağlantı;
EN "CAD blocks" başlığıyla. Mevcut 420 ZIP dosyası Asialux markalı olarak yerelleştirilince indekslenebilir hâle getirilmeli.
