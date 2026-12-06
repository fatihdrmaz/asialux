# Sarkıt, aplik, abajur / lambader metin zenginleştirme (madde 31-2)

Bu belge, sarkıt, aplik ve abajur / lambader ürünlerinin alt başlık + açıklama metinlerine eklenen **her bilginin kaynağını** listeler. Aynı turda, daha önce bilgi olmadığı için metni yazılmayan 97 ürün de (sarkıt 77, abajur / lambader 5, endüstriyel 11, ray spot 3, magnet 1) dolduruldu.

## Kural

- Kaynak sırası: (1) sitede zaten yazan veri, (2) masialux.com'da **aynı ürün kodunun** kaydı (`/api/products/<id>`) ya da datasheet'i, (3) masialux'ta da yoksa ürün fotoğrafında **açıkça görünen** özellik.
- Kaynaktan **bilgi** alındı (model adı, gövde malzemesi, duy / ışık kaynağı, askı tipi, cam / difüzör, IP, güç, ışık akısı, ışık açısı, çap, renk); **cümle alınmadı**. Metin kendi kalıp havuzumuzdan kuruldu.
- Fotoğraftan yalnız biçim, başlık sayısı, gövde / kap görünümü, fotoğraftaki örneğin rengi ve fotoğrafa basılı ölçü çizimi alındı. Malzeme (cam, metal, kumaş, ahşap) fotoğraftan **yazılmadı**; renk, "fotoğraftaki örnek" diye belirtildi.
- Sitedeki değer ile kaynak çelişiyorsa sitedeki değer korundu, kaynak değeri yazılmadı (aşağıda "Çelişkiler").
- Masialux adı sitede geçmez; EN / AR metinleri yeni TR metinden makine çevirisi katmanıdır (`status: machine`, `docs/translations/review-*.csv`).

## Ölçüm (alt başlık + açıklama; önce = canlı, sonra = bu dal)

| | Önce | Sonra |
| --- | --- | --- |
| Dalga 5 kümesi (140 ürün): benzerliği > 0,50 çift | 186 | **0** |
| Dalga 5 kümesi: benzerlik ort. / en yüksek | 0,157 / 0,57 | 0,133 / 0,49 |
| Tüm kapsam (237 ürün): benzerliği > 0,50 çift | 186 | **0** |
| Tüm kapsam: en yüksek benzerlik | 0,57 | 0,49 |
| Metni boş ürün | 97 | **0** |
| Metin kelime sayısı | 3.910 | 6.244 |
| Masialux ile birebir (≥ 4 kelimelik cümle) TR | %0 | **%0** |
| Masialux ile birebir EN (İngilizce açıklamaya karşı) | — | **%0** |

Yöntem: `duplicate-content.md` ile aynı (3 kelimelik dizi Jaccard benzerliği; birebir = ≥ 4 kelimelik cümle kaynak metinde aynen geçiyor mu). Benzerlik, kodu / model adı farklı ama bilgisi aynı ürünlerde kaçınılmaz ortak kalıplardan gelir; 0,50 üstü çift kalmadı.

## Kaynak dağılımı

| Kaynak | Ürün |
| --- | --- |
| masialux, aynı kod (API kaydı) | 122 |
| masialux, aile kodu (MS 162 → MS 162-1…4, MS 769 → MS 769-1 / -2, MR 1071 / 1081 / 1090 → -x varyant kayıtları) | 9 |
| datasheet (sitedeki indirme, aynı kod) | 21 |
| fotoğraf (masialux'ta kod yok) | 85 |
| **Toplam** | **237** |

Eklenen bilgi satırı: IP 129, model adı 127, gövde 105, ışık kaynağı / duy 98, biçim 85, fotoğraftaki renk 58, yüzey 30, gövde rengi 28, askı 27, renk sıcaklığı 17, başlık sayısı 13, cam / difüzör 12, ölçü 11, çap 7, özellik 5, güç 4, ışık akısı 4, ışık açısı 4 (toplam 764).

## Masialux'ta bulunamayanlar (fotoğraftan dolduruldu)

ME 1000, ME 152, ME 154, ME 155, ME 156, ME 158, ME 159, ME 160, ME 161, ME 163, ME 164, ME 165, ME 166, ME 173, ME 175, ME 188, ME 324, ME 325, ME 326, ME 328, ME 331, ME 334, ME 335, ME 753, ME 755, ME 756, ME 757, ME 993, ME 994, ME 995, ME 996, ME 999, ME 186, MS 154, MS 155, MS 205, MS 219, MS 220, MS 220-1, MS 221, MS 223, MS 224, MS 230, MS 231, MS 249, MS 258, MS 260, MS 275, MS 277, MS 711, MS 712, MS 713, MS 715, MS 719, MS 730, MS 731, MS 732, MS 733, MS 735, MS 735-1, MS 738, MS 748, MS 907, MS 908, MS 908-1, MS 911, MS 912, MS 913, MS 914, MS 919, ME 147, ME 186, ME 231, MRM 300-60, MK 200, MK 300, MK 400, MO 100-120, MO 100-60, MO 101-120, MO 101-60, MYT 100, MYT 101, MYT 102, MYT 103 (85 ürün). Bunlarda kod masialux ürün listesinde ve sitedeki indirme klasöründe yok; yalnız fotoğrafta açıkça görünen biçim / başlık sayısı / renk / ölçü çizimi yazıldı.

## Çelişkiler (uygulanmadı, sitedeki değer korundu)

- **Gövde rengi listesi** (113 ürün, çoğu sarkıt): sitede beyaz / bakır / altın / gümüş / RAL, masialux'ta siyah / beyaz / bakır / altın / krom / RAL. Renk seçicisi ve metindeki renkler değiştirilmedi. Sitede rengi hiç olmayan aplik / ürünlerde masialux renkleri metne eklendi (tabloda "gövde rengi").
- **ME 193** duy: sitede 1 x E27, masialux'ta E14 → E27 korundu.
- **ME 992** gövde / ışık kaynağı: sitede metal kaplamalı gövde + 1 x E27, masialux'ta mermer gövde + gizli LED arka aydınlatma → yalnız model adı ve renk eklendi.
- **ME 240** ışık kaynağı: sitede 1 x E27, masialux'ta LED ışık kaynağı + homojen ışık dağılımı → bu iki kalem yazılmadı (yalnız "ayarlanabilir başlık" eklendi).
- **ME 240, ME 990, ME 991, ME 998** gövde: sitede "metal kaplamalı gövde", masialux'ta "alüminyum gövde" → sitedeki ifade korundu.
- **MS 190** datasheet'inde iki Ø değeri (19 / 44 cm) var, hangisinin gövde olduğu belli değil → çap yazılmadı. Diğer datasheet çizimlerindeki Ø'süz ölçüler (yükseklik / genişlik ayrımı belli değil) yazılmadı.
- Ray spot MR 1071 / 1081 / 1090: masialux'ta yalnız -x varyant kayıtları var; güç / lümen / açı değerleri varyantların birleşimi olarak "seçenek" diye yazıldı.

## Örnekler

**MS 162-1**  
- Önce: MS 162-1: Özel Koleksiyon'dan sarkıt · Asialux'un Özel Koleksiyon serisinde yer alan sarkıt modeli MS 162-1. Işık rengi 2700, 3000, 4000 ya da 6500 K arasından seçilir. Kullanım alanları: dekorasyon, mağaza, süpermarket ve konut. Beyaz, bakır, altın, gümüş ya da RAL / istediğiniz renk gövde seçenekleriyle sipariş edilebilir.
- Sonra: Sarkıt MS 162-1, Orbis modeli · Orbis tasarımı, MS 162-1 koduyla sunulan bir sarkıt. IP20 korumalı bu modelde alüminyum gövde ve E27 duy yer alır. Ø 11 cm ölçüsündedir. Beyaz, bakır, altın, gümüş ya da RAL / istediğiniz renk gövde seçenekleriyle sipariş edilebilir. Kullanım alanları: dekorasyon, mağaza, süpermarket ve konut. Işık rengi 2700, 3000, 4000 ya da 6500 K arasından seçilir.

**ME 150**  
- Önce: Özel Koleksiyon modern duvar apliği · ME 150 · Bir Özel Koleksiyon modern duvar apliği armatürü: ME 150. Konut ve ticari mekânlarda dekoratif aydınlatma sağlar. 1 x E27 ampulle çalışır. Gövdede metal kaplamalı gövde, elektrostatik toz boya ve vernik kaplama kullanılır. Koruma sınıfı IP20. Dekorasyon, mağaza, süpermarket ve konut uygulamalarında kullanılır.
- Sonra: ME 150: Harbor tasarımı duvar apliği · ME 150, Özel Koleksiyon'un Harbor adlı duvar apliği modelidir. Yapısında metal kaplamalı gövde, elektrostatik toz boyalı, vernikli yüzey ve 1 x E27 duy bulunur. Koruma sınıfı IP20. Dekorasyon, mağaza, süpermarket ve konut projelerinde yer alır. Gövde siyah, beyaz, bakır, altın, krom ya da RAL olarak hazırlanır.

**MS 914**  
- Önce: — · —
- Sonra: MS 914: Özel Koleksiyon'dan sarkıt · MS 914 kodlu sarkıt, Özel Koleksiyon serisindendir. Görünüm: nar biçimli gövde. Görselde ürün kırmızı görünür. Gövde beyaz, bakır, altın, gümüş ya da RAL / istediğiniz renk olarak hazırlanır.

**MR 1081**  
- Önce: — · —
- Sonra: Vira serisi MR 1081 ray spot · MR 1081, Asialux ray spot ürünüdür. Vira serisindendir. IP20 korumalı bu modelde alüminyum gövde, elektrostatik toz boya, temperli cam ve yüksek saflıkta alüminyum reflektör yer alır. Renk sıcaklığı seçenekleri 2700, 3000, 4000 ya da 6500 K. Gövde rengi: siyah, beyaz ya da RAL. Güç seçenekleri: 15, 20, 27 ve 38 W; ışık akısı 1620–3770 lm. Işık açısı 15°, 30°, 45° ya da 60°.

**MYT 100**  
- Önce: — · —
- Sonra: Delina serisi MYT 100 yüksek tavan armatürü · MYT 100, Asialux yüksek tavan armatürü ürünüdür. Delina serisindendir. Tasarımda ışık yüzeyinde sıra sıra lens bulunan lineer yüksek tavan gövdesi öne çıkar. Ölçü çiziminde boy 1500 mm, ışık yüzeyi genişliği 100 mm.

**ME 231**  
- Önce: — · —
- Sonra: Lambader ME 231 (Özel Koleksiyon) · Bir Özel Koleksiyon lambader armatürü: ME 231. Masa lambası ve lambader grubundadır. Biçim olarak S biçimli kıvrık gövde ucunda konik başlık ve yuvarlak taban sunar. Görselde ürün siyah görünür.

## Eklenen bilgiler ve kaynakları

Kaynak: `https://masialux.com/api/products/<id>` = masialux.com aynı kodun ürün kaydı; `/downloads/...pdf` = sitedeki datasheet; "fotoğraf" = ürünün sitedeki fotoğrafı.

| Ürün | Alan | Değer | Kaynak |
| --- | --- | --- | --- |
| ME 1000 | biçim | geometrik kabartmalı, panel biçimli gövde | fotoğraf |
| ME 1000 | fotoğraftaki renk | beyaz | fotoğraf |
| ME 150 | model adı | Harbor | https://masialux.com/api/products/432 |
| ME 150 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/432 |
| ME 152 | biçim | ince dikey çubuklardan oluşan silindir ve kavisli taşıyıcı çerçeve | fotoğraf |
| ME 152 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 153 | model adı | Torre | https://masialux.com/api/products/430 |
| ME 153 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/430 |
| ME 153-1 | model adı | Torre | https://masialux.com/api/products/431 |
| ME 153-1 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/431 |
| ME 154 | biçim | kavisli kol ucunda şeffaf silindir kap | fotoğraf |
| ME 154 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| ME 155 | biçim | iki ucundan duvara bağlanan dikey kafes silindir | fotoğraf |
| ME 155 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| ME 156 | biçim | oval duvar plakasına bağlı kol ucunda kubbe biçimli kap | fotoğraf |
| ME 156 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| ME 158 | biçim | kuğu boynu kol ucunda geniş kubbe kap | fotoğraf |
| ME 158 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| ME 159 | biçim | S biçimli kol ucunda geniş çan kap | fotoğraf |
| ME 159 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 160 | biçim | akordeon gibi açılıp kapanan makaslı kol ve konik kap | fotoğraf |
| ME 160 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| ME 161 | biçim | kavisli kol ucunda küçük şapka altında beyaz küre | fotoğraf |
| ME 161 | fotoğraftaki renk | siyah | fotoğraf |
| ME 162 | model adı | Axon | https://masialux.com/api/products/433 |
| ME 162 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/433 |
| ME 163 | biçim | düz yatay kol ucunda geniş konik kap | fotoğraf |
| ME 163 | fotoğraftaki renk | siyah | fotoğraf |
| ME 164 | biçim | delikli yüzeyli yarım silindir kap | fotoğraf |
| ME 164 | fotoğraftaki renk | siyah | fotoğraf |
| ME 165 | biçim | T biçimli ayak üzerinde yarım silindir kap | fotoğraf |
| ME 165 | fotoğraftaki renk | siyah | fotoğraf |
| ME 166 | biçim | uzun, eklemli kol ucunda küçük çan başlık | fotoğraf |
| ME 166 | fotoğraftaki renk | siyah | fotoğraf |
| ME 171 | model adı | Vela | https://masialux.com/api/products/524 |
| ME 171 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/524 |
| ME 171 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/524 |
| ME 172 | model adı | Luxor | https://masialux.com/api/products/434 |
| ME 172 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/434 |
| ME 173 | biçim | iki parçalı eklemli kol ucunda kubbe başlık | fotoğraf |
| ME 173 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 175 | biçim | yatay, dikdörtgen kesitli uzun gövde | fotoğraf |
| ME 175 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| ME 177 | model adı | Tripo | https://masialux.com/api/products/442 |
| ME 177 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/442 |
| ME 188 | biçim | dikey çubuk üzerinde üst üste üç konik kat | fotoğraf |
| ME 188 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 240 | model adı | Vero | https://masialux.com/api/products/426 |
| ME 240 | özellik | yönü ayarlanabilen başlık | https://masialux.com/api/products/426 |
| ME 240 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/426 |
| ME 324 | biçim | ön yüzü kafes çubuklu yarım küre | fotoğraf |
| ME 324 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| ME 325 | biçim | U biçimli boru kol ucunda konik kap | fotoğraf |
| ME 325 | fotoğraftaki renk | yeşil başlıklı, bakır tonu kollu | fotoğraf |
| ME 326 | biçim | dikdörtgen kutu biçimli gövde | fotoğraf |
| ME 326 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 327 | model adı | Nivo | https://masialux.com/api/products/525 |
| ME 327 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/525 |
| ME 327 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/525 |
| ME 328 | biçim | açılı iki kanattan oluşan V biçimli gövde | fotoğraf |
| ME 328 | fotoğraftaki renk | siyah | fotoğraf |
| ME 330 | model adı | Cosmo | https://masialux.com/api/products/429 |
| ME 330 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/429 |
| ME 331 | biçim | uzun, eklemli kol ucunda çift konili başlık | fotoğraf |
| ME 334 | biçim | kemerli kol ucunda beyaz küre ve küçük karşı ağırlık küresi | fotoğraf |
| ME 334 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 335 | biçim | yuvarlak disk önünde dikey çubuk ve ortada siyah daire | fotoğraf |
| ME 335 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 748 | model adı | Calyx | https://masialux.com/api/products/522 |
| ME 748 | gövde rengi | Siyah, Beyaz, Bakır, Krom, RAL | https://masialux.com/api/products/522 |
| ME 748 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/522 |
| ME 749 | model adı | Calyx | https://masialux.com/api/products/435 |
| ME 749 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/435 |
| ME 751 | model adı | Nexus | https://masialux.com/api/products/437 |
| ME 751 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/437 |
| ME 753 | biçim | dal biçimli gövde ve iki mum tipi ampul | fotoğraf |
| ME 753 | başlık sayısı | 2 | fotoğraf |
| ME 754 | model adı | Lilia | https://masialux.com/api/products/436 |
| ME 754 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/436 |
| ME 755 | biçim | dikdörtgen blok üzerinde beyaz küre | fotoğraf |
| ME 755 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| ME 756 | biçim | siyah çerçeveli yuvarlak gövde, beyaz iç yüzey ve ortada siyah disk | fotoğraf |
| ME 757 | biçim | dikey çerçeve içinde beyaz silindir difüzör | fotoğraf |
| ME 757 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| ME 780 | model adı | Solis | https://masialux.com/api/products/526 |
| ME 780 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/526 |
| ME 780 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/526 |
| ME 909 | model adı | Azura | https://masialux.com/api/products/527 |
| ME 909 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/527 |
| ME 909 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/527 |
| ME 990 | model adı | Stria | https://masialux.com/api/products/420 |
| ME 990 | cam / difüzör | cam çubuklar | https://masialux.com/api/products/420 |
| ME 990 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/420 |
| ME 991 | model adı | Riba | https://masialux.com/api/products/421 |
| ME 991 | cam / difüzör | cam çubuklar | https://masialux.com/api/products/421 |
| ME 991 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/421 |
| ME 992 | model adı | Onyxa | https://masialux.com/api/products/422 |
| ME 992 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/422 |
| ME 993 | biçim | iki uçtan tutulan damarlı, taş desenli silindir kap | fotoğraf |
| ME 994 | biçim | şeffaf desenli kaide üzerinde buzlu beyaz silindir kap | fotoğraf |
| ME 995 | biçim | beyaz yuvarlak gövde ve üst yarıda pliseli yelpaze detayı | fotoğraf |
| ME 996 | biçim | dikey, dikdörtgen çerçeveli gövde | fotoğraf |
| ME 996 | fotoğraftaki renk | koyu kahverengi tonunda | fotoğraf |
| ME 997 | model adı | Apollo | https://masialux.com/api/products/428 |
| ME 997 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/428 |
| ME 998 | model adı | Mesh | https://masialux.com/api/products/425 |
| ME 998 | özellik | alüminyum hasır kafes | https://masialux.com/api/products/425 |
| ME 998 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/425 |
| ME 999 | biçim | siyah çerçeveli yuvarlak gövde ve desenli ön yüz | fotoğraf |
| ME 186 | biçim | çubuk üzerinde üst üste üç konik kat | fotoğraf |
| ME 186 | fotoğraftaki renk | beyaz | fotoğraf |
| MS 150 | model adı | Harbor | https://masialux.com/api/products/413 |
| MS 150 | gövde | alüminyum gövde | https://masialux.com/api/products/413 |
| MS 150 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/413 |
| MS 150 | IP | IP20 | https://masialux.com/api/products/413 |
| MS 150-2 | model adı | Harbor | https://masialux.com/api/products/414 |
| MS 150-2 | gövde | alüminyum gövde | https://masialux.com/api/products/414 |
| MS 150-2 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/414 |
| MS 150-2 | IP | IP20 | https://masialux.com/api/products/414 |
| MS 151 | model adı | Marlow | https://masialux.com/api/products/415 |
| MS 151 | gövde | alüminyum gövde | https://masialux.com/api/products/415 |
| MS 151 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/415 |
| MS 151 | IP | IP20 | https://masialux.com/api/products/415 |
| MS 152 | gövde | metal kaplamalı gövde | /downloads/MS152/Datasheet-MS152.pdf |
| MS 152 | ışık kaynağı / duy | E27 | /downloads/MS152/Datasheet-MS152.pdf |
| MS 152 | IP | IP20 | /downloads/MS152/Datasheet-MS152.pdf |
| MS 152 | çap | Ø 35 cm | /downloads/MS152/Datasheet-MS152.pdf |
| MS 153 | gövde | metal kaplamalı gövde | /downloads/MS153/Datasheet-MS153.pdf |
| MS 153 | ışık kaynağı / duy | E27 | /downloads/MS153/Datasheet-MS153.pdf |
| MS 153 | IP | IP20 | /downloads/MS153/Datasheet-MS153.pdf |
| MS 154 | biçim | kubbe gövde ve altında tel kafes | fotoğraf |
| MS 154 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| MS 155 | biçim | zincir askılı, geniş kubbe kap | fotoğraf |
| MS 155 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| MS 156 | model adı | Forge | https://masialux.com/api/products/416 |
| MS 156 | gövde | alüminyum gövde | https://masialux.com/api/products/416 |
| MS 156 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/416 |
| MS 156 | IP | IP20 | https://masialux.com/api/products/416 |
| MS 157 | model adı | Dover | https://masialux.com/api/products/544 |
| MS 157 | gövde | alüminyum gövde | https://masialux.com/api/products/544 |
| MS 157 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/544 |
| MS 157 | IP | IP20 | https://masialux.com/api/products/544 |
| MS 158 | model adı | Nova | https://masialux.com/api/products/545 |
| MS 158 | gövde | alüminyum gövde | https://masialux.com/api/products/545 |
| MS 158 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/545 |
| MS 158 | IP | IP20 | https://masialux.com/api/products/545 |
| MS 159 | model adı | Titan | https://masialux.com/api/products/546 |
| MS 159 | gövde | alüminyum gövde | https://masialux.com/api/products/546 |
| MS 159 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/546 |
| MS 159 | IP | IP20 | https://masialux.com/api/products/546 |
| MS 159 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/546 |
| MS 162-1 | model adı | Orbis | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-1 | gövde | alüminyum gövde | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-1 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-1 | IP | IP20 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-1 | çap | Ø 11 cm | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-2 | model adı | Orbis | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-2 | gövde | alüminyum gövde | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-2 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-2 | IP | IP20 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-2 | çap | Ø 15 cm | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-3 | model adı | Orbis | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-3 | gövde | alüminyum gövde | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-3 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-3 | IP | IP20 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-3 | çap | Ø 24 cm | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-4 | model adı | Orbis | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-4 | gövde | alüminyum gövde | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-4 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-4 | IP | IP20 | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 162-4 | çap | Ø 34,5 cm | https://masialux.com/api/products/417 + /downloads/MS162/Datasheet-MS162.pdf |
| MS 163 | model adı | Crist | https://masialux.com/api/products/547 |
| MS 163 | gövde | alüminyum gövde | https://masialux.com/api/products/547 |
| MS 163 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/547 |
| MS 163 | IP | IP20 | https://masialux.com/api/products/547 |
| MS 163 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/547 |
| MS 164 | model adı | Tera | https://masialux.com/api/products/548 |
| MS 164 | gövde | alüminyum gövde | https://masialux.com/api/products/548 |
| MS 164 | ışık kaynağı / duy | LED | https://masialux.com/api/products/548 |
| MS 164 | IP | IP20 | https://masialux.com/api/products/548 |
| MS 164 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/548 |
| MS 164 | güç | 10 W | https://masialux.com/api/products/548 |
| MS 164 | ışık akısı | 998 lm | https://masialux.com/api/products/548 |
| MS 170 | model adı | Copra | https://masialux.com/api/products/418 |
| MS 170 | gövde | alüminyum gövde | https://masialux.com/api/products/418 |
| MS 170 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/418 |
| MS 170 | IP | IP20 | https://masialux.com/api/products/418 |
| MS 171 | gövde | metal kaplamalı gövde | /downloads/MS171/Datasheet-MS171.pdf |
| MS 171 | ışık kaynağı / duy | E27 | /downloads/MS171/Datasheet-MS171.pdf |
| MS 171 | IP | IP20 | /downloads/MS171/Datasheet-MS171.pdf |
| MS 172 | model adı | Copra | https://masialux.com/api/products/549 |
| MS 172 | gövde | alüminyum gövde | https://masialux.com/api/products/549 |
| MS 172 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/549 |
| MS 172 | IP | IP20 | https://masialux.com/api/products/549 |
| MS 173 | model adı | Forge | https://masialux.com/api/products/419 |
| MS 173 | gövde | alüminyum gövde | https://masialux.com/api/products/419 |
| MS 173 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/419 |
| MS 173 | IP | IP20 | https://masialux.com/api/products/419 |
| MS 174 | model adı | Forge | https://masialux.com/api/products/550 |
| MS 174 | gövde | alüminyum gövde | https://masialux.com/api/products/550 |
| MS 174 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/550 |
| MS 174 | IP | IP20 | https://masialux.com/api/products/550 |
| MS 174-1 | model adı | Forge | https://masialux.com/api/products/551 |
| MS 174-1 | gövde | alüminyum gövde | https://masialux.com/api/products/551 |
| MS 174-1 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/551 |
| MS 174-1 | IP | IP20 | https://masialux.com/api/products/551 |
| MS 176 | gövde | metal kaplamalı gövde | /downloads/MS176/Datasheet-MS176.pdf |
| MS 176 | ışık kaynağı / duy | E27 | /downloads/MS176/Datasheet-MS176.pdf |
| MS 176 | IP | IP20 | /downloads/MS176/Datasheet-MS176.pdf |
| MS 176-1 | gövde | metal kaplamalı gövde | /downloads/MS1761/Datasheet-MS1761.pdf |
| MS 176-1 | ışık kaynağı / duy | E27 | /downloads/MS1761/Datasheet-MS1761.pdf |
| MS 176-1 | IP | IP20 | /downloads/MS1761/Datasheet-MS1761.pdf |
| MS 177 | gövde | metal kaplamalı gövde | /downloads/MS177/Datasheet-MS177.pdf |
| MS 177 | ışık kaynağı / duy | E27 | /downloads/MS177/Datasheet-MS177.pdf |
| MS 177 | IP | IP20 | /downloads/MS177/Datasheet-MS177.pdf |
| MS 178 | gövde | metal kaplamalı gövde | /downloads/MS178/Datasheet-MS178.pdf |
| MS 178 | ışık kaynağı / duy | E27 | /downloads/MS178/Datasheet-MS178.pdf |
| MS 178 | IP | IP20 | /downloads/MS178/Datasheet-MS178.pdf |
| MS 178-1 | gövde | metal kaplamalı gövde | /downloads/MS1781/Datasheet-MS1781.pdf |
| MS 178-1 | ışık kaynağı / duy | E27 | /downloads/MS1781/Datasheet-MS1781.pdf |
| MS 178-1 | IP | IP20 | /downloads/MS1781/Datasheet-MS1781.pdf |
| MS 180 | gövde | metal kaplamalı gövde | /downloads/MS180/Datasheet-MS180.pdf |
| MS 180 | ışık kaynağı / duy | E27 | /downloads/MS180/Datasheet-MS180.pdf |
| MS 180 | IP | IP20 | /downloads/MS180/Datasheet-MS180.pdf |
| MS 180 | çap | Ø 39 cm | /downloads/MS180/Datasheet-MS180.pdf |
| MS 181 | model adı | Prisma | https://masialux.com/api/products/552 |
| MS 181 | gövde | alüminyum gövde | https://masialux.com/api/products/552 |
| MS 181 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/552 |
| MS 181 | IP | IP20 | https://masialux.com/api/products/552 |
| MS 187 | model adı | Maglia | https://masialux.com/api/products/389 |
| MS 187 | gövde | alüminyum gövde | https://masialux.com/api/products/389 |
| MS 187 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/389 |
| MS 187 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/389 |
| MS 187 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/389 |
| MS 187 | IP | IP20 | https://masialux.com/api/products/389 |
| MS 188 | model adı | Maglia | https://masialux.com/api/products/390 |
| MS 188 | gövde | alüminyum gövde | https://masialux.com/api/products/390 |
| MS 188 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/390 |
| MS 188 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/390 |
| MS 188 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/390 |
| MS 188 | IP | IP20 | https://masialux.com/api/products/390 |
| MS 189 | model adı | Maglia | https://masialux.com/api/products/391 |
| MS 189 | gövde | alüminyum gövde | https://masialux.com/api/products/391 |
| MS 189 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/391 |
| MS 189 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/391 |
| MS 189 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/391 |
| MS 189 | IP | IP20 | https://masialux.com/api/products/391 |
| MS 190 | gövde | metal kaplamalı gövde | /downloads/MS190/Datasheet-MS190.pdf |
| MS 190 | ışık kaynağı / duy | E14 | /downloads/MS190/Datasheet-MS190.pdf |
| MS 190 | IP | IP20 | /downloads/MS190/Datasheet-MS190.pdf |
| MS 192 | gövde | metal kaplamalı gövde | /downloads/MS192/Datasheet-MS192.pdf |
| MS 192 | ışık kaynağı / duy | E27 | /downloads/MS192/Datasheet-MS192.pdf |
| MS 192 | IP | IP20 | /downloads/MS192/Datasheet-MS192.pdf |
| MS 193 | gövde | metal kaplamalı gövde | /downloads/MS193/Datasheet-MS193.pdf |
| MS 193 | ışık kaynağı / duy | E27 | /downloads/MS193/Datasheet-MS193.pdf |
| MS 193 | IP | IP20 | /downloads/MS193/Datasheet-MS193.pdf |
| MS 196 | gövde | metal kaplamalı gövde | /downloads/MS196/Datasheet-MS196.pdf |
| MS 196 | ışık kaynağı / duy | E27 | /downloads/MS196/Datasheet-MS196.pdf |
| MS 196 | IP | IP20 | /downloads/MS196/Datasheet-MS196.pdf |
| MS 197 | gövde | metal kaplamalı gövde | /downloads/MS197/Datasheet-MS197.pdf |
| MS 197 | ışık kaynağı / duy | E27 | /downloads/MS197/Datasheet-MS197.pdf |
| MS 197 | IP | IP20 | /downloads/MS197/Datasheet-MS197.pdf |
| MS 198 | model adı | Rete | https://masialux.com/api/products/553 |
| MS 198 | gövde | alüminyum gövde | https://masialux.com/api/products/553 |
| MS 198 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/553 |
| MS 198 | IP | IP20 | https://masialux.com/api/products/553 |
| MS 199 | model adı | Rete | https://masialux.com/api/products/554 |
| MS 199 | gövde | alüminyum gövde | https://masialux.com/api/products/554 |
| MS 199 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/554 |
| MS 199 | IP | IP20 | https://masialux.com/api/products/554 |
| MS 200 | model adı | Onyx | https://masialux.com/api/products/556 |
| MS 200 | gövde | alüminyum gövde | https://masialux.com/api/products/556 |
| MS 200 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/556 |
| MS 200 | IP | IP20 | https://masialux.com/api/products/556 |
| MS 201 | gövde | metal kaplamalı gövde | /downloads/MS201/Datasheet-MS201.pdf |
| MS 201 | ışık kaynağı / duy | E14 | /downloads/MS201/Datasheet-MS201.pdf |
| MS 201 | IP | IP20 | /downloads/MS201/Datasheet-MS201.pdf |
| MS 202 | model adı | Guard | https://masialux.com/api/products/555 |
| MS 202 | gövde | alüminyum gövde | https://masialux.com/api/products/555 |
| MS 202 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/555 |
| MS 202 | IP | IP20 | https://masialux.com/api/products/555 |
| MS 205 | biçim | silindir tel kafes içinde çok kollu, mum tipi ampullü avize | fotoğraf |
| MS 218 | gövde | metal kaplamalı gövde | /downloads/MS218/Datasheet-MS218.pdf |
| MS 218 | ışık kaynağı / duy | LED | /downloads/MS218/Datasheet-MS218.pdf |
| MS 218 | IP | IP20 | /downloads/MS218/Datasheet-MS218.pdf |
| MS 219 | biçim | yatay çubuğun ucundan sarkan konik başlık | fotoğraf |
| MS 219 | fotoğraftaki renk | siyah | fotoğraf |
| MS 220 | biçim | V biçimli iki kabloyla asılan yuvarlak başlık | fotoğraf |
| MS 220 | fotoğraftaki renk | siyah | fotoğraf |
| MS 220-1 | biçim | çapraz kablolarla asılan iki yuvarlak başlık | fotoğraf |
| MS 220-1 | fotoğraftaki renk | siyah | fotoğraf |
| MS 220-1 | başlık sayısı | 2 | fotoğraf |
| MS 221 | biçim | çubuk askı ucunda çatal tutuculu küresel başlık | fotoğraf |
| MS 221 | fotoğraftaki renk | siyah | fotoğraf |
| MS 223 | biçim | V biçimli kablolarla asılan silindir başlıklar | fotoğraf |
| MS 223 | fotoğraftaki renk | siyah | fotoğraf |
| MS 223 | başlık sayısı | 5 | fotoğraf |
| MS 224 | biçim | L biçimli kolun ucundan sarkan silindir başlık | fotoğraf |
| MS 224 | fotoğraftaki renk | siyah | fotoğraf |
| MS 225 | gövde | metal kaplamalı gövde | /downloads/MS225/Datasheet-MS225.pdf |
| MS 225 | ışık kaynağı / duy | GU10 | /downloads/MS225/Datasheet-MS225.pdf |
| MS 225 | IP | IP20 | /downloads/MS225/Datasheet-MS225.pdf |
| MS 230 | biçim | kollara dizilmiş amber tonlu şeffaf küreler ve üstte tel kafes detayı | fotoğraf |
| MS 230 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 231 | biçim | koyu renk kollara dizilmiş amber tonlu şeffaf küreler | fotoğraf |
| MS 235 | model adı | Solene | https://masialux.com/api/products/558 |
| MS 235 | gövde | alüminyum gövde | https://masialux.com/api/products/558 |
| MS 235 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/558 |
| MS 235 | cam / difüzör | şeffaf cam | https://masialux.com/api/products/558 |
| MS 235 | IP | IP20 | https://masialux.com/api/products/558 |
| MS 236 | gövde | alüminyum gövde | https://masialux.com/api/products/587 |
| MS 236 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/587 |
| MS 236 | cam / difüzör | opal cam | https://masialux.com/api/products/587 |
| MS 236 | IP | IP20 | https://masialux.com/api/products/587 |
| MS 237 | model adı | Lunara | https://masialux.com/api/products/557 |
| MS 237 | gövde | alüminyum gövde | https://masialux.com/api/products/557 |
| MS 237 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/557 |
| MS 237 | cam / difüzör | opal cam | https://masialux.com/api/products/557 |
| MS 237 | IP | IP20 | https://masialux.com/api/products/557 |
| MS 239 | gövde | metal kaplamalı gövde | /downloads/MS239/Datasheet-MS239.pdf |
| MS 239 | ışık kaynağı / duy | E27 | /downloads/MS239/Datasheet-MS239.pdf |
| MS 239 | IP | IP20 | /downloads/MS239/Datasheet-MS239.pdf |
| MS 240 | gövde | alüminyum gövde | https://masialux.com/api/products/559 |
| MS 240 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/559 |
| MS 240 | IP | IP20 | https://masialux.com/api/products/559 |
| MS 241 | gövde | alüminyum gövde | https://masialux.com/api/products/560 |
| MS 241 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/560 |
| MS 241 | IP | IP20 | https://masialux.com/api/products/560 |
| MS 242 | gövde | alüminyum gövde | https://masialux.com/api/products/561 |
| MS 242 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/561 |
| MS 242 | IP | IP20 | https://masialux.com/api/products/561 |
| MS 243 | model adı | Ellora | https://masialux.com/api/products/562 |
| MS 243 | gövde | alüminyum gövde | https://masialux.com/api/products/562 |
| MS 243 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/562 |
| MS 243 | cam / difüzör | opal cam | https://masialux.com/api/products/562 |
| MS 243 | IP | IP20 | https://masialux.com/api/products/562 |
| MS 243-2 | model adı | Ellora | https://masialux.com/api/products/563 |
| MS 243-2 | gövde | alüminyum gövde | https://masialux.com/api/products/563 |
| MS 243-2 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/563 |
| MS 243-2 | cam / difüzör | opal cam | https://masialux.com/api/products/563 |
| MS 243-2 | IP | IP20 | https://masialux.com/api/products/563 |
| MS 244 | model adı | Bella | https://masialux.com/api/products/564 |
| MS 244 | gövde | alüminyum gövde | https://masialux.com/api/products/564 |
| MS 244 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/564 |
| MS 244 | cam / difüzör | opal cam | https://masialux.com/api/products/564 |
| MS 244 | IP | IP20 | https://masialux.com/api/products/564 |
| MS 245 | model adı | Origami | https://masialux.com/api/products/568 |
| MS 245 | gövde | ahşap gövde | https://masialux.com/api/products/568 |
| MS 245 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/568 |
| MS 245 | IP | IP20 | https://masialux.com/api/products/568 |
| MS 246 | model adı | Nova | https://masialux.com/api/products/567 |
| MS 246 | gövde | alüminyum gövde | https://masialux.com/api/products/567 |
| MS 246 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/567 |
| MS 246 | IP | IP20 | https://masialux.com/api/products/567 |
| MS 249 | biçim | yatay taşıyıcıdan farklı boylarda sarkan çok sayıda başlık | fotoğraf |
| MS 249 | ölçü | ölçü çiziminde genişlik 90 cm, yükseklik 56 cm | fotoğraf (ölçü çizimi) |
| MS 253 | model adı | Line | https://masialux.com/api/products/565 |
| MS 253 | gövde | alüminyum gövde | https://masialux.com/api/products/565 |
| MS 253 | ışık kaynağı / duy | LED | https://masialux.com/api/products/565 |
| MS 253 | IP | IP20 | https://masialux.com/api/products/565 |
| MS 253 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/565 |
| MS 254 | model adı | Line | https://masialux.com/api/products/566 |
| MS 254 | gövde | alüminyum gövde | https://masialux.com/api/products/566 |
| MS 254 | ışık kaynağı / duy | LED | https://masialux.com/api/products/566 |
| MS 254 | IP | IP20 | https://masialux.com/api/products/566 |
| MS 254 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/566 |
| MS 255 | model adı | Cylia | https://masialux.com/api/products/572 |
| MS 255 | IP | IP20 | https://masialux.com/api/products/572 |
| MS 258 | biçim | alt yüzü ızgara korumalı kubbe kap | fotoğraf |
| MS 258 | fotoğraftaki renk | sarı | fotoğraf |
| MS 259 | model adı | Ferro | https://masialux.com/api/products/569 |
| MS 259 | gövde | alüminyum gövde | https://masialux.com/api/products/569 |
| MS 259 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/569 |
| MS 259 | IP | IP20 | https://masialux.com/api/products/569 |
| MS 260 | biçim | yay biçimli kolun bir ucunda kubbe başlık | fotoğraf |
| MS 260 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 269-1 | model adı | Mono | https://masialux.com/api/products/392 |
| MS 269-1 | gövde | alüminyum gövde | https://masialux.com/api/products/392 |
| MS 269-1 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/392 |
| MS 269-1 | ışık kaynağı / duy | LED | https://masialux.com/api/products/392 |
| MS 269-1 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/392 |
| MS 269-1 | IP | IP20 | https://masialux.com/api/products/392 |
| MS 269-2 | model adı | Mono | https://masialux.com/api/products/393 |
| MS 269-2 | gövde | alüminyum gövde | https://masialux.com/api/products/393 |
| MS 269-2 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/393 |
| MS 269-2 | ışık kaynağı / duy | LED | https://masialux.com/api/products/393 |
| MS 269-2 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/393 |
| MS 269-2 | IP | IP20 | https://masialux.com/api/products/393 |
| MS 269-3 | model adı | Mono | https://masialux.com/api/products/394 |
| MS 269-3 | gövde | alüminyum gövde | https://masialux.com/api/products/394 |
| MS 269-3 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/394 |
| MS 269-3 | ışık kaynağı / duy | LED | https://masialux.com/api/products/394 |
| MS 269-3 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/394 |
| MS 269-3 | IP | IP20 | https://masialux.com/api/products/394 |
| MS 269-4 | model adı | Mono | https://masialux.com/api/products/395 |
| MS 269-4 | gövde | alüminyum gövde | https://masialux.com/api/products/395 |
| MS 269-4 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/395 |
| MS 269-4 | ışık kaynağı / duy | LED | https://masialux.com/api/products/395 |
| MS 269-4 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/395 |
| MS 269-4 | IP | IP20 | https://masialux.com/api/products/395 |
| MS 271 | gövde | metal kaplamalı gövde | /downloads/MS271/Datasheet-MS271.pdf |
| MS 271 | ışık kaynağı / duy | E27 | /downloads/MS271/Datasheet-MS271.pdf |
| MS 271 | IP | IP20 | /downloads/MS271/Datasheet-MS271.pdf |
| MS 274 | gövde | metal kaplamalı gövde | /downloads/MS274/Datasheet-MS274.pdf |
| MS 274 | ışık kaynağı / duy | E27 | /downloads/MS274/Datasheet-MS274.pdf |
| MS 274 | IP | IP20 | /downloads/MS274/Datasheet-MS274.pdf |
| MS 274 | çap | Ø 23 cm | /downloads/MS274/Datasheet-MS274.pdf |
| MS 275 | biçim | zincir askılı, uzun çan gövde ve altında tel kafes | fotoğraf |
| MS 275 | fotoğraftaki renk | antik bronz tonunda | fotoğraf |
| MS 277 | biçim | damla biçimli çerçeve içinde amber tonlu şeffaf küre | fotoğraf |
| MS 277 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 278 | gövde | metal kaplamalı gövde | /downloads/MS278/Datasheet-MS278.pdf |
| MS 278 | ışık kaynağı / duy | E27 | /downloads/MS278/Datasheet-MS278.pdf |
| MS 278 | IP | IP20 | /downloads/MS278/Datasheet-MS278.pdf |
| MS 708 | model adı | Ovio | https://masialux.com/api/products/410 |
| MS 708 | gövde | alüminyum gövde | https://masialux.com/api/products/410 |
| MS 708 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/410 |
| MS 708 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/410 |
| MS 708 | cam / difüzör | opal cam | https://masialux.com/api/products/410 |
| MS 708 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/410 |
| MS 708 | IP | IP20 | https://masialux.com/api/products/410 |
| MS 709 | model adı | Ovio | https://masialux.com/api/products/411 |
| MS 709 | gövde | alüminyum gövde | https://masialux.com/api/products/411 |
| MS 709 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/411 |
| MS 709 | IP | IP20 | https://masialux.com/api/products/411 |
| MS 710 | model adı | İrona | https://masialux.com/api/products/570 |
| MS 710 | IP | IP20 | https://masialux.com/api/products/570 |
| MS 711 | biçim | yatay çubuk üzerinde beyaz küreler | fotoğraf |
| MS 711 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 711 | başlık sayısı | 5 | fotoğraf |
| MS 712 | biçim | iki askılı yatay çubuk altında beyaz küreler | fotoğraf |
| MS 712 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 712 | başlık sayısı | 3 | fotoğraf |
| MS 713 | biçim | oval halka biçimli çerçeve üzerinde beyaz küreler | fotoğraf |
| MS 713 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 713 | başlık sayısı | 4 | fotoğraf |
| MS 715 | biçim | dikey çubuk boyunca dizilmiş beyaz küreler | fotoğraf |
| MS 715 | fotoğraftaki renk | siyah | fotoğraf |
| MS 715 | başlık sayısı | 3 | fotoğraf |
| MS 719 | biçim | zincir askılı kubbe kap ve alt kenarında tel örgü | fotoğraf |
| MS 719 | fotoğraftaki renk | siyah | fotoğraf |
| MS 724 | model adı | Lorenz | https://masialux.com/api/products/396 |
| MS 724 | gövde | alüminyum gövde | https://masialux.com/api/products/396 |
| MS 724 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/396 |
| MS 724 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/396 |
| MS 724 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/396 |
| MS 724 | IP | IP20 | https://masialux.com/api/products/396 |
| MS 725 | model adı | Lorenz | https://masialux.com/api/products/397 |
| MS 725 | gövde | alüminyum gövde | https://masialux.com/api/products/397 |
| MS 725 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/397 |
| MS 725 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/397 |
| MS 725 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/397 |
| MS 725 | IP | IP20 | https://masialux.com/api/products/397 |
| MS 726 | model adı | Lorenz | https://masialux.com/api/products/398 |
| MS 726 | gövde | alüminyum gövde | https://masialux.com/api/products/398 |
| MS 726 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/398 |
| MS 726 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/398 |
| MS 726 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/398 |
| MS 726 | IP | IP20 | https://masialux.com/api/products/398 |
| MS 727 | model adı | Lorenz | https://masialux.com/api/products/399 |
| MS 727 | gövde | alüminyum gövde | https://masialux.com/api/products/399 |
| MS 727 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/399 |
| MS 727 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/399 |
| MS 727 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/399 |
| MS 727 | IP | IP20 | https://masialux.com/api/products/399 |
| MS 729 | model adı | Loopa | https://masialux.com/api/products/400 |
| MS 729 | gövde | alüminyum gövde | https://masialux.com/api/products/400 |
| MS 729 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/400 |
| MS 729 | ışık kaynağı / duy | 4 x E27 | https://masialux.com/api/products/400 |
| MS 729 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/400 |
| MS 729 | IP | IP20 | https://masialux.com/api/products/400 |
| MS 730 | biçim | kemer biçimli dilimlerden oluşan kubbe | fotoğraf |
| MS 730 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 731 | biçim | üstü konik, geniş soğan biçimli tel kafes | fotoğraf |
| MS 732 | biçim | çapraz çubukların uçlarında açık ampullü başlıklar | fotoğraf |
| MS 732 | başlık sayısı | 6 | fotoğraf |
| MS 733 | biçim | düğüm biçimli kıvrık çubuk ucunda beyaz küre | fotoğraf |
| MS 733 | fotoğraftaki renk | siyah | fotoğraf |
| MS 735 | biçim | yuvarlak tavan göbeğinden sarkan düğüm biçimli çubuklar ve beyaz küreler | fotoğraf |
| MS 735 | başlık sayısı | 3 | fotoğraf |
| MS 735-1 | biçim | lineer tavan göbeğinden sarkan düğüm biçimli çubuklar ve beyaz küreler | fotoğraf |
| MS 735-1 | başlık sayısı | 3 | fotoğraf |
| MS 736 | model adı | Pyra | https://masialux.com/api/products/412 |
| MS 736 | gövde | alüminyum gövde | https://masialux.com/api/products/412 |
| MS 736 | ışık kaynağı / duy | LED | https://masialux.com/api/products/412 |
| MS 736 | IP | IP20 | https://masialux.com/api/products/412 |
| MS 737 | model adı | Drop | https://masialux.com/api/products/571 |
| MS 738 | biçim | dikdörtgen tavan göbeğinden sarkan, beyaz küreli dikey çubuklar | fotoğraf |
| MS 738 | başlık sayısı | 5 | fotoğraf |
| MS 748 | biçim | tavan göbeğinden sarkan yaprak biçimli kaplar | fotoğraf |
| MS 748 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 748 | başlık sayısı | 3 | fotoğraf |
| MS 749 | model adı | Trio | https://masialux.com/api/products/401 |
| MS 749 | gövde | alüminyum gövde | https://masialux.com/api/products/401 |
| MS 749 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/401 |
| MS 749 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/401 |
| MS 749 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/401 |
| MS 749 | IP | IP20 | https://masialux.com/api/products/401 |
| MS 749-1 | model adı | Trio | https://masialux.com/api/products/402 |
| MS 749-1 | gövde | alüminyum gövde | https://masialux.com/api/products/402 |
| MS 749-1 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/402 |
| MS 749-1 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/402 |
| MS 749-1 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/402 |
| MS 749-1 | IP | IP20 | https://masialux.com/api/products/402 |
| MS 754 | model adı | Vela | https://masialux.com/api/products/403 |
| MS 754 | gövde | alüminyum gövde | https://masialux.com/api/products/403 |
| MS 754 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/403 |
| MS 754 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/403 |
| MS 754 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/403 |
| MS 754 | IP | IP20 | https://masialux.com/api/products/403 |
| MS 755 | model adı | Vero | https://masialux.com/api/products/404 |
| MS 755 | gövde | alüminyum gövde | https://masialux.com/api/products/404 |
| MS 755 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/404 |
| MS 755 | ışık kaynağı / duy | LED | https://masialux.com/api/products/404 |
| MS 755 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/404 |
| MS 755 | IP | IP20 | https://masialux.com/api/products/404 |
| MS 759 | model adı | Elio | https://masialux.com/api/products/405 |
| MS 759 | gövde | alüminyum gövde | https://masialux.com/api/products/405 |
| MS 759 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/405 |
| MS 759 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/405 |
| MS 759 | cam / difüzör | opal cam | https://masialux.com/api/products/405 |
| MS 759 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/405 |
| MS 759 | IP | IP20 | https://masialux.com/api/products/405 |
| MS 763 | model adı | Eclipse | https://masialux.com/api/products/406 |
| MS 763 | gövde | alüminyum gövde | https://masialux.com/api/products/406 |
| MS 763 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/406 |
| MS 763 | ışık kaynağı / duy | LED | https://masialux.com/api/products/406 |
| MS 763 | askı | ayarlanabilir askı borusu | https://masialux.com/api/products/406 |
| MS 763 | IP | IP20 | https://masialux.com/api/products/406 |
| MS 765 | model adı | Velaro | https://masialux.com/api/products/407 |
| MS 765 | gövde | alüminyum gövde | https://masialux.com/api/products/407 |
| MS 765 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/407 |
| MS 765 | ışık kaynağı / duy | GU10 | https://masialux.com/api/products/407 |
| MS 765 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/407 |
| MS 765 | IP | IP20 | https://masialux.com/api/products/407 |
| MS 766 | model adı | Velaro | https://masialux.com/api/products/408 |
| MS 766 | gövde | alüminyum gövde | https://masialux.com/api/products/408 |
| MS 766 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/408 |
| MS 766 | ışık kaynağı / duy | GU10 | https://masialux.com/api/products/408 |
| MS 766 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/408 |
| MS 766 | IP | IP20 | https://masialux.com/api/products/408 |
| MS 767 | model adı | Velaro | https://masialux.com/api/products/409 |
| MS 767 | gövde | alüminyum gövde | https://masialux.com/api/products/409 |
| MS 767 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/409 |
| MS 767 | ışık kaynağı / duy | GU10 | https://masialux.com/api/products/409 |
| MS 767 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/409 |
| MS 767 | IP | IP20 | https://masialux.com/api/products/409 |
| MS 768 | model adı | Luxia | https://masialux.com/api/products/573 |
| MS 768 | gövde | alüminyum gövde | https://masialux.com/api/products/573 |
| MS 768 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/573 |
| MS 768 | cam / difüzör | opal cam | https://masialux.com/api/products/573 |
| MS 768 | IP | IP20 | https://masialux.com/api/products/573 |
| MS 769-1 | model adı | Vetro | https://masialux.com/api/products/574 |
| MS 769-1 | gövde | alüminyum gövde | https://masialux.com/api/products/574 |
| MS 769-1 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/574 |
| MS 769-1 | IP | IP20 | https://masialux.com/api/products/574 |
| MS 769-2 | model adı | Vetro | https://masialux.com/api/products/574 |
| MS 769-2 | gövde | alüminyum gövde | https://masialux.com/api/products/574 |
| MS 769-2 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/574 |
| MS 769-2 | IP | IP20 | https://masialux.com/api/products/574 |
| MS 800 | model adı | Luma | https://masialux.com/api/products/575 |
| MS 800 | gövde | alüminyum gövde | https://masialux.com/api/products/575 |
| MS 800 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/575 |
| MS 800 | IP | IP20 | https://masialux.com/api/products/575 |
| MS 801 | model adı | Luma | https://masialux.com/api/products/576 |
| MS 801 | gövde | alüminyum gövde | https://masialux.com/api/products/576 |
| MS 801 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/576 |
| MS 801 | IP | IP20 | https://masialux.com/api/products/576 |
| MS 802 | model adı | Luma | https://masialux.com/api/products/577 |
| MS 802 | gövde | alüminyum gövde | https://masialux.com/api/products/577 |
| MS 802 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/577 |
| MS 802 | IP | IP20 | https://masialux.com/api/products/577 |
| MS 904 | model adı | Twist | https://masialux.com/api/products/386 |
| MS 904 | gövde | alüminyum gövde | https://masialux.com/api/products/386 |
| MS 904 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/386 |
| MS 904 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/386 |
| MS 904 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/386 |
| MS 904 | IP | IP20 | https://masialux.com/api/products/386 |
| MS 905 | model adı | Twist | https://masialux.com/api/products/387 |
| MS 905 | gövde | alüminyum gövde | https://masialux.com/api/products/387 |
| MS 905 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/387 |
| MS 905 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/387 |
| MS 905 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/387 |
| MS 905 | IP | IP20 | https://masialux.com/api/products/387 |
| MS 906 | model adı | Twist | https://masialux.com/api/products/388 |
| MS 906 | gövde | alüminyum gövde | https://masialux.com/api/products/388 |
| MS 906 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/388 |
| MS 906 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/388 |
| MS 906 | askı | boyu ayarlanabilen zincir askı | https://masialux.com/api/products/388 |
| MS 906 | IP | IP20 | https://masialux.com/api/products/388 |
| MS 907 | biçim | damla biçimli, alt kısmı delikli desenli gövde | fotoğraf |
| MS 907 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| MS 908 | biçim | yatay halka çevresinde çapraz örgülü tel kafes | fotoğraf |
| MS 908 | fotoğraftaki renk | beyaz | fotoğraf |
| MS 908-1 | biçim | zincir askılı, ortası halkalı kafes gövde | fotoğraf |
| MS 908-1 | ölçü | ölçü çiziminde genişlik 30 cm, yükseklik 20 cm | fotoğraf (ölçü çizimi) |
| MS 909 | model adı | Azura | https://masialux.com/api/products/578 |
| MS 909 | gövde | alüminyum gövde | https://masialux.com/api/products/578 |
| MS 909 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/578 |
| MS 909 | IP | IP20 | https://masialux.com/api/products/578 |
| MS 909-1 | model adı | Azura | https://masialux.com/api/products/579 |
| MS 909-1 | gövde | alüminyum gövde | https://masialux.com/api/products/579 |
| MS 909-1 | ışık kaynağı / duy | E14 | https://masialux.com/api/products/579 |
| MS 909-1 | IP | IP20 | https://masialux.com/api/products/579 |
| MS 910 | model adı | Dune | https://masialux.com/api/products/384 |
| MS 910 | gövde | alüminyum gövde | https://masialux.com/api/products/384 |
| MS 910 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/384 |
| MS 910 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/384 |
| MS 910 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/384 |
| MS 910 | IP | IP20 | https://masialux.com/api/products/384 |
| MS 911 | biçim | iki yarıya ayrılmış, dövme görünümlü küre | fotoğraf |
| MS 911 | fotoğraftaki renk | bakır tonunda | fotoğraf |
| MS 912 | biçim | dalgalı kenarlı, geniş ve yassı şapka biçimli kap | fotoğraf |
| MS 912 | fotoğraftaki renk | koyu kahverengi tonunda | fotoğraf |
| MS 913 | biçim | zincir askılı, çan biçimli geniş ağızlı başlıklar | fotoğraf |
| MS 913 | fotoğraftaki renk | koyu patinalı altın tonunda | fotoğraf |
| MS 913 | başlık sayısı | 3 | fotoğraf |
| MS 914 | biçim | nar biçimli gövde | fotoğraf |
| MS 914 | fotoğraftaki renk | kırmızı | fotoğraf |
| MS 915 | model adı | Lumea | https://masialux.com/api/products/385 |
| MS 915 | gövde | alüminyum gövde | https://masialux.com/api/products/385 |
| MS 915 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/385 |
| MS 915 | ışık kaynağı / duy | LED | https://masialux.com/api/products/385 |
| MS 915 | askı | boyu ayarlanabilen kablo askı | https://masialux.com/api/products/385 |
| MS 915 | IP | IP20 | https://masialux.com/api/products/385 |
| MS 916 | model adı | Muse | https://masialux.com/api/products/580 |
| MS 916 | gövde | alüminyum gövde | https://masialux.com/api/products/580 |
| MS 916 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/580 |
| MS 916 | IP | IP20 | https://masialux.com/api/products/580 |
| MS 917 | model adı | Embera | https://masialux.com/api/products/581 |
| MS 917 | gövde | cam gövde | https://masialux.com/api/products/581 |
| MS 917 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/581 |
| MS 917 | IP | IP20 | https://masialux.com/api/products/581 |
| MS 918 | model adı | Alcor | https://masialux.com/api/products/582 |
| MS 918 | gövde | cam gövde | https://masialux.com/api/products/582 |
| MS 918 | ışık kaynağı / duy | E27 | https://masialux.com/api/products/582 |
| MS 918 | IP | IP20 | https://masialux.com/api/products/582 |
| MS 919 | biçim | iki halka arasında dikey ince şeritlerden oluşan uzun silindir | fotoğraf |
| MS 919 | fotoğraftaki renk | kırmızı | fotoğraf |
| ME 147 | biçim | kıvrımlı gövde üzerinde mantar biçimli kubbe başlık ve yuvarlak taban | fotoğraf |
| ME 147 | fotoğraftaki renk | beyaz | fotoğraf |
| ME 149 | model adı | Duo | https://masialux.com/api/products/438 |
| ME 149 | IP | IP20 | https://masialux.com/api/products/438 |
| ME 149 | ışık açısı | 30 / 45° | https://masialux.com/api/products/438 |
| ME 168 | model adı | Noir | https://masialux.com/api/products/538 |
| ME 168 | IP | IP20 | https://masialux.com/api/products/538 |
| ME 169 | model adı | Nest | https://masialux.com/api/products/439 |
| ME 169 | IP | IP20 | https://masialux.com/api/products/439 |
| ME 170 | model adı | Lanto | https://masialux.com/api/products/531 |
| ME 170 | IP | IP20 | https://masialux.com/api/products/531 |
| ME 176 | model adı | Corky | https://masialux.com/api/products/447 |
| ME 176 | IP | IP20 | https://masialux.com/api/products/447 |
| ME 177 | model adı | Tripo | https://masialux.com/api/products/442 |
| ME 177 | IP | IP20 | https://masialux.com/api/products/442 |
| ME 178 | model adı | Velon | https://masialux.com/api/products/529 |
| ME 178 | IP | IP20 | https://masialux.com/api/products/529 |
| ME 178 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/529 |
| ME 178 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/529 |
| ME 179 | model adı | Elica | https://masialux.com/api/products/443 |
| ME 179 | IP | IP20 | https://masialux.com/api/products/443 |
| ME 180 | model adı | Lucera | https://masialux.com/api/products/530 |
| ME 180 | IP | IP20 | https://masialux.com/api/products/530 |
| ME 180 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/530 |
| ME 180 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/530 |
| ME 181 | model adı | Reed | https://masialux.com/api/products/446 |
| ME 181 | IP | IP20 | https://masialux.com/api/products/446 |
| ME 185 | model adı | Bella | https://masialux.com/api/products/537 |
| ME 185 | IP | IP20 | https://masialux.com/api/products/537 |
| ME 186 | biçim | siyah direk üzerinde üst üste üç konik kat ve konik taban | fotoğraf |
| ME 186 | fotoğraftaki renk | pirinç / altın tonunda | fotoğraf |
| ME 187 | model adı | Kozi | https://masialux.com/api/products/534 |
| ME 187 | IP | IP20 | https://masialux.com/api/products/534 |
| ME 189 | model adı | Elara | https://masialux.com/api/products/453 |
| ME 189 | gövde | metal kaplamalı gövde | https://masialux.com/api/products/453 |
| ME 189 | IP | IP20 | https://masialux.com/api/products/453 |
| ME 191 | model adı | Aster | https://masialux.com/api/products/450 |
| ME 191 | gövde | metal kaplamalı gövde | https://masialux.com/api/products/450 |
| ME 191 | IP | IP20 | https://masialux.com/api/products/450 |
| ME 192 | model adı | Helix | https://masialux.com/api/products/448 |
| ME 192 | IP | IP20 | https://masialux.com/api/products/448 |
| ME 193 | model adı | Solen | https://masialux.com/api/products/451 |
| ME 193 | gövde | metal kaplamalı gövde | https://masialux.com/api/products/451 |
| ME 193 | IP | IP20 | https://masialux.com/api/products/451 |
| ME 194 | model adı | Origami | https://masialux.com/api/products/535 |
| ME 194 | IP | IP20 | https://masialux.com/api/products/535 |
| ME 198 | model adı | Nova | https://masialux.com/api/products/536 |
| ME 198 | IP | IP20 | https://masialux.com/api/products/536 |
| ME 199 | model adı | Aven | https://masialux.com/api/products/449 |
| ME 199 | IP | IP20 | https://masialux.com/api/products/449 |
| ME 202 | model adı | Fold | https://masialux.com/api/products/440 |
| ME 202 | IP | IP20 | https://masialux.com/api/products/440 |
| ME 231 | biçim | S biçimli kıvrık gövde ucunda konik başlık ve yuvarlak taban | fotoğraf |
| ME 231 | fotoğraftaki renk | siyah | fotoğraf |
| ME 232 | model adı | Vena | https://masialux.com/api/products/528 |
| ME 232 | IP | IP20 | https://masialux.com/api/products/528 |
| ME 234 | model adı | Lorenz | https://masialux.com/api/products/441 |
| ME 234 | IP | IP20 | https://masialux.com/api/products/441 |
| ME 235 | model adı | Mesa | https://masialux.com/api/products/532 |
| ME 235 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/532 |
| ME 235 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/532 |
| ME 236 | model adı | Mesa | https://masialux.com/api/products/533 |
| ME 236 | IP | IP20 | https://masialux.com/api/products/533 |
| ME 236 | gövde rengi | Siyah, Beyaz, Bakır, Altın, Krom, RAL | https://masialux.com/api/products/533 |
| ME 236 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/533 |
| ME 239 | model adı | Sirius | https://masialux.com/api/products/452 |
| ME 239 | gövde | metal kaplamalı gövde | https://masialux.com/api/products/452 |
| ME 239 | IP | IP20 | https://masialux.com/api/products/452 |
| ME 300 | model adı | Oxia | https://masialux.com/api/products/444 |
| ME 300 | IP | IP20 | https://masialux.com/api/products/444 |
| ME 301 | model adı | Oxia | https://masialux.com/api/products/445 |
| ME 301 | IP | IP20 | https://masialux.com/api/products/445 |
| MRM 300-60 | biçim | ince uzun silindir biçimli sarkıt başlık | fotoğraf |
| MRM 300-60 | fotoğraftaki renk | siyah | fotoğraf |
| MRM 300-60 | ölçü | ölçü çiziminde toplam boy 250 cm, gövde genişliği 60 mm | fotoğraf (ölçü çizimi) |
| MK 200 | biçim | yuvarlak, beyaz difüzörlü tavan armatürü gövdesi | fotoğraf |
| MK 300 | biçim | yaylı tutucularla tavana gömülen yuvarlak gövde | fotoğraf |
| MK 400 | biçim | ince, yuvarlak disk biçimli sıva üstü gövde | fotoğraf |
| MO 100-120 | biçim | uzun, lineer etanj gövde | fotoğraf |
| MO 100-120 | ölçü | ölçü çiziminde boy 1200 mm, yükseklik 70 mm | fotoğraf (ölçü çizimi) |
| MO 100-60 | biçim | lineer etanj gövde | fotoğraf |
| MO 100-60 | ölçü | ölçü çiziminde boy 600 mm, yükseklik 70 mm | fotoğraf (ölçü çizimi) |
| MO 101-120 | biçim | gri uç kapaklı uzun, lineer etanj gövde | fotoğraf |
| MO 101-120 | ölçü | ölçü çiziminde boy 1200 mm, yükseklik 70 mm | fotoğraf (ölçü çizimi) |
| MO 101-60 | biçim | gri uç kapaklı lineer etanj gövde | fotoğraf |
| MO 101-60 | ölçü | ölçü çiziminde boy 600 mm, yükseklik 70 mm | fotoğraf (ölçü çizimi) |
| MYT 100 | biçim | ışık yüzeyinde sıra sıra lens bulunan lineer yüksek tavan gövdesi | fotoğraf |
| MYT 100 | ölçü | ölçü çiziminde boy 1500 mm, ışık yüzeyi genişliği 100 mm | fotoğraf (ölçü çizimi) |
| MYT 101 | biçim | ince desenli difüzörlü lineer yüksek tavan gövdesi | fotoğraf |
| MYT 101 | ölçü | ölçü çiziminde boy 1500 mm, gövde genişliği 145 mm | fotoğraf (ölçü çizimi) |
| MYT 102 | biçim | şeffaf kapaklı lineer yüksek tavan gövdesi | fotoğraf |
| MYT 102 | ölçü | ölçü çiziminde boy 1500 mm, gövde genişliği 145 mm | fotoğraf (ölçü çizimi) |
| MYT 103 | biçim | desenli difüzörlü lineer yüksek tavan gövdesi | fotoğraf |
| MYT 103 | ölçü | ölçü çiziminde boy 1500 mm, gövde genişliği 145 mm | fotoğraf (ölçü çizimi) |
| MR 1071 | model adı | Shark | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | gövde | alüminyum gövde | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | özellik | optik lens | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | IP | IP20 | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | gövde rengi | Siyah, Beyaz, RAL | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | güç | 24 / 40 W | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | ışık akısı | 1968 / 3240 lm | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1071 | ışık açısı | 45° | https://masialux.com/api/products/116 + https://masialux.com/api/products/117 |
| MR 1081 | model adı | Vira | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | gövde | alüminyum gövde | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | özellik | yüksek saflıkta alüminyum reflektör | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | cam / difüzör | temperli cam | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | IP | IP20 | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | gövde rengi | Siyah, Beyaz, RAL | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | güç | 15 / 20 / 27 / 38 W | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | ışık akısı | 1620 / 2100 / 2134 / 2727 / 2754 / 3770 lm | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1081 | ışık açısı | 15 / 30 / 45 / 60° | https://masialux.com/api/products/106 + https://masialux.com/api/products/107 |
| MR 1090 | model adı | Dora | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | gövde | alüminyum gövde | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | yüzey | elektrostatik toz boya | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | özellik | optik lens | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | IP | IP20 | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | gövde rengi | Siyah, Beyaz, RAL | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | renk sıcaklığı | 2700K, 3000K, 4000K, 6500K | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | güç | 15 / 20 / 27 / 38 W | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | ışık akısı | 1636 / 2121 / 2125 / 2745 / 2754 / 3781 lm | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
| MR 1090 | ışık açısı | 36 / 50° | https://masialux.com/api/products/111 + https://masialux.com/api/products/112 + https://masialux.com/api/products/462 |
