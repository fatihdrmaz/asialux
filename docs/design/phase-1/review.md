# 1. aşama — tüm sayfalar gözden geçirme

**Nasıl test edilir:** Aşağıdaki her satırda önizleme bağlantısı ve iki ekran görüntüsü var (1440 masaüstü, 390 mobil). Görsel galeri: [review.html](review.html) (dosyayı tarayıcıda açın).

**Önizleme:** https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app (Vercel girişi ister; giriş istemeyen paylaşılabilir bağlantı PR açıklamasında).

**Otomatik kontroller (Playwright, production build):** HTTP durumu, konsol hatası, kırık görsel ve başarısız görsel isteği, yatay taşma; her sayfa sonuna kadar kaydırıldı. Vercel Analytics'in yerelde 404 dönen betikleri sayılmadı.

## Özet

| | Sayfa (rota) | Dil × rota |
|---|---|---|
| Yeni tasarım | 1 | 3 |
| Kısmi (Header/Footer + renk/font) | 23 | 69 |
| Eski | 0 | 0 |

- **Otomatik bulgu:** 0
- **Gözle bulunan sorun:** 8 (rota başına, dilden bağımsız)

**Durum etiketleri:**
- **Yeni tasarım:** A2 ile baştan tasarlandı.
- **Kısmi:** Yeni Header/Footer, A2 renkleri ve Onest var; sayfa düzeni eski (2. ve 3. aşamada yenilenecek).
- **Eski:** Yeni tokenlar uygulanmamış.

## Sayfalar

### Ana sayfa — Yeni tasarım

- Aynı sayfada "603 armatür" (veri) ve "500+ ürün çeşidi" (sahibin rakamı) var; hangisi kalacak, sahip karar verecek.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/) | [görüntü](pages/home-tr-desktop.webp) | [görüntü](pages/home-tr-mobile.webp) | — |
| en | [/en](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en) | [görüntü](pages/home-en-desktop.webp) | [görüntü](pages/home-en-mobile.webp) | — |
| ar | [/ar](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar) | [görüntü](pages/home-ar-desktop.webp) | [görüntü](pages/home-ar-mobile.webp) | — |

### Ürünler — Kısmi (Header/Footer + renk/font)

- Kategori kartları eski PNG kesitleri kullanıyor: altta gri degrade var, Dış Mekan kartı hâlâ fotoğraf. Ana sayfadaki temiz kesitlere geçilmeli (2. aşama).
- Alt başlıkta "mekan" yazılmış; ana sayfada "mekân".

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products) | [görüntü](pages/products-tr-desktop.webp) | [görüntü](pages/products-tr-mobile.webp) | — |
| en | [/en/products](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products) | [görüntü](pages/products-en-desktop.webp) | [görüntü](pages/products-en-mobile.webp) | — |
| ar | [/ar/products](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products) | [görüntü](pages/products-ar-desktop.webp) | [görüntü](pages/products-ar-mobile.webp) | — |

### Kategori: Ray Spot — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/ray-spot](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/ray-spot) | [görüntü](pages/cat-ray-spot-tr-desktop.webp) | [görüntü](pages/cat-ray-spot-tr-mobile.webp) | — |
| en | [/en/products/ray-spot](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/ray-spot) | [görüntü](pages/cat-ray-spot-en-desktop.webp) | [görüntü](pages/cat-ray-spot-en-mobile.webp) | — |
| ar | [/ar/products/ray-spot](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/ray-spot) | [görüntü](pages/cat-ray-spot-ar-desktop.webp) | [görüntü](pages/cat-ray-spot-ar-mobile.webp) | — |

### Kategori: Sıva Üstü — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/surface-mounted](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/surface-mounted) | [görüntü](pages/cat-surface-mounted-tr-desktop.webp) | [görüntü](pages/cat-surface-mounted-tr-mobile.webp) | — |
| en | [/en/products/surface-mounted](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/surface-mounted) | [görüntü](pages/cat-surface-mounted-en-desktop.webp) | [görüntü](pages/cat-surface-mounted-en-mobile.webp) | — |
| ar | [/ar/products/surface-mounted](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/surface-mounted) | [görüntü](pages/cat-surface-mounted-ar-desktop.webp) | [görüntü](pages/cat-surface-mounted-ar-mobile.webp) | — |

### Kategori: Sıva Altı — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/recessed](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/recessed) | [görüntü](pages/cat-recessed-tr-desktop.webp) | [görüntü](pages/cat-recessed-tr-mobile.webp) | — |
| en | [/en/products/recessed](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/recessed) | [görüntü](pages/cat-recessed-en-desktop.webp) | [görüntü](pages/cat-recessed-en-mobile.webp) | — |
| ar | [/ar/products/recessed](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/recessed) | [görüntü](pages/cat-recessed-ar-desktop.webp) | [görüntü](pages/cat-recessed-ar-mobile.webp) | — |

### Kategori: Aplik — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/wall-light](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/wall-light) | [görüntü](pages/cat-wall-light-tr-desktop.webp) | [görüntü](pages/cat-wall-light-tr-mobile.webp) | — |
| en | [/en/products/wall-light](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/wall-light) | [görüntü](pages/cat-wall-light-en-desktop.webp) | [görüntü](pages/cat-wall-light-en-mobile.webp) | — |
| ar | [/ar/products/wall-light](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/wall-light) | [görüntü](pages/cat-wall-light-ar-desktop.webp) | [görüntü](pages/cat-wall-light-ar-mobile.webp) | — |

### Kategori: Sarkıt — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/pendant](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/pendant) | [görüntü](pages/cat-pendant-tr-desktop.webp) | [görüntü](pages/cat-pendant-tr-mobile.webp) | — |
| en | [/en/products/pendant](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/pendant) | [görüntü](pages/cat-pendant-en-desktop.webp) | [görüntü](pages/cat-pendant-en-mobile.webp) | — |
| ar | [/ar/products/pendant](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/pendant) | [görüntü](pages/cat-pendant-ar-desktop.webp) | [görüntü](pages/cat-pendant-ar-mobile.webp) | — |

### Kategori: Dış Mekan — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/outdoor](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/outdoor) | [görüntü](pages/cat-outdoor-tr-desktop.webp) | [görüntü](pages/cat-outdoor-tr-mobile.webp) | — |
| en | [/en/products/outdoor](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/outdoor) | [görüntü](pages/cat-outdoor-en-desktop.webp) | [görüntü](pages/cat-outdoor-en-mobile.webp) | — |
| ar | [/ar/products/outdoor](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/outdoor) | [görüntü](pages/cat-outdoor-ar-desktop.webp) | [görüntü](pages/cat-outdoor-ar-mobile.webp) | — |

### Kategori: Lineer — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/linear](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/linear) | [görüntü](pages/cat-linear-tr-desktop.webp) | [görüntü](pages/cat-linear-tr-mobile.webp) | — |
| en | [/en/products/linear](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/linear) | [görüntü](pages/cat-linear-en-desktop.webp) | [görüntü](pages/cat-linear-en-mobile.webp) | — |
| ar | [/ar/products/linear](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/linear) | [görüntü](pages/cat-linear-ar-desktop.webp) | [görüntü](pages/cat-linear-ar-mobile.webp) | — |

### Kategori: Magnet — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/magnet](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/magnet) | [görüntü](pages/cat-magnet-tr-desktop.webp) | [görüntü](pages/cat-magnet-tr-mobile.webp) | — |
| en | [/en/products/magnet](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/magnet) | [görüntü](pages/cat-magnet-en-desktop.webp) | [görüntü](pages/cat-magnet-en-mobile.webp) | — |
| ar | [/ar/products/magnet](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/magnet) | [görüntü](pages/cat-magnet-ar-desktop.webp) | [görüntü](pages/cat-magnet-ar-mobile.webp) | — |

### Kategori: Abajur ve Lambader — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/lamp-shade](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/lamp-shade) | [görüntü](pages/cat-lamp-shade-tr-desktop.webp) | [görüntü](pages/cat-lamp-shade-tr-mobile.webp) | — |
| en | [/en/products/lamp-shade](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/lamp-shade) | [görüntü](pages/cat-lamp-shade-en-desktop.webp) | [görüntü](pages/cat-lamp-shade-en-mobile.webp) | — |
| ar | [/ar/products/lamp-shade](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/lamp-shade) | [görüntü](pages/cat-lamp-shade-ar-desktop.webp) | [görüntü](pages/cat-lamp-shade-ar-mobile.webp) | — |

### Kategori: Bronz Koleksiyon — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/bronze-collection](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/bronze-collection) | [görüntü](pages/cat-bronze-collection-tr-desktop.webp) | [görüntü](pages/cat-bronze-collection-tr-mobile.webp) | — |
| en | [/en/products/bronze-collection](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/bronze-collection) | [görüntü](pages/cat-bronze-collection-en-desktop.webp) | [görüntü](pages/cat-bronze-collection-en-mobile.webp) | — |
| ar | [/ar/products/bronze-collection](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/bronze-collection) | [görüntü](pages/cat-bronze-collection-ar-desktop.webp) | [görüntü](pages/cat-bronze-collection-ar-mobile.webp) | — |

### Kategori: Endüstriyel Aydınlatma — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/industrial-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/industrial-lighting) | [görüntü](pages/cat-industrial-lighting-tr-desktop.webp) | [görüntü](pages/cat-industrial-lighting-tr-mobile.webp) | — |
| en | [/en/products/industrial-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/industrial-lighting) | [görüntü](pages/cat-industrial-lighting-en-desktop.webp) | [görüntü](pages/cat-industrial-lighting-en-mobile.webp) | — |
| ar | [/ar/products/industrial-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/industrial-lighting) | [görüntü](pages/cat-industrial-lighting-ar-desktop.webp) | [görüntü](pages/cat-industrial-lighting-ar-mobile.webp) | — |

### Kategori: Acil Aydınlatma — Kısmi (Header/Footer + renk/font)

- Kart alt metni her üründe aynı ("Premium LED aydınlatma çözümü"); bilgi taşımıyor. Kart düzeni 2. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/emergency-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/emergency-lighting) | [görüntü](pages/cat-emergency-lighting-tr-desktop.webp) | [görüntü](pages/cat-emergency-lighting-tr-mobile.webp) | — |
| en | [/en/products/emergency-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/emergency-lighting) | [görüntü](pages/cat-emergency-lighting-en-desktop.webp) | [görüntü](pages/cat-emergency-lighting-en-mobile.webp) | — |
| ar | [/ar/products/emergency-lighting](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/emergency-lighting) | [görüntü](pages/cat-emergency-lighting-ar-desktop.webp) | [görüntü](pages/cat-emergency-lighting-ar-mobile.webp) | — |

### Ürün: LUCA MR 1001 — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/ray-spot/mr-1001](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/ray-spot/mr-1001) | [görüntü](pages/product-mr-1001-tr-desktop.webp) | [görüntü](pages/product-mr-1001-tr-mobile.webp) | — |
| en | [/en/products/ray-spot/mr-1001](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/ray-spot/mr-1001) | [görüntü](pages/product-mr-1001-en-desktop.webp) | [görüntü](pages/product-mr-1001-en-mobile.webp) | — |
| ar | [/ar/products/ray-spot/mr-1001](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/ray-spot/mr-1001) | [görüntü](pages/product-mr-1001-ar-desktop.webp) | [görüntü](pages/product-mr-1001-ar-mobile.webp) | — |

### Ürün: MS 181 — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/pendant/ms-181](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/pendant/ms-181) | [görüntü](pages/product-ms-181-tr-desktop.webp) | [görüntü](pages/product-ms-181-tr-mobile.webp) | — |
| en | [/en/products/pendant/ms-181](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/pendant/ms-181) | [görüntü](pages/product-ms-181-en-desktop.webp) | [görüntü](pages/product-ms-181-en-mobile.webp) | — |
| ar | [/ar/products/pendant/ms-181](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/pendant/ms-181) | [görüntü](pages/product-ms-181-ar-desktop.webp) | [görüntü](pages/product-ms-181-ar-mobile.webp) | — |

### Ürün: JIWA MO 132 — Kısmi (Header/Footer + renk/font)

- AR'de ürün açıklaması Türkçe ve Arapça karışık, ayrıca "MO 110" geçiyor (ürün verisi hatası, tasarımdan bağımsız).

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/outdoor/mo-132](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/outdoor/mo-132) | [görüntü](pages/product-mo-132-tr-desktop.webp) | [görüntü](pages/product-mo-132-tr-mobile.webp) | — |
| en | [/en/products/outdoor/mo-132](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/outdoor/mo-132) | [görüntü](pages/product-mo-132-en-desktop.webp) | [görüntü](pages/product-mo-132-en-mobile.webp) | — |
| ar | [/ar/products/outdoor/mo-132](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/outdoor/mo-132) | [görüntü](pages/product-mo-132-ar-desktop.webp) | [görüntü](pages/product-mo-132-ar-mobile.webp) | — |

### Ürün arama — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/products/search?q=MR%2010](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/products/search?q=MR%2010) | [görüntü](pages/search-tr-desktop.webp) | [görüntü](pages/search-tr-mobile.webp) | — |
| en | [/en/products/search?q=MR%2010](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/products/search?q=MR%2010) | [görüntü](pages/search-en-desktop.webp) | [görüntü](pages/search-en-mobile.webp) | — |
| ar | [/ar/products/search?q=MR%2010](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/products/search?q=MR%2010) | [görüntü](pages/search-ar-desktop.webp) | [görüntü](pages/search-ar-mobile.webp) | — |

### Uygulamalarımız — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/applications](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/applications) | [görüntü](pages/applications-tr-desktop.webp) | [görüntü](pages/applications-tr-mobile.webp) | — |
| en | [/en/applications](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/applications) | [görüntü](pages/applications-en-desktop.webp) | [görüntü](pages/applications-en-mobile.webp) | — |
| ar | [/ar/applications](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/applications) | [görüntü](pages/applications-ar-desktop.webp) | [görüntü](pages/applications-ar-mobile.webp) | — |

### Hakkımızda — Kısmi (Header/Footer + renk/font)

- Sertifikalar bölümü yeniden açık; görünümü 3. aşamada A2'ye taşınacak.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/about](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/about) | [görüntü](pages/about-tr-desktop.webp) | [görüntü](pages/about-tr-mobile.webp) | — |
| en | [/en/about](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/about) | [görüntü](pages/about-en-desktop.webp) | [görüntü](pages/about-en-mobile.webp) | — |
| ar | [/ar/about](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/about) | [görüntü](pages/about-ar-desktop.webp) | [görüntü](pages/about-ar-mobile.webp) | — |

### Blog — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/blog](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/blog) | [görüntü](pages/blog-tr-desktop.webp) | [görüntü](pages/blog-tr-mobile.webp) | — |
| en | [/en/blog](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/blog) | [görüntü](pages/blog-en-desktop.webp) | [görüntü](pages/blog-en-mobile.webp) | — |
| ar | [/ar/blog](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/blog) | [görüntü](pages/blog-ar-desktop.webp) | [görüntü](pages/blog-ar-mobile.webp) | — |

### Blog yazısı — Kısmi (Header/Footer + renk/font)

- Tarih biçimi (01.02.2025) ana sayfadaki yazı kartlarından (1 Şubat 2025) farklı.

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/blog/led-aydinlatma-trendleri-2025](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/blog/led-aydinlatma-trendleri-2025) | [görüntü](pages/blog-post-tr-desktop.webp) | [görüntü](pages/blog-post-tr-mobile.webp) | — |
| en | [/en/blog/led-aydinlatma-trendleri-2025](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/blog/led-aydinlatma-trendleri-2025) | [görüntü](pages/blog-post-en-desktop.webp) | [görüntü](pages/blog-post-en-mobile.webp) | — |
| ar | [/ar/blog/led-aydinlatma-trendleri-2025](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/blog/led-aydinlatma-trendleri-2025) | [görüntü](pages/blog-post-ar-desktop.webp) | [görüntü](pages/blog-post-ar-mobile.webp) | — |

### İletişim — Kısmi (Header/Footer + renk/font)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/contact](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/contact) | [görüntü](pages/contact-tr-desktop.webp) | [görüntü](pages/contact-tr-mobile.webp) | — |
| en | [/en/contact](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/contact) | [görüntü](pages/contact-en-desktop.webp) | [görüntü](pages/contact-en-mobile.webp) | — |
| ar | [/ar/contact](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/contact) | [görüntü](pages/contact-ar-desktop.webp) | [görüntü](pages/contact-ar-mobile.webp) | — |

### 404 — Kısmi (Header/Footer + renk/font)

- EN ve AR adreslerde de Türkçe metin: kök 404 dil bilgisini almıyor. (Yazı tipi, logo ve düğmeler bu turda düzeltildi; önce tarayıcının varsayılan serif yazısıyla çıkıyordu.)

| Dil | Önizleme | Masaüstü | Mobil | Otomatik bulgular |
|---|---|---|---|---|
| tr | [/bu-sayfa-yok](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/bu-sayfa-yok) | [görüntü](pages/404-tr-desktop.webp) | [görüntü](pages/404-tr-mobile.webp) | — |
| en | [/en/bu-sayfa-yok](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/en/bu-sayfa-yok) | [görüntü](pages/404-en-desktop.webp) | [görüntü](pages/404-en-mobile.webp) | — |
| ar | [/ar/bu-sayfa-yok](https://asialux-git-feat-redesign-foundation-fatih-durmazs-projects.vercel.app/ar/bu-sayfa-yok) | [görüntü](pages/404-ar-desktop.webp) | [görüntü](pages/404-ar-mobile.webp) | — |

