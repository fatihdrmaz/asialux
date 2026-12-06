# Referans analizi (2026-12-05)

Bu klasör yalnız iç çalışma notudur, sitede yayınlanmaz. Ekran görüntüleri Playwright ile alındı:
- masaüstü (1440) ve mobil (390)
- ilk ekran (`*-fold.webp`) ve tam sayfa (`*-full.webp`)

Hesaplanan stiller `*-styles.json` dosyalarında: zemin rengi, fontlar, başlık boyutu/ağırlığı, video sayısı, kullanılan kütüphaneler.

> Not: Delta Light bot korumasına takıldı ("We couldn't verify the security…"). Yerine Louis Poulsen ve Artemide alındı. Vibia'nın videoları headless tarayıcıda yüklenmedi; yalnız tipografisi not edildi.

## Sahibin referansları

### masialux.com
- **Zemin:** Kırık beyaz `#FAF9F6`. Metin mürekkebi `#14161A`, gövde `#5D6270`. Araya koyu bantlar giriyor (3D tasarım stüdyosu, kalite bölümü).
- **Tipografi:**
  - Başlıklar Plus Jakarta Sans 700, ~51px, harf aralığı -1.8px.
  - Gövde ve menü Inter 16px. Büyük rakamlar Inter 800, 66px.
  - Her başlıkta bir kelime **italik serif** (Cormorant Garamond) ve vurgu rengiyle yazılıyor ("Işığın Kontrolü *Sizin Elinizde.*").
- **Hero:** 4 slaytlık slider. Altında numaralı sekmeler ve ilerleme çubukları var ("01 / 04"). Sağda büyük görsel, üstünde yuvarlak bir kartta ürün kesiti, kodu ve serisi.
- **Hareket:** Slayt geçişi ve ilerleme çubukları. GSAP veya Lenis yok; hareket CSS geçişleriyle yapılmış.
- **Menü:** Logo, açılır menüler, turkuaz "Kendi Tasarımını Yap" hapı, siyah "İletişim" hapı, arama kutusu ve dil seçici.
- **Ürün kartları:** Beyaz kartlarda ürün kesitleri. Kod/seri etiketleri vurgu renginde. Kategori ızgarası küçük ve sık.

### novalux.com.tr
- **Zemin:** Beyaz. Hero ve footer koyu; footer'da kırmızı logo bloğu var.
- **Tipografi:** Montserrat, tek aile.
  - H1 32px/500.
  - Bölüm başlıkları 21px/600, büyük harf.
  - Slider başlıkları 50px/400, büyük harf, beyaz.
- **Hero:** Açılışta YouTube marka filmi modalı. Arkada üretimden koyu, tam ekran görüntü ("3500 m² üretim alanı").
- **Hareket:** Slick carousel. Projeler tam genişlik slider'da; yan slaytlar kenardan görünüyor. Başlıklar büyük harf, konumu da yazılı.
- **Menü:** Hero üstünde şeffaf, büyük harf, iki satır.
- **Ürün kartları:** 3 büyük beyaz kart (İç / Dış / Özel üretim). Ürün kesitleri, hafif gölge.

## Ek premium referanslar

| Site | Zemin | Tipografi | Hero | Not |
|---|---|---|---|---|
| **Flos** | Beyaz | Avenir. Başlık 80px/800, beyaz | Tam ekran fotoğraf, ince çerçeveli düğme | Kategoriler fotoğraflı kartlarda; siyah bantlar; editoryal akış |
| **Occhio** | `#F9F9F9` | Helvetica Now **200**, 74px, açık harf aralığı | Tam ekran koyu **video** (4 video), ortalanmış ince başlık | Seri sekmeleri; büyük proje fotoğrafları; çok sade |
| **Louis Poulsen** | Beyaz | Helvetica Neue + Reckless (58px) | Tam ekran **video**, büyük harf başlık | Yeni ürünler carousel'i |
| **Artemide** | Beyaz | Replica Pro, ürün adları **100 ağırlık, 130px** | Renkli set üzerinde ürün; slider (11 video) | Açık gri zeminde ürün kesitleri; koyu footer |
| **Vibia** | Beyaz | Gordita 300, 55px | Video (yüklenmedi) | Swiper ile koleksiyon şeritleri |

## Ortak noktalar: sahibin "modern ve güzel" dediği şey

1. **Grotesk/geometrik sans tek ses.** Montserrat, Plus Jakarta, Inter, Helvetica Now, Avenir, Replica.
   - Büyük boyutta ya çok kalın (700–800) ya çok ince (100–300) kullanılıyor; orta ağırlıklar az.
   - Serif yalnızca bir vurgu kelimesinde var (Masialux). PR #2'deki "krem + ince serif" bunun tam tersiydi.
2. **Beyaz/kırık beyaz gövde, koyuluk yalnız medyada.** Koyu renk tam ekran video veya foto hero'da ya da tek bir bantta görülüyor; sayfanın geneli açık.
3. **Hareket = medya.** Video hero, slider, proje carousel'leri. Süs efekti yok; ilk ekran hareket ediyor.
4. **Ürün kesitleri açık zeminde.** Katalog netliği veriyor; ürün kodu ve seri bilgisi görünür (Masialux, Novalux, Artemide).
5. **Büyük proje fotoğrafları.** Kenardan kenara ya da büyük yuvarlak kartlarda.
6. **Basit, güçlü eylemler.** Siyah hap düğme ya da ince çerçeveli düğme.
7. **Hero üstünde şeffaf header** (Novalux, Flos, Occhio, Louis Poulsen), ya da beyaz, minimal, hap biçimli menü (Masialux).
