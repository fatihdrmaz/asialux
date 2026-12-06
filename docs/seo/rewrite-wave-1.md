# Ürün metinleri özgünleştirme — dalga 1 (2026-12-06)

Kapsam: Ray Spot (39), Magnet (15), Lineer (13) ürünlerinin TR **alt başlık + açıklama** metinleri ve Hakkımızda'daki
masialux.com ile birebir 7 cümle. EN / AR bu yeni TR metinden yeniden çevrildi (makine çevirisi katmanı, durum
`machine`; `docs/translations/review-*.csv`). **Draft PR — sahip örnekleri kontrol edecek, merge edilmedi.**

## Kural ve uygulama

- **Aynı bilgi, yeni ifade.** Teknik değerler, ürün kodları, birimler, özellikler ve kullanım alanları korunur; yeni
  iddia, rakam, sertifika ya da kullanım alanı eklenmedi, bilgi çıkarılmadı.
- **Yorum (sahip onayına sunulur):** Eski açıklamaların çoğu tek satırdı ("Asialux Ledli Ray Spot Armatür MR 1001").
  Yeni açıklamalar yalnız **aynı ürün sayfasında zaten yazan** verilerden kuruldu (teknik tablo, özellikler, kullanım
  alanları, renk seçenekleri). Sayfaya yeni bilgi girmedi; aynı bilgi düzyazıyla tekrar edildi. İlk taslakta geçen
  "yüksek tavanlı", "ofis", "vitrin", "tezgâh", "kayıpsız", "serinin en güçlüsü" gibi sayfada dayanağı olmayan ifadeler
  çıkarıldı.
- Her ürün farklı cümle yapısıyla yazıldı (şablon tekrarı yok, ölçüm aşağıda); masialux.com metniyle birebir cümle yok.
- **Seri adı düzeltmesi:** iki üründe eski alt başlık yanlış seriyi yazıyordu; ürün adı ve kaynak kayıt doğru seriyi
  veriyor: MR 1040 "Renardo" → **Bera**, MR 1050-60 "Lanzo" → **Lairo**. (Not: kaynak kayıt MR 1040 için 20 / 27 / 38 W
  listeliyor; sitedeki teknik tablo 27 / 38 W — teknik değerlere bu işte dokunulmadı.)
- **Yazılmayanlar (4):** MR 1071, MR 1081, MR 1090 ve MRM 300-60'ta alt başlık, açıklama ve teknik veri yok;
  yazmak bilgi eklemek olacağı için boş bırakıldı.
- Uygulama: `data/productCopy.tr.json` (yeni TR katmanı, `getProductDetail` kazınmış metnin üzerine uygular);
  MR 1001'in elle yazılmış EN / AR alt başlık / açıklaması çeviri belleğine taşındı.

## Ölçüm (aynı yöntem: duplicate-content.md)

Önce = canlı site (2026-12-06), sonra = bu dalın yerel üretim derlemesi. masialux kaydı bulunan 44 / 63 ürün.

| Ölçü | Önce | Sonra |
| --- | --- | --- |
| Alt başlık + açıklama, masialux'ta birebir geçen kelime oranı | 10.3% | **0.0%** |
| Tam ürün sayfası (TR), birebir kelime oranı | 85.5% | 81.2% |
| Ürünler arası benzerlik (alt başlık + açıklama, 3'lü kelime dizisi Jaccard) ortalama | 0.156 | **0.012** |
| En benzer iki ürün | 1.00 | 0.20 |
| Benzerliği > 0,50 olan ürün çifti | 99 / 1953 | **0** |
| Hakkımızda: masialux ile birebir cümle | 7 / 18 | **0 / 19** |
| Hakkımızda: ortak 5'li kelime dizisi | %50,9 | %14,5 (kalan kısım kapsam dışı cümlelerden) |

**Tam sayfa oranının yüksek kalmasının nedeni:** ürün sayfası kelimelerinin büyük kısmı montaj / güvenlik uyarıları ve
garanti metni (masialux ile aynı, her üründe aynı). Bu metin dalga 1 kapsamında değil; önerilen çözüm grup başına tek
"Montaj, güvenlik ve garanti" sayfası (action-plan.md eylem 10). O adım yapılınca tam sayfa oranı belirgin düşer.

## Sahip kontrolü için 10 ürün (önce / sonra)

### MR 1001 — /products/ray-spot/mr-1001

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux Luca Serisi Ledli Ray Spot Armatür MR 1001 \| 20W – 27W | Luca serisinden MR 1001: 20 W veya 27 W güç seçenekli LED ray spot |
| Açıklama | Asialux Ledli Ray Spot Armatür MR 1001 | MR 1001, enjeksiyon kafalı alüminyum gövdesi ve yüksek saflıkta alüminyum reflektörüyle dekorasyon, mağaza, süpermarket ve konut uygulamalarında ışığı istenen noktaya yönlendirir. Elektronik balastlı yapısı soketli ya da rozanslı uygulanır; yüzeyi elektrostatik toz boyayla bitirilir. |
| EN (makine) | Asialux Luca Series LED Track Spot MR 1001 \| 20W – 27W | Luca series MR 1001: LED track spot with a choice of 20 W or 27 W — With its die-cast aluminium body and head and high-purity aluminium reflector, MR 1001 directs light exactly where it is needed in decorative, retail, supermarket and residential settings. The electronic-ballast unit is installed with a socket or canopy, and the surface is finished in electrostatic powder coating. |

### MR 1020-118 — /products/ray-spot/mr-1020-118

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux LANZo Serisi Ledli Ray Spot Armatür MR 1020-118 \| 20W – 27W – 38W | Lanzo serisi MR 1020-118: 20, 27 ya da 38 W LED ray spot |
| Açıklama | Asialux Ledli Ray Spot Armatür MR 1020-118 | MR 1020-118, 38 W seçeneğinde 4150 lümene kadar ışık verir; mağaza ve süpermarket aydınlatması için üç güç kademesi sunar. Mid Power LED kaynak, alüminyum enjeksiyon gövde ve kafa birlikte çalışır; montaj soketli ya da rozanslı yapılır. |
| EN (makine) | Asialux Lanzo Series LED Track Spot MR 1020-118 \| 20W – 27W – 38W | Lanzo series MR 1020-118: 20, 27 or 38 W LED track spot — MR 1020-118 delivers up to 4150 lumens in its 38 W option and offers three power levels for retail and supermarket lighting. A Mid Power LED source works with a die-cast aluminium body and head; installation is with a socket or canopy. |

### MR 1021-100 — /products/ray-spot/mr-1021-100

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux Zena Serisi Ray Spot Armatür MR 1021-100 \| 20W – 27W | Zena serisi MR 1021-100 ray spot armatür; 20 W ya da 27 W |
| Açıklama | — | Zena MR 1021-100, 15°, 30°, 45° ve 60° ışık açısı seçenekleriyle dar vurgudan geniş dağılıma kadar seçilebilen bir ray spottur. Alüminyum gövde, yüksek saflıkta reflektör ve tamperli cam ile IP20 sınıfında, 2107–2780 lm aralığında çalışır. |
| EN (makine) | Asialux Zena Series Track Spot Luminaire MR 1021-100 \| 20W – 27W | Zena series MR 1021-100 track spot luminaire; 20 W or 27 W — Zena MR 1021-100 is a track spot offering 15°, 30°, 45° and 60° beam angles, from a narrow accent to a wide spread. With an aluminium body, high-purity reflector and tempered glass it is rated IP20 and works between 2107 and 2780 lm. |

### MR 1070 — /products/ray-spot/mr-1070

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux Grado Serisi Ray Spot Armatür MR 1070 \| 10W – 12W – 15W – 20W – 33W – 40W | Grado MR 1070 ray spot — 10 W'tan 40 W'a altı güç seçeneği |
| Açıklama | — | Grado serisi 10, 12, 15, 20, 33 ve 40 W güç seçenekleriyle aynı tasarımı farklı ışık ihtiyaçlarına uyarlar. Ayarlanabilir optik lensi, alüminyum gövdesi ve IP20 koruma sınıfıyla 1008–3980 lm aralığında çalışır; gövde rengi siyahtır. |
| EN (makine) | Asialux Grado Series Track Spot Luminaire MR 1070 \| 10W – 12W – 15W – 20W – 33W – 40W | Grado MR 1070 track spot — six power options from 10 W to 40 W — The Grado series adapts one design to different lighting needs with 10, 12, 15, 20, 33 and 40 W options. With an adjustable optical lens, aluminium body and IP20 rating it works between 1008 and 3980 lm; the body colour is black. |

### MR 307 — /products/ray-spot/mr-307

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux golobo Serisi Ledli Ray Spot Armatür MR 307 \| 5W – 8W | GU10 ampullü Golobo: MR 307 LED ray spot, 5–8 W |
| Açıklama | Asialux Ledli Ray Spot Armatür MR 307 | MR 307, GU10 ampulle 460 ile 670 lm arasında ışık veren bir ray spottur. Gövde ve kafa alüminyum enjeksiyondan, reflektör yüksek saflıkta alüminyumdan üretilir. |
| EN (makine) | Asialux Golobo Series LED Track Spot MR 307 \| 5W – 8W | Golobo with a GU10 lamp: MR 307 LED track spot, 5–8 W — MR 307 is a track spot delivering between 460 and 670 lm with a GU10 lamp. The body and head are die-cast aluminium and the reflector is high-purity aluminium. |

### MR 1040 — /products/ray-spot/mr-1040

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux Renardo Serisi Ledli Ray Spot Armatür MR 1040 \| 27W – 38W | Bera serisi MR 1040 LED ray spot · 27 W / 38 W |
| Açıklama | Asialux Ledli Ray Spot Armatür MR 1040 | MR 1040, 3150–4150 lm ışık akısıyla dekorasyon, mağaza ve süpermarket aydınlatmasında kullanılır. Mid Power LED kaynağı alüminyum enjeksiyon gövdede çalışır; gövde rengi siyah, beyaz ya da RAL olarak seçilir. |
| EN (makine) | Asialux Renardo Series LED Track Spot MR 1040 \| 27W – 38W | Bera series MR 1040 LED track spot · 27 W / 38 W — With a luminous flux of 3150–4150 lm, MR 1040 is used in decorative, retail and supermarket lighting. Its Mid Power LED source works in a die-cast aluminium body; the body colour can be black, white or RAL. |

### MS 503-400 — /products/linear/ms-503-400

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 503-400 \| 32 W | Nora MS 503-400 — sıva üstü ya da sarkıt uygulanan 32 W lineer armatür |
| Açıklama | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 503-400 | MS 503-400, 2100 lümenlik ışığıyla mağaza, süpermarket ve konutlarda hem tavana sıva üstü hem de sarkıt olarak kullanılabilir. Metal sıvama gövdesi elektrostatik toz boyalıdır, elektronik balastla çalışır. |
| EN (makine) | Asialux Nora Series Surface-Mounted, Pendant and Linear Luminaire MS 503-400 \| 32W | Nora MS 503-400 — 32 W linear luminaire for surface or pendant installation — With 2100 lumens, MS 503-400 can be used in stores, supermarkets and homes either surface-mounted on the ceiling or as a pendant. Its sheet-metal body is electrostatically powder coated and works with an electronic ballast. |

### MS 620 — /products/linear/ms-620

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | Asialux Nora Serisi Sıva Üstü Lineer Armatür MS 620 \| 32W | Nora serisi MS 620 — 32 W sıva üstü lineer armatür |
| Açıklama | — | 1000 mm uzunluğundaki MS 620, alüminyum enjeksiyon gövdesi ve mat ya da opal pleksiglas seçenekleriyle 2517 lm ışık verir. Mid Power LED kaynağı elektronik balastla çalışır; koruma sınıfı IP20'dir. |
| EN (makine) | Asialux Nora Series Surface-Mounted Linear Luminaire MS 620 \| 32W | Nora series MS 620 — 32 W surface-mounted linear luminaire — At 1000 mm long, MS 620 delivers 2517 lm with its die-cast aluminium body and matt or opal acrylic options. Its Mid Power LED source works with an electronic ballast; the protection rating is IP20. |

### MRM 100 — /products/magnet/mrm-100

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | MAGNET Ray spotunuzu; | Magnet serisi MRM 100 — 24° reflektörlü manyetik ray spot, 12 W |
| Açıklama | Asialux Magnet Ray Spot Armatür | MRM 100, 48 V DC manyetik raya takılan ve 957 lümen veren bir spottur; 24° reflektörü ışığı dar bir noktada toplar. Metal gövdesi elektrostatik toz boyalıdır, renk sadakati CRI > 90, koruma sınıfı IP20'dir. |
| EN (makine) | MAGNET Your track spot; | Magnet series MRM 100 — magnetic track spot with a 24° reflector, 12 W — MRM 100 is a spot for 48 V DC magnetic track delivering 957 lumens; its 24° reflector concentrates the light on a narrow point. The metal body is electrostatically powder coated, colour rendering is CRI > 90 and the rating is IP20. |

### MRM 107 — /products/magnet/mrm-107

| | Önce | Sonra |
| --- | --- | --- |
| Alt başlık | MAGNET Ray Sarkıtınızı; | Magnet serisi MRM 107 — 120° reflektörlü manyetik ray sarkıt, 12 W |
| Açıklama | Asialux Magnet Ray Sarkıt Armatür | MRM 107, manyetik raydan sarkıt olarak asılan ve 120° reflektörüyle ışığı geniş bir alana yayan bir armatürdür. 48 V DC ile 1057 lm ışık verir; metal gövdesi elektrostatik toz boyalıdır, CRI > 90'dır. |
| EN (makine) | Magnetic Track Pendant | Magnet series MRM 107 — magnetic track pendant with a 120° reflector, 12 W — MRM 107 is a luminaire suspended as a pendant from magnetic track, spreading light over a wide area with its 120° reflector. It delivers 1057 lm on 48 V DC; its metal body is electrostatically powder coated, with CRI > 90. |

## Hakkımızda (TR; EN / AR aynı anlamla yeniden yazıldı)

| Alan | Önce | Sonra |
| --- | --- | --- |
| storyP2 | Her bir detayda kusursuz tasarım, işlevsellik ve uzun ömürlülük dengesi gözetilir. Bu yaklaşım yalnızca aydınlatma değil; mekânın ruhuna dokunan, yaşam alanlarını dönüştüren ışık deneyimleri yaratır. Küresel trendleri ve teknolojik gelişmeleri yakından takip eden ekibimiz, enerji verimliliğini estetikle buluşturarak sektöre yön veren çözümler sunmaktadır. | Her bir detayda kusursuz tasarım, işlevsellik ve uzun ömürlülük dengesi gözetilir. Amacımız yalnızca bir alanı aydınlatmak değil; mekânın karakterine dokunan, yaşam alanlarını değiştiren bir ışık deneyimi kurmaktır. Küresel trendleri ve teknolojik gelişmeleri yakından takip eden ekibimiz, enerji verimliliğini estetikle buluşturarak sektöre yön veren çözümler sunmaktadır. |
| qualityIntro | Asialux için kalite, yalnızca bir standart değil; ışığın, tasarımın ve mühendisliğin mükemmel bir dengede buluştuğu bir değer anlayışıdır. | Asialux'ta kalite bir standardın ötesinde bir değerdir: ışık, tasarım ve mühendislik ancak birlikte dengelendiğinde anlam kazanır. |
| qualityP1 | Zamana gösterilen özen ve kaliteye olan bağlılık, üretim politikamızın temelini oluşturur. Kalite, AR-GE aşamasında başlayan bir yolculuktur ve bu yolculuk ürün montajına kadar süren titiz bir denetim zinciriyle devam eder. Kullandığımız her malzeme, yalnızca estetik ve dayanıklılık açısından değil; insan sağlığına ve doğaya duyarlılığı ile de seçilir. | Üretim politikamız, zamana gösterdiğimiz özen ve kaliteden ödün vermeme kararlılığı üzerine kuruludur. Kalite süreci AR-GE aşamasında başlar; ürün montajına kadar her adım titiz bir denetimden geçer. Malzemelerimizi estetik ve dayanıklılığın yanında insan sağlığına ve doğaya duyarlılıklarını da gözeterek seçeriz. |
| qualityP2 | Asialux, aydınlatmayı yalnızca bir teknik unsur olarak değil, mekânın ruhunu şekillendiren bir sanat formu olarak görür ve bu anlayış, her ürünümüzde sessiz bir zarafetle kendini gösterir. | Bizim için aydınlatma teknik bir bileşenden ibaret değil; mekânın karakterini biçimlendiren bir sanattır. Bu bakış, her ürünümüzde sade ve zarif bir dille kendini gösterir. |
| productionP1 | Hedefimiz, yalnızca ürün üretmek değil; ışığın kalitesini, estetiğini ve verimliliğini ileri teknolojiyle birleştirerek, sektöre yön veren çözümler geliştirmektir. Entegre üretim anlayışımızı, yenilikçi mühendislik ve sürekli gelişen tasarım vizyonumuzla güçlendiriyoruz. | Yalnızca ürün üretmeyi değil, ışığın kalitesini, estetiğini ve verimliliğini ileri teknolojiyle bir araya getiren, sektöre yön veren çözümler geliştirmeyi hedefliyoruz. Entegre üretim anlayışımızı, yenilikçi mühendislik ve sürekli gelişen tasarım vizyonumuzla güçlendiriyoruz. |

## Tüm liste (63 ürün, TR)

| Ürün | Alt başlık (önce → sonra) | Açıklama (önce → sonra) |
| --- | --- | --- |
| MR 1001 | Asialux Luca Serisi Ledli Ray Spot Armatür MR 1001 \| 20W – 27W → **Luca serisinden MR 1001: 20 W veya 27 W güç seçenekli LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1001 → MR 1001, enjeksiyon kafalı alüminyum gövdesi ve yüksek saflıkta alüminyum reflektörüyle dekorasyon, mağaza, süpermarket ve konut uygulamalarında ışığı istenen noktaya yönlendirir. Elektronik balastlı yapısı soketli ya da rozanslı uygulanır; yüzeyi elektrostatik toz boyayla bitirilir. |
| MR 1002 | Asialux Luca Serisi Ledli Ray Spot Armatür MR 1002 \| 20W – 27W → **Luca ailesinin ikinci modeli MR 1002 — 20 W ve 27 W, LED** | Asialux Ledli Ray Spot Armatür MR 1002 → Raya takılan MR 1002, 2380 ile 3150 lümen arasında ışık veren Mid Power LED kaynağıyla dekoratif ve ticari aydınlatmada kullanılır. Siyah, beyaz ya da RAL renginde sipariş edilebilen gövde alüminyum enjeksiyondan üretilir. |
| MR 1010-100 | Asialux LİMA Serisi Ledli Ray Spot Armatür MR 1010-100 \| 20W – 27W → **Lima MR 1010-100 ray spot: LED, 20 W / 27 W** | Asialux Ledli Ray Spot Armatür MR 1010-100 → Lima serisinin 100'lük gövdesi, 20 W ve 27 W seçenekleriyle mağaza ve süpermarketlerde vurgu ışığı sağlar. Alüminyum reflektör ışığı toplar; armatür soket ya da rozans ile, elektronik balastla monte edilir. |
| MR 1010-85 | Asialux LİMA Serisi Ledli Ray Spot Armatür MR 1010-85 \| 15W – 20W → **Daha kompakt Lima: MR 1010-85, 15 W ya da 20 W LED** | Asialux Ledli Ray Spot Armatür MR 1010-85 → MR 1010-85, 1615–2380 lm aralığında çalışan Lima modelidir; mağaza, süpermarket ve konut aydınlatmasında kullanılır. 2700 K'den 6500 K'e dört renk sıcaklığı ve toz boyalı alüminyum gövdesiyle mekâna uyum sağlar. |
| MR 1020-100 | Asialux lanzo Serisi Ledli Ray Spot Armatür MR 1020-100 \| 20W – 27W → **MR 1020-100 · Lanzo serisi LED ray spot, 20–27 W** | Asialux Ledli Ray Spot Armatür MR 1020-100 → Lanzo'nun 100'lük modeli, 500 ile 925 mA arasındaki sürücü akımı seçenekleriyle 20 W ya da 27 W olarak hazırlanır. Yüksek saflıkta alüminyum reflektörü ışığı yönlendirir; gövde elektrostatik toz boyalıdır. |
| MR 1020-118 | Asialux LANZo Serisi Ledli Ray Spot Armatür MR 1020-118 \| 20W – 27W – 38W → **Lanzo serisi MR 1020-118: 20, 27 ya da 38 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1020-118 → MR 1020-118, 38 W seçeneğinde 4150 lümene kadar ışık verir; mağaza ve süpermarket aydınlatması için üç güç kademesi sunar. Mid Power LED kaynak, alüminyum enjeksiyon gövde ve kafa birlikte çalışır; montaj soketli ya da rozanslı yapılır. |
| MR 1020-60 | Asialux LANZO Serisi Ledli Ray Spot Armatür MR 1020-60 \| 8W – 10W → **Lanzo'nun küçük ölçüsü MR 1020-60 — 8 W veya 10 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1020-60 → Konut ve dekoratif uygulamalarda MR 1020-60, 587–654 lm ışık akısıyla çalışır. Alüminyum enjeksiyon gövdesi ve reflektörüyle ışığı kontrollü verir; siyah, beyaz ya da RAL renk seçenekleri vardır. |
| MR 1020-85 | Asialux Lanzo Serisi Ledli Ray Spot Armatür MR 1020-85 \| 15W – 20W → **Orta boy Lanzo: MR 1020-85, 15 W / 20 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1020-85 → MR 1020-85, 500 mA sürücü akımıyla 1615 ya da 2380 lümen üretir; mağaza ve süpermarketten konuta kadar kullanılır. Elektronik balastla soket veya rozans üzerine kurulur, gövdesi elektrostatik toz boyayla kaplanır. |
| MR 1021-100 | Asialux Zena Serisi Ray Spot Armatür MR 1021-100 \| 20W – 27W → **Zena serisi MR 1021-100 ray spot armatür; 20 W ya da 27 W** | — → Zena MR 1021-100, 15°, 30°, 45° ve 60° ışık açısı seçenekleriyle dar vurgudan geniş dağılıma kadar seçilebilen bir ray spottur. Alüminyum gövde, yüksek saflıkta reflektör ve tamperli cam ile IP20 sınıfında, 2107–2780 lm aralığında çalışır. |
| MR 1030-100 | Asialux SENITA Serisi Ledli Ray Spot Armatür MR 1030-100 \| 20W – 27W → **Senita MR 1030-100: LED ray spot, iki güç seçeneği (20 W, 27 W)** | Asialux Ledli Ray Spot Armatür MR 1030-100 → Senita serisinin büyük gövdesi, 3150 lümene ulaşan ışığıyla mağaza ve süpermarket aydınlatmasında kullanılır. Enjeksiyon kafalı alüminyum gövde, toz boya yüzey ve dört renk sıcaklığı seçeneği sunar. |
| MR 1030-85 | Asialux senıta Serisi Ledli Ray Spot Armatür MR 1030-85 \| 15W – 20W → **Senita ailesinden MR 1030-85 — 15 W ve 20 W LED** | Asialux Ledli Ray Spot Armatür MR 1030-85 → Senita'nın çizgisini 15 W ve 20 W güçte sunan MR 1030-85, 1615 ile 2380 lm arasında ışık verir. Reflektörü yüksek saflıkta alüminyumdur; armatür elektronik balastla soketli ya da rozanslı bağlanır. |
| MR 1040 | Asialux Renardo Serisi Ledli Ray Spot Armatür MR 1040 \| 27W – 38W → **Bera serisi MR 1040 LED ray spot · 27 W / 38 W** | Asialux Ledli Ray Spot Armatür MR 1040 → MR 1040, 3150–4150 lm ışık akısıyla dekorasyon, mağaza ve süpermarket aydınlatmasında kullanılır. Mid Power LED kaynağı alüminyum enjeksiyon gövdede çalışır; gövde rengi siyah, beyaz ya da RAL olarak seçilir. |
| MR 1050-60 | Asialux LANZO Serisi Ledli Ray Spot Armatür MR 1050-60 \| 10W → **Lairo MR 1050-60 — 10 W'lık kompakt LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1050-60 → MR 1050-60, 1165 lümenlik ışığıyla dekoratif vurgu ve konut aydınlatmasında kullanılır. 500 mA sürücü akımı, alüminyum reflektör ve elektrostatik toz boya ile üretilir. |
| MR 1060 | Asialux bruna Serisi Ledli Ray Spot Armatür MR 1060 \| 20W → **Bruna serisi MR 1060: 20 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 1060 → MR 1060, alüminyum enjeksiyon gövdesi ve yüksek saflıkta reflektörüyle 1380 lm ışık verir; mağaza ve konut raylarında kullanılır. Soket ya da rozans ile, elektronik balastla monte edilir. |
| MR 1070 | Asialux Grado Serisi Ray Spot Armatür MR 1070 \| 10W – 12W – 15W – 20W – 33W – 40W → **Grado MR 1070 ray spot — 10 W'tan 40 W'a altı güç seçeneği** | — → Grado serisi 10, 12, 15, 20, 33 ve 40 W güç seçenekleriyle aynı tasarımı farklı ışık ihtiyaçlarına uyarlar. Ayarlanabilir optik lensi, alüminyum gövdesi ve IP20 koruma sınıfıyla 1008–3980 lm aralığında çalışır; gövde rengi siyahtır. |
| MR 301 | Asialux golobo Serisi Ledli Ray Spot Armatür MR 301 \| 20W – 27W → **Golobo MR 301 LED ray spot, 20 W ya da 27 W** | Asialux Ledli Ray Spot Armatür MR 301 → Golobo serisinin LED modeli MR 301, 500–925 mA sürücü akımıyla 2380 veya 3150 lümen üretir. Alüminyum enjeksiyon kafası ve reflektörü, toz boyalı yüzeyi ile mağaza ve konut raylarında kullanılır. |
| MR 307 | Asialux golobo Serisi Ledli Ray Spot Armatür MR 307 \| 5W – 8W → **GU10 ampullü Golobo: MR 307 LED ray spot, 5–8 W** | Asialux Ledli Ray Spot Armatür MR 307 → MR 307, GU10 ampulle 460 ile 670 lm arasında ışık veren bir ray spottur. Gövde ve kafa alüminyum enjeksiyondan, reflektör yüksek saflıkta alüminyumdan üretilir. |
| MR 418 | Asialux nora Serisi Ledli Ray Spot Armatür MR 418 \| 5W – 8W → **Nora serisi MR 418 — GU10 ampullü LED ray spot, 5 W / 8 W** | Asialux Ledli Ray Spot Armatür MR 418 → MR 418, GU10 ampul yuvasıyla 460–670 lümenlik bir vurgu ışığı sağlar; dekorasyon ve konut aydınlatmasında kullanılır. Elektrostatik toz boyalı alüminyum gövdesi siyah, beyaz veya RAL renginde hazırlanır. |
| MR 418-1 | Asialux nora Serisi Ledli Ray Spot Armatür MR 418-1 \| 5W – 8W → **MR 418-1: Nora ailesinden GU10'lu LED ray spot (5–8 W)** | Asialux Ledli Ray Spot Armatür MR 418-1 → Nora tasarımının bu varyantı, enjeksiyon kafalı alüminyum gövde ve yüksek saflıkta reflektörle GU10 ampulün ışığını toplar. Elektronik balastla soketli ya da rozanslı uygulanır; 2700 K'den 6500 K'e renk sıcaklığı seçilebilir. |
| MR 418-2 | Asialux nora Serisi Ledli Ray Spot Armatür MR 418-2 \| 5W – 8W → **Nora MR 418-2 LED ray spot · GU10, 5 W veya 8 W** | Asialux Ledli Ray Spot Armatür MR 418-2 → Mağaza ve süpermarket raylarında kullanılan MR 418-2, GU10 ampulle 460 ile 670 lm arasında ışık verir. Gövde alüminyum enjeksiyondur, yüzeyi elektrostatik toz boyayla kaplanır. |
| MR 421 | Asialux nora Serisi Ledli Ray Spot Armatür MR 421 \| 5W – 8W → **GU10'lu Nora modeli MR 421 — 5–8 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 421 → MR 421, Nora serisinin çizgisini GU10 ampulle birleştirir; 5 W ya da 8 W seçenekte 460–670 lümen üretir. Yüksek saflıkta alüminyum reflektörü ışığı yönlendirir, gövde rengi siyah, beyaz ya da RAL olabilir. |
| MR 423 | Asialux nora Serisi Ledli Ray Spot Armatür MR 423 \| 5W – 8W → **Nora serisi MR 423: GU10 ampullü LED ray spot armatür** | Asialux Ledli Ray Spot Armatür MR 423 → Ev ve dekoratif uygulamalar için MR 423, 5–8 W aralığında 460 ile 670 lm ışık verir. Alüminyum enjeksiyon gövdesi elektronik balastla soket ya da rozans üzerine monte edilir. |
| MR 425-100 | Asialux ROTELLA Serisi Ledli Ray Spot Armatür MR 425-100 \| 20W – 27W → **Rotella MR 425-100 — 20 W veya 27 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 425-100 → Rotella'nın 100'lük modeli, 500–925 mA sürücü akımıyla 2380–3150 lm ışık üretir ve mağaza aydınlatmasında ürünü belirginleştirir. Mid Power LED kaynağı, alüminyum enjeksiyon gövde ve toz boya yüzeyle birlikte gelir. |
| MR 425-118 | Asialux ROTELLA Serisi Ledli Ray Spot Armatür MR 425-118 \| 20W – 27W – 38W → **Rotella serisi MR 425-118: 20 / 27 / 38 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 425-118 → Üç güç kademesiyle MR 425-118, 4150 lümene kadar ışık verir. Sürücü akımı 800–925 mA arasındadır; yüksek saflıkta alüminyum reflektör ışığı hedefe toplar. |
| MR 425-85 | Asialux rotella Serisi Ledli Ray Spot Armatür MR 425-85 \| 15W – 20W → **Kompakt Rotella: MR 425-85 LED ray spot, 15–20 W** | Asialux Ledli Ray Spot Armatür MR 425-85 → MR 425-85, 1615 ya da 2380 lümenlik ışığıyla mağaza, süpermarket ve konut aydınlatmasında vurgu verir. Elektronik balastla soketli veya rozanslı kurulur; gövde siyah, beyaz ya da RAL renginde sunulur. |
| MR 501 | Asialux saturn Serisi Ledli Ray Spot Armatür MR 501 \| 20W – 27W → **Saturn serisi MR 501: LED ray spot, 20 W / 27 W** | Asialux Ledli Ray Spot Armatür MR 501 → MR 501, 500–800 mA sürücü akımıyla 2380–3150 lm ışık verir; mağaza ve süpermarketlerde ürün sergilemeye yönelik bir ray spotudur. Alüminyum enjeksiyon gövde ve kafa, elektrostatik toz boyayla tamamlanır. |
| MR 502 | Asialux saturn Serisi Ledli Ray Spot Armatür MR 502 \| 20W – 27W → **MR 502 — Saturn ailesinin LED ray spotu (20 ya da 27 W)** | Asialux Ledli Ray Spot Armatür MR 502 → Saturn tasarımının ikinci modeli MR 502, Mid Power LED kaynağı ve yüksek saflıkta alüminyum reflektörüyle dekoratif ve ticari raylarda kullanılır. 2700, 3000, 4000 ve 6500 K renk sıcaklığı seçenekleri vardır. |
| MR 601-100 | Asialux Renardo Serisi Ledli Ray Spot Armatür MR 601-100 \| 20W – 27W → **Renardo MR 601-100 ray spot · LED, 20–27 W** | Asialux Ledli Ray Spot Armatür MR 601-100 → Renardo serisinin 100'lük gövdesi, 2380 ile 3150 lümen arasında ışık vererek dekorasyon ve mağaza aydınlatmasını üstlenir. Armatür elektronik balastla soketli ya da rozanslı bağlanır; gövdesi alüminyum enjeksiyondur. |
| MR 601-118 | Asialux Renardo Serisi Ledli Ray Spot Armatür MR 601-118 \| 20W – 27W – 38W → **Renardo serisi MR 601-118: 20, 27 veya 38 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 601-118 → MR 601-118, 800–925 mA sürücü akımı seçenekleriyle 4150 lümene kadar çıkar; mağaza ve süpermarket projelerinde üç güç kademesi sunar. Toz boyalı gövde siyah, beyaz ya da RAL renginde üretilir. |
| MR 602-100 | Asialux Renardo Serisi Ledli Ray Spot Armatür MR 602-100 \| 20W – 27W → **Renardo ailesinden MR 602-100 — LED ray spot, 20 W / 27 W** | Asialux Ledli Ray Spot Armatür MR 602-100 → MR 602-100, yüksek saflıkta alüminyum reflektörü ve Mid Power LED kaynağıyla 2380–3150 lm ışık verir. Mağaza, süpermarket ve konut raylarına soket ya da rozans ile, elektronik balastla takılır. |
| MR 701-100 | Asialux LUCIANO Serisi Ledli Ray Spot Armatür MR 701-100 \| 20W – 27W → **Luciano serisi MR 701-100 LED ray spot (20–27 W)** | Asialux Ledli Ray Spot Armatür MR 701-100 → Luciano'nun 100'lük modeli, enjeksiyon kafalı alüminyum gövdesiyle 500–800 mA sürücü akımında çalışır ve 3150 lümene kadar ışık verir. Elektrostatik toz boya yüzeyi siyah, beyaz veya RAL renginde hazırlanır. |
| MR 701-85 | Asialux lucıano Serisi Ledli Ray Spot Armatür MR 701-85 \| 15W – 20W → **MR 701-85: Luciano'nun 15 W / 20 W LED ray spotu** | Asialux Ledli Ray Spot Armatür MR 701-85 → MR 701-85, 1615–2380 lm ışık akısıyla mağaza ve konutlarda kullanılan bir vurgu armatürüdür. Yüksek saflıkta alüminyum reflektör kullanır; montajı soketli ya da rozanslıdır. |
| MR 801-100 | Asialux NENA Serisi Ledli Ray Spot Armatür MR 801-100 \| 20W – 27W → **Nena MR 801-100 — LED ray spot, 20 W ya da 27 W** | Asialux Ledli Ray Spot Armatür MR 801-100 → Nena serisinin büyük gövdesi MR 801-100, mağaza ve süpermarket aydınlatmasında 2380 ile 3150 lümen arasında çalışır. Alüminyum enjeksiyon gövde, elektronik balast ve dört renk sıcaklığı seçeneğiyle gelir. |
| MR 801-85 | Asialux nena Serisi Ledli Ray Spot Armatür MR 801-85 \| 15W – 20W → **Nena ailesinin orta ölçüsü: MR 801-85, 15–20 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 801-85 → MR 801-85, 500 mA sürücü akımıyla 1615 ya da 2380 lümen verir; mağaza ve süpermarketlerde ölçülü bir vurgu sağlar. Gövdesi elektrostatik toz boyalı alüminyumdur, reflektörü yüksek saflıktadır. |
| MR 802-100 | Asialux NENA Serisi Ledli Ray Spot Armatür MR 802-100 \| 20W – 27W → **MR 802-100 · Nena serisi LED ray spot, iki güç kademesi** | Asialux Ledli Ray Spot Armatür MR 802-100 → 20 W ve 27 W seçenekleriyle MR 802-100, 3150 lümene kadar ışığını Mid Power LED kaynaktan alır. Dekorasyon, mağaza ve konut raylarında soketli ya da rozanslı kullanılır; renk seçenekleri siyah, beyaz ve RAL'dir. |
| MR 802-85 | Asialux nena Serisi Ledli Ray Spot Armatür MR 802-85 \| 15W – 20W → **Nena MR 802-85: 15 W veya 20 W LED ray spot** | Asialux Ledli Ray Spot Armatür MR 802-85 → MR 802-85, kompakt gövdesinde 1615–2380 lm ışık akısı ve 2700–6500 K renk sıcaklığı seçenekleri sunar. Enjeksiyon kafalı alüminyum gövde ve yüksek saflıkta reflektör, elektronik balastla birlikte çalışır. |
| MS 503-400 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 503-400 \| 32 W → **Nora MS 503-400 — sıva üstü ya da sarkıt uygulanan 32 W lineer armatür** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 503-400 → MS 503-400, 2100 lümenlik ışığıyla mağaza, süpermarket ve konutlarda hem tavana sıva üstü hem de sarkıt olarak kullanılabilir. Metal sıvama gövdesi elektrostatik toz boyalıdır, elektronik balastla çalışır. |
| MS 503-500 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 503-500 \| 57 W → **Nora serisi MS 503-500: 57 W sıva üstü / sarkıt lineer** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 503-500 → MS 503-500, 3700 lm ışık veren ve tavana doğrudan ya da askıyla monte edilen bir lineer armatürdür. Metal gövdesi siyah, beyaz veya RAL renginde toz boyayla bitirilir. |
| MS 503-600 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 503-600 \| 74 W → **MS 503-600 · Nora lineer armatür, 74 W** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 503-600 → MS 503-600, 4925 lümenlik ışığıyla mağaza ve süpermarketlerde sürekli bir ışık çizgisi oluşturur. Sıva üstü ya da sarkıt uygulanır; 2700 K'den 6500 K'e dört renk sıcaklığı seçeneği vardır. |
| MS 504-500 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 504-500 \| 32 W → **Nora MS 504-500 — 32 W lineer, sıva üstü veya sarkıt** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 504-500 → MS 504-500, 2100 lm ışık akısıyla mağazadan konuta sade bir lineer çözüm sunar. Metal sıvama gövde elektronik balastla çalışır, yüzeyi elektrostatik toz boyayla kaplanır. |
| MS 504-600 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 504-600 \| 37 W → **Nora ailesinden MS 504-600: 37 W sıva üstü / sarkıt lineer** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 504-600 → 37 W güç ve 2550 lümenle MS 504-600, mağaza, süpermarket ve dekoratif uygulamalarda dengeli bir ışık hattı kurar. Gövde rengi siyah, beyaz ya da RAL olarak seçilebilir. |
| MS 504-700 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 504-700 \| 57 W → **MS 504-700 — Nora serisinin 57 W lineer armatürü** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 504-700 → MS 504-700, 3700 lm ışık verir ve tavana sıva üstü ya da sarkıt olarak bağlanır. Metal sıvama gövdesi toz boyalıdır; elektronik balastla beslenir. |
| MS 619 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 619 \| 33 W → **Nora MS 619 lineer: 33 W, sıva üstü ya da sarkıt** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 619 → MS 619, 2750 lümenlik ışığıyla mağaza, süpermarket ve ev uygulamalarında hem tavan yüzeyinde hem askıda kullanılabilen bir lineer armatürdür. Metal sıvama gövde ve elektrostatik toz boya ile üretilir. |
| MS 620 | Asialux Nora Serisi Sıva Üstü Lineer Armatür MS 620 \| 32W → **Nora serisi MS 620 — 32 W sıva üstü lineer armatür** | — → 1000 mm uzunluğundaki MS 620, alüminyum enjeksiyon gövdesi ve mat ya da opal pleksiglas seçenekleriyle 2517 lm ışık verir. Mid Power LED kaynağı elektronik balastla çalışır; koruma sınıfı IP20'dir. |
| MS 621 | Asialux Nora Serisi Sıva Üstü Lineer Armatür MS 621 \| 32W → **MS 621: Nora ailesinin 1000 mm'lik sıva üstü lineeri, 32 W** | — → MS 621, mat veya opal pleksiglas seçenekli yüzeyiyle 2450 lümenlik yumuşak bir ışık dağıtır. Alüminyum enjeksiyon gövdesi elektrostatik toz boyalıdır; siyah, beyaz ya da RAL renk ve IP20 koruma sınıfıyla sunulur. |
| MS 622 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 622 \| 76 W → **Nora MS 622 — 76 W güçte sıva üstü / sarkıt lineer** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 622 → MS 622, 76 W güçte 4750 lümenlik ışık veren, sıva üstü ya da sarkıt uygulanan bir lineer armatürdür. Metal sıvama gövde elektronik balastla çalışır; dört renk sıcaklığı seçeneği vardır. |
| MS 623 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 623 \| 32 W → **MS 623 · Nora serisi lineer armatür, 32 W** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür → MS 623, 3500 lm ışık akısına sahip, tavana doğrudan ya da sarkıt olarak takılabilen bir lineer armatürdür. Elektrostatik toz boyalı metal gövdesi siyah, beyaz veya RAL renginde üretilir. |
| MS 660 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 660 \| 30 W → **Nora ailesinden MS 660: 30 W sıva üstü ve sarkıt lineer** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür → 30 W gücüyle 2050 lümen veren MS 660, dekoratif ve ticari tavanlarda sade bir ışık çizgisi oluşturur. Metal sıvama gövde, elektronik balast ve toz boya yüzeyle gelir. |
| MS 670 | Asialux nora Serisi sıva üstü sarkıt VE lineer Ms 670 \| 30 W → **Nora MS 670 — 30 W lineer, tavana ya da askıya** | Asialux Sıva Üstü Sarkıt ve Lineer Armatür MS 670 → MS 670, 2050 lm ışığıyla konut ve ticari mekânlarda sıva üstü veya sarkıt olarak kullanılır. 2700, 3000, 4000 ve 6500 K renk sıcaklıklarından biri seçilir; gövde metal sıvama ve toz boyalıdır. |
| MRM 100 | MAGNET Ray spotunuzu; → **Magnet serisi MRM 100 — 24° reflektörlü manyetik ray spot, 12 W** | Asialux Magnet Ray Spot Armatür → MRM 100, 48 V DC manyetik raya takılan ve 957 lümen veren bir spottur; 24° reflektörü ışığı dar bir noktada toplar. Metal gövdesi elektrostatik toz boyalıdır, renk sadakati CRI > 90, koruma sınıfı IP20'dir. |
| MRM 101 | MAGNET Ray spotunuzu; → **MRM 101: 24° optik lensli magnet spot, 10 W** | Asialux Magnet Ray Spot Armatür → Optik lensiyle 24° huzme veren MRM 101, 656 lm ışığı 48 V DC manyetik ray üzerinden alır. Siyah, beyaz ya da RAL renginde metal gövde ve CRI > 90 renk sadakatiyle dekorasyon ve mağaza aydınlatmasında kullanılır. |
| MRM 102-1 | MAGNET Ray spotunuzu; → **Magnet MRM 102-1 — 5 W'lık manyetik ray spot** | Asialux Magnet Ray Spot Armatür → MRM 102-1, magnet ray sisteminde 5 W güçte 162 lümen veren bir vurgu spotudur. 48 V DC ile çalışan metal gövdesi toz boyalıdır; IP20 koruma sınıfı ve CRI > 90 değerine sahiptir. |
| MRM 102-2 | MAGNET Ray spotunuzu; → **MRM 102-2 · Magnet serisi, 8,5 W manyetik ray spot** | Asialux Magnet Ray Spot Armatür → Raya mıknatısla tutunan MRM 102-2, 8,5 W güçte 303 lm ışık verir. Elektrostatik toz boyalı metal gövdesi siyah, beyaz veya RAL renginde, 2700–6500 K renk sıcaklığı seçenekleriyle sunulur. |
| MRM 102-3 | MAGNET Ray spotunuzu; → **Magnet ailesinden MRM 102-3: 13,5 W manyetik spot** | Asialux Magnet Ray Spot Armatür → MRM 102-3, 48 V DC manyetik rayda 475 lümenlik ışık üretir; dekorasyon, mağaza ve konut uygulamalarında esnek yerleşim sağlar. Metal gövde, IP20 koruma ve CRI > 90 renk sadakatiyle gelir. |
| MRM 102-4 | MAGNET Ray spotunuzu; → **MRM 102-4 — 17 W magnet ray spot** | Asialux Magnet Ray Spot Armatür → 17 W güçteki MRM 102-4, 648 lm ışığını manyetik ray üzerinden alır ve ray boyunca istenen noktaya taşınabilir. Elektrostatik toz boyalı metal gövdesi IP20 sınıfındadır. |
| MRM 102-5 | MAGNET Ray spotunuzu; → **Magnet serisi MRM 102-5: 24 W manyetik ray spot** | Asialux Magnet Ray Spot Armatür → MRM 102-5, 954 lümenlik ışığı 48 V DC ile çalışan metal gövdede üretir. Renk sadakati CRI > 90'dır, gövde siyah, beyaz veya RAL renginde seçilir. |
| MRM 103-3 | MAGNET Ray spotunuzu; → **MRM 103-3 · 25 W manyetik ray spot, 2248 lm** | Asialux Magnet Ray Spot Armatür → MRM 103-3, 25 W güçte 2248 lümen verir. Manyetik raya takılan metal gövdesi elektrostatik toz boyalıdır; 2700, 3000, 4000 ve 6500 K seçenekleri vardır. |
| MRM 103-4 | MAGNET Ray spotunuzu; → **Magnet serisi MRM 103-4 — 32 W manyetik ray spot** | Asialux Magnet Ray Spot Armatür → MRM 103-4, 3008 lümenlik ışığıyla manyetik ray sisteminde güçlü bir vurgu sağlar. 48 V DC ile beslenir; IP20 koruma sınıfı ve CRI > 90 renk sadakatine sahiptir. |
| MRM 104 | MAGNET Ray spotunuzu; → **MRM 104 magnet ray spot: 9 W, 282 lm** | Asialux Magnet Ray Spot Armatür → MRM 104, manyetik raya mıknatısla tutunan 9 W'lık bir spottur. Metal gövdesi elektrostatik toz boyalıdır; siyah, beyaz ya da RAL renk seçenekleri sunulur. |
| MRM 105 | MAGNET Ray spotunuzu; → **Magnet MRM 105 — 9 W, 709 lümen manyetik spot** | Asialux Magnet Ray Spot Armatür → MRM 105, 9 W güçte 709 lm verir. 48 V DC manyetik rayda çalışan metal gövdesi IP20 sınıfındadır, renk sadakati CRI > 90'dır. |
| MRM 106 | MAGNET Ray spotunuzu; → **MRM 106: 12 W manyetik ray spot, 1057 lm** | Asialux Magnet Ray Spot Armatür → MRM 106, 12 W güçte 1057 lümen üreterek mağaza ve konut raylarında güçlü bir vurgu sağlar. Toz boyalı metal gövde 2700–6500 K arası dört renk sıcaklığıyla sipariş edilebilir. |
| MRM 107 | MAGNET Ray Sarkıtınızı; → **Magnet serisi MRM 107 — 120° reflektörlü manyetik ray sarkıt, 12 W** | Asialux Magnet Ray Sarkıt Armatür → MRM 107, manyetik raydan sarkıt olarak asılan ve 120° reflektörüyle ışığı geniş bir alana yayan bir armatürdür. 48 V DC ile 1057 lm ışık verir; metal gövdesi elektrostatik toz boyalıdır, CRI > 90'dır. |
| MRM 109 | MAGNET Ray Sarkıtınızı; → **MRM 109 manyetik ray sarkıt: 4,5 W, 15°–60° reflektör seçenekleri** | Asialux Magnet Ray Sarkıt Armatür → MRM 109, manyetik raya sarkıt olarak bağlanan 4,5 W'lık bir armatürdür. 15°, 30°, 45° ve 60° reflektör seçenekleri, metal gövde, IP20 koruma ve CRI > 90 renk sadakatiyle gelir. |
