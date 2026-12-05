# Önizleme v3: A "Stüdyo" ve ışık (A1 / A2)

Sahip **Yön A**'yı seçti ve C'deki ışık efektinin A'nın hero'sunda nasıl duracağını sordu. `/preview/a` aynen kaldı; iki varyant eklendi:

| Rota | Fikir |
|---|---|
| `/tr/preview/a1` → `/preview/a1` | Ray spot **video çerçevesinin üst kenarındaki rayda**. Huzme sola, çerçeveye ve başlığa düşüyor. Işık kapalıyken video loş, açılınca aydınlanıyor. Anahtar, birincil düğmenin yanında. |
| `/tr/preview/a2` → `/preview/a2` | Ray spot **başlığın üstündeki rayda**. Huzme başlık kelimelerinin üstünden geçiyor. Işık kapalıyken başlık gri, açılınca netleşiyor. Video çerçevesi A'daki gibi. |

İki varyantta da ışık, sayfa açıldıktan 0.9 sn sonra kendiliğinden yanıyor. `role="switch"` anahtarla kapatılıp açılabiliyor. Kaydırınca huzme uzuyor. `prefers-reduced-motion` açıksa ışık baştan açık.

## Uygulanan ince dokunuşlar (A1 + A2)

1. **Başlık girişi:** React Bits **BlurText**, kelime kelime bulanıktan nete ve aşağıdan. Satırlar sabit (CLS yok); ekran okuyucu için `sr-only` tam metin.
2. **Işık açılışı:** Spot, huzme ve mercek parlaması. A1'de video parlaklığı da değişiyor, A2'de başlık rengi. Işığın düştüğü yerde sıcak bir havuz oluşuyor.
3. **Manyetik hap düğmeler:** React Bits **Magnet**. Uygulandığı yerler: header'daki "Teklif alın", hero'daki "Ürünleri keşfedin", "Tüm ürünler", proje okları ve teklif bandındaki WhatsApp. Ok noktası hover'da -8° dönüyor.
4. **Ürün kartında spotlight ve eğim:** React Bits **SpotlightCard** (açık tema, sıcak #FFB85C spot, kenar ışıltısı) ve **Magnet** (eğim 5°).
5. **Sayan rakamlar:** React Bits **CountUp**. Hero'da 603 / 12 / 50+, istatistik bandında 50+ / 1000+ / 20+ / 500+ (sahibin rakamları aynen). Yükseklik sabit (CLS yok).
6. **Rafine ışık yanması (karolar):** İki aşamalı. Önce çekirdek parlama (0.5 sn, ölçek 0.75 → 1), sonra ortam ışığı (1.3 sn, 100 ms gecikmeli). Görsel 1.045 ölçekleniyor, sağ altta beyaz ok halkası beliriyor.
7. **Yumuşak bölüm girişleri:** `data-reveal="soft"` (bulanıklık 8 px + 24 px yükselme). İçerik varsayılan olarak görünür.
8. **Proje şeridinde atalet:** Embla `dragFree` + `duration: 30` + `trimSnaps`. `cursor-grab` / `grabbing`. Başlık hover'da yükseliyor.
9. **Referans şeridi:** React Bits **LogoLoop**. Hover'da duruyor, kenarlar soluyor, logolar gri tondan renge geçiyor.
10. **Menü kapsülü:** Hover'da beyaz hap ve ince gölge.

**Uygulanmayan:** İmleç çevresinde sayfa genelinde ışık. Detector `radial-spotlight-glow` olarak işaretliyor ve "dekoratif hale yok" kuralıyla çelişiyor. Bunun yerine imleç ışığı yalnız ürün kartında (SpotlightCard) var.

## React Bits

- **Kaynak:** https://github.com/DavidHDev/react-bits (`src/ts-tailwind/*`). Kopya: `components/ui/reactbits/`.
- **Kullanılanlar:** **BlurText**, **CountUp**, **Magnet**, **SpotlightCard**, **LogoLoop**.
- **Uyarlama:**
  - `motion/react` importları `framer-motion` (projede zaten 11.x) ile değiştirildi.
  - BlurText'in `<p>` kökü `<span>` yapıldı (`<h1>` içinde geçerli HTML).
  - LogoLoop'a vendor eslint notu eklendi.
- **Değerlendirilip alınmayanlar:**
  - **SplitText**, **FadeContent**, **AnimatedContent**: GSAP gerektiriyor; ağır bağımlılık eklenmedi.
  - **TiltedCard**: sürüklenebilir şeritle dokunma çakışması riski; eğim için Magnet'in `tilt`'i yeterli.
  - **ClickSpark** ve benzerleri: abartılı.
- **LightRays / Prism:** geri getirilmedi.
- **Lisans:** MIT + Commons Clause (`components/ui/reactbits/LICENSE.md`). Bir web sitesinin parçası olarak, ticari dahil, kullanım serbest. Bileşenlerin kendisini ayrıca satmak veya yeniden dağıtmak yasak; telif notu korunmalı.
- **Yeni npm paketi eklenmedi.**

## Impeccable geçişleri ve skorlar

| Komut | A1 | A2 | Ana düzeltmeler |
|---|---|---|---|
| **critique** (Nielsen, /32) | 25 → **26** | 25 → **27** | CLS'e yol açan anahtar etiketi; doğrulanmamış iddia; spot halesi; A2'de mobil taşma, kapalı başlık kontrastı ve huzme hedefi. Ayrıntı: `critique-a1.md`, `critique-a2.md`. |
| **audit** (/20) | 13 → **16** | 13 → **16** | `audit-a1-a2.md` |
| **animate** | — | — | Işık zaman çizelgesi (0.9 sn bekleme, 1.2 sn yanma, kaydırmayla huzme 1 → 1.25). Video ve başlık geçişi 1.2–1.4 sn. Easing out-expo'da birleştirildi. Reduce dalları kontrol edildi. |
| **delight** | — | — | SpotlightCard + Magnet ürün kartı, dönen ok noktası, karoda beliren ok halkası, menü kapsülü hover'ı, anahtarın camgöbeği halesi. |
| **polish** | — | — | Çift boşluk, mobil header düğmesi, spot halesi, başlık-spot çakışması (A2), global reduce-motion kuralı (yalnız animasyonları kapatacak şekilde daraltıldı). |
| **detect** | 0 | 0 | 1280 ve 390 genişlik; DESIGN.md'li ve DESIGN.md'siz. |

## Performans (production build, kısıtlı ağ, CPU 4×, 5 ölçümün medyanı)

| Sayfa | LCP 1440 | LCP 390 | CLS |
|---|---|---|---|
| A (referans) | 784 ms | 788 ms | 0 |
| A1 | 744 ms | 644 ms | 0 |
| A2 | 772 ms | 636 ms | 0 |

## Dosyalar

- **Ekran görüntüleri:** `a{1,2}-{desktop,mobile}-{fold,full}.webp` ve ışık kapalı hâlleri `a{1,2}-{desktop,mobile}-light-off.webp`.
- **Hareket (8 sn):** `a{1,2}-motion.mp4` ve `.gif`. İçerik: başlığın girişi, ışığın yanması, anahtarla kapatıp açma, kaydırma, karoda ışık yanması, sayan rakamlar.
- **Kod:**
  - `components/preview/DirectionAPlus.tsx`
  - `components/preview/LightRig.tsx`
  - `components/ui/reactbits/*`
  - `app/[locale]/preview/a1|a2/page.tsx`
