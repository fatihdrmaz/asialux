# Ana sayfa için 3 yön (önizleme v2)

PR #2'deki "Mekân hikâyesi" yönü sahip tarafından reddedildi: krem zemin ve Cormorant Garamond ince serif "klasik/dergi gibi" bulundu. Bu turdaki üç yön, `docs/design/references/README.md` analizine dayanıyor. Üçünde ortak olanlar:
- grotesk/sans yazı
- beyaz gövde
- medya ile gelen hareket
- açık zeminde ürün kesitleri

**Rotalar** (mevcut ana sayfa değişmedi; `noindex`):

| Yön | Rota | Yazı tipi |
|---|---|---|
| A: Stüdyo | `/preview/a` (`/tr/preview/a` buraya yönlenir) | Onest |
| B: Sinema | `/preview/b` | Geologica |
| C: Işığı aç | `/preview/c` | Inter Tight |

**Ortak kurallar:**
- Genel zemin açık. Koyu renk yalnız B'nin hero'sunda ve A'nın teklif bandında.
- Tek vurgu rengi logodaki #019EE2; düğme ikonunda, aktif noktada, alt çizgide ve anahtarda az kullanılıyor.
- Yalnız Asialux görselleri kullanıldı. Hero videoları da Asialux'un kendi proje fotoğraflarından ffmpeg ile üretildi (`public/media/`).
- Masialux adı veya varlığı yok.
- `prefers-reduced-motion` açıkken video oynamıyor (poster gösteriliyor). Parallax, pinleme ve yükselme animasyonları kapalı, içerik tam görünüyor.

## A — Stüdyo
**Bir cümle:** Beyaz, net, ürün kataloğu gibi. Kalın sıkı grotesk başlık, yuvarlak çerçevede akan proje videosu ve üstünde süzülen ürün kartı.

- **Header:** Beyaz. Ortada gri kapsül menü. Sağda "Ürün kodu ara" hapı ve siyah "Teklif alın" düğmesi.
- **Hero:**
  - Solda "Işığı mimariyle birlikte tasarlayın." (Onest 700, -0.035em), satır satır maskeli yükseliyor.
  - Altında eylemler ve 603 / 12 / 50+ rakamları.
  - Sağda 32px köşeli video çerçevesi. Kaydırınca hafif büyüyor.
  - Videonun önünde LUCA MR 1001 kartı; kaydırmayla yükseliyor.
- **Ürün grupları:** 12 kesit karosu. Hover'da ürünün arkasında **sıcak ışık yanıyor**.
- **Uygulamalar:** Sürüklenebilir Embla şeridi ve ilerleme çizgisi.
- **Diğer:** Büyük rakamlar, koyu teklif kartı, açık gri footer.

## B — Sinema
**Bir cümle:** Tam ekran koyu video ile açılan, çok ince ve dev bir grotesk ile konuşan, ardından beyaz ve sakin bir galeri sayfası.

- **Header:** Hero üstünde şeffaf ve negatif logolu. Hero geçilince beyaza dönüyor.
- **Hero:**
  - Asialux projelerinden oluşan döngü video.
  - "Işığın mimarisi." (Geologica 200, ~8.5rem).
  - Fareyi izleyen sıcak **ışık lekesi**.
  - Kaydırınca başlık aşağı kayıp kayboluyor.
- **Cümle bölümü:** Kaydırdıkça kelime kelime aydınlanıyor.
- **Ürün grupları:** Dikey kaydırmayla **yatay ilerleyen kesit şeridi** (masaüstünde pinlenmiş; mobilde yerel yatay kaydırma). Hover'da ışık yanıyor.
- **Projeler:** Kenarları görünen tam genişlik slider; aktif olmayan slaytlar karartılmış.
- **Diğer:** İnce rakam şeridi; footer'da "Bir sonraki projenizi konuşalım."

## C — Işığı aç
**Bir cümle:** Ürünün kendisini sahneye koyan etkileşimli bir açılış. Ziyaretçi anahtarla ışığı yakıyor, mekân ısınıyor.

- **Header:** Hero ile aynı zeminde. Hover'da camgöbeği alt çizgi.
- **Hero:**
  - Açık gri sahnede büyük LUCA ray spot kesiti.
  - Sayfa açılınca **ışık yanıyor**: mercekten çıkan sıcak koni, zemine düşen ışık havuzu, zeminin soğuktan sıcağa dönmesi.
  - "Işık açık/kapalı" anahtarıyla ziyaretçi kendisi açıp kapatıyor.
  - Kaydırınca ürün yükselip küçülüyor, koni uzuyor.
  - Başlık: "Işığı aç. Mekân değişsin." (Inter Tight 600, -0.05em).
- **Ürün grupları:** Solda yapışkan liste; aktif grup camgöbeği noktayla işaretleniyor. Sağda büyük kesit karoları; hover'da ışık yanıyor.
- **Projeler:** Bento ızgara; her karede iç parallax.
- **Footer:** Rakamlar ve iletişim.

## Dosyalar

- **Kod:** `components/preview/Direction{A,B,C}.tsx`, `components/preview/shared.tsx`, `components/preview/data.ts`, `app/[locale]/preview/{a,b,c}/page.tsx`.
- **Ekran görüntüleri:** `direction-{a,b,c}-{desktop,mobile}-{fold,full}.webp`. B'nin tam sayfa görüntüleri reduce-motion modunda alındı, çünkü pinlenmiş şerit statik görüntüde boş alan olarak görünüyor.
- **Hareket videoları (≈8 sn):** `direction-{a,b,c}-motion.mp4`, ayrıca `.gif` (640px). İçerik: ilk ekran, imleç/anahtar etkileşimi, kaydırma ve bir karonun üstüne gelince ışığın yanması.
- **`impeccable detect`:**
  - A: 0 bulgu. C: 0 bulgu.
  - B: 2 bulgu, ikisi de bilinçli:
    - `radial-spotlight-glow`: imleci izleyen ışık.
    - `low-contrast`: kaydırma ile aydınlanan cümlenin henüz aydınlanmamış kelimeleri.

## Kullanılan yazı tipleri ve paketler
- **Fontlar** (yalnız ilgili önizleme sayfasında yüklenir; next/font; hepsi Kiril destekli):
  - A: **Onest**
  - B: **Geologica**
  - C: **Inter Tight**
- **Paketler:** framer-motion, lenis (genel yumuşak kaydırma) ve embla-carousel-react. Hepsi zaten projede; yeni paket eklenmedi.
- **GSAP gerekmedi.** Scroll'a bağlı hareketlerin hepsi framer-motion `useScroll`/`useTransform` ile yapıldı.
- **Medya:** `public/media/hero-dark.mp4` ve `hero-light.mp4`. Her biri 10 sn, 1280×720, ~1.6 MB, posterli.
