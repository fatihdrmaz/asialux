# Google Search Console — sahibin adımları

Bizde Search Console erişimi yok; aşağıdaki adımları hesap sahibi yapar. Süre: ilk kurulum ~30 dk, sonra haftada 15 dk.
Adres: <https://search.google.com/search-console>

## 1. Mülk var mı, hangi türde? (ilk gün)

1. Search Console'a şirket Google hesabıyla girin; sol üstteki mülk seçicide şunlardan hangisi var bakın:
   - **Alan adı mülkü** `asialux.com.tr` (önerilen: www / www'suz, http / https, tüm alt alan adları tek mülkte), ya da
   - **URL öneki mülkü** `https://asialux.com.tr/` (eski WordPress sitesi www'suz çalışıyordu; eski mülk büyük olasılıkla bu) ve / veya `https://www.asialux.com.tr/`.
2. **Alan adı mülkü yoksa ekleyin:** Mülk ekle › Alan adı › `asialux.com.tr` › gösterilen `google-site-verification=…`
   TXT kaydını alan adının DNS yönetimine (Vercel Domains ya da alan adının kayıtlı olduğu firma) ekleyin › Doğrula.
   DNS yayılması birkaç dakika–birkaç saat sürebilir.
3. Eski `https://asialux.com.tr/` URL öneki mülkü varsa **silmeyin**: eski WordPress dönemi verisi (hangi sorgular,
   hangi sayfalar) orada; karşılaştırma için gerekli.
4. Ayarlar › Kullanıcılar ve izinler: geliştiriciye / ajansa **Tam** değil **Kısıtlı** izin yeterli.

## 2. Sitemap gönderin (ilk gün)

1. Alan adı mülkünde: Dizin oluşturma › Site haritaları › `https://www.asialux.com.tr/sitemap.xml` › Gönder.
2. Eski WordPress sitemap'i (`sitemap_index.xml`, Yoast) listede görünüyorsa **kaldırın** — artık 404 veriyor.
3. Birkaç saat–birkaç gün içinde durum "Başarılı", keşfedilen URL ≈ **1.881** olmalı.

## 3. Adres değişikliği gerekiyor mu?

**Hayır.** Alan adı aynı (`asialux.com.tr`); "Adres değişikliği" aracı yalnız başka bir alan adına taşınırken kullanılır.
Bu yayında adres yapısı da değişmedi (1.881 adresin tamamı aynı, docs/launch/url-map.md). Yine de izlenecekler:

| Konu | Neden | Nerede bakılır |
| --- | --- | --- |
| www'suz → www | Eski site `asialux.com.tr` (www'suz) idi; şimdi her şey `www`'ye **308** ile gidiyor | URL denetimi: `https://asialux.com.tr/` → "Sayfa yönlendirmeli", standart: `https://www.asialux.com.tr/` |
| Eski WordPress adresleri | `/urun/…`, `/urun-kategori/…`, `/hakkimizda`, `/iletisim` 301 ile yeni adrese gidiyor | Sayfa dizine ekleme › "Yönlendirmeli sayfa" (normal) ve "Bulunamadı (404)" satırı: 404 listesinde eski adres çoksa geliştiriciye iletin |
| `/downloads/*` PDF'leri | PR #5 ile `noindex` | "Hariç tutuldu: 'noindex' etiketi" satırında görünmeleri normal |

## 4. Yayın sonrası ilk kontroller (PR #5 canlıya alındıktan sonra, aynı gün)

1. **URL denetimi** (üstteki arama çubuğu) şu adreslerle, her birinde "Canlı URL'yi test et":
   - `https://www.asialux.com.tr/` · `https://www.asialux.com.tr/products/recessed` ·
     `https://www.asialux.com.tr/products/ray-spot/mr-1001` · `https://www.asialux.com.tr/en/products/magnet` ·
     `https://www.asialux.com.tr/ar`
   - Beklenen: "URL Google'da kullanılabilir"; Geliştirilmiş öğeler: **Ekmek kırıntıları** geçerli; ana sayfada
     **Logolar** (Organization) geçerli.
   - Test sonrası "Dizine eklenmesini iste" (yalnız bu birkaç önemli sayfa için; günlük kota sınırlı).
2. **Zengin sonuç testi**: <https://search.google.com/test/rich-results> — ana sayfa, bir grup, bir ürün, bir blog
   yazısı. Beklenen: Organization, BreadcrumbList, Article geçerli; **Product için "offers, review veya aggregateRating
   belirtilmeli" uyarısı normal** (sitede fiyat yok; ürün zengin sonucu çıkmaz, bu bilinçli).
3. Terminalden ya da tarayıcı ağ sekmesinden PDF başlığı:
   `curl -sI https://www.asialux.com.tr/downloads/MD101260/Montajklavuz-MD101260.pdf | grep -i x-robots`
   → `x-robots-tag: noindex, nofollow` görünmeli. Görünmüyorsa geliştiriciye iletin (Vercel'in dış rewrite yanıtına
   başlık eklemediği anlamına gelir; middleware ile çözülür).

## 5. İlk 4 hafta: neye bakılmalı

### 1. hafta

- **Site haritaları**: durum "Başarılı", keşfedilen ≈ 1.881.
- **Sayfa dizine ekleme**: yeni tasarımla toplam dizine eklenen sayısı düşmemeli. Not alın: "Dizine eklendi",
  "Keşfedildi – şu anda dizine eklenmedi", "Tarandı – şu anda dizine eklenmedi", "Yinelenen, Google kullanıcıdan
  farklı bir standart sayfa seçti".
- **Ayarlar › Tarama istatistikleri**: sunucu yanıtı hataları (5xx) 0 olmalı.
- **Güvenlik ve manuel işlemler**: boş olmalı.

### 2. hafta

- **Performans › Arama sonuçları**: son 7 gün vs önceki 7 gün; **Sorgular** sekmesinde "asialux" içeren / içermeyen
  sorgular (Filtre › Sorgu › "asialux" içermeyen). Marka dışı sorgu sayısı başlangıç değeri olarak kaydedilsin.
- **Sayfalar** sekmesi: hangi ürün sayfaları gösterim alıyor? Gösterim alan ürünleri özgünleştirme listesinin başına
  alın (action-plan.md eylem 11).
- **Ülkeler**: TR dışı gösterimler (ihracat) ve **Arama görünümü** (Breadcrumb zengin sonuçları başlıyor mu).

### 3. hafta

- **Geliştirmeler** bölümü: Ekmek kırıntıları (geçerli sayı artmalı, hata 0), Logolar, Ürün snippet'leri (uyarı normal).
- **Yinelenen içerik izleme**: Sayfa dizine ekleme › "Yinelenen, Google kullanıcıdan farklı bir standart sayfa seçti"
  satırına tıklayın, örnek ürün adresinde URL denetimi › "Google tarafından seçilen standart URL". Burada
  **masialux.com** adresi görünüyorsa kopya içerik riski gerçekleşmiş demektir → duplicate-content.md önerileri öne
  çekilir. Kaç ürünün etkilendiğini not edin.
- **Core Web Vitals** raporu (yeterli trafik varsa dolmaya başlar; az trafikte "veri yok" normal). Vercel › Speed
  Insights saha verisini daha erken gösterir.

### 4. hafta — ilk aylık rapor

Tek sayfalık tablo (her ay aynı biçimde):

| Ölçü | Değer | Önceki ay |
| --- | --- | --- |
| Toplam tıklama / gösterim / ort. konum | | |
| Marka dışı sorgu tıklaması | | |
| Dizine eklenen sayfa (tr / en / ar, URL filtresiyle) | | |
| "Yinelenen, Google farklı standart seçti" sayısı | | |
| Ekmek kırıntısı geçerli öğe | | |
| İlk 10 sorgu, ilk 10 sayfa | | |

Bu raporla keywords.md'deki öncelikler gerçek gösterim verisine göre yeniden sıralanır.

## 6. Bing Webmaster Tools (5 dakika, isteğe bağlı)

<https://www.bing.com/webmasters> › "Search Console'dan içe aktar" ile mülk ve sitemap tek tıkla taşınır. Bing'e ve Bing
dizinini kullanan araçlara (DuckDuckGo, bazı yapay zekâ arama araçları) görünürlük sağlar; Yandex Webmaster ayrıca
eklenebilir (AR / ihracat pazarında payı düşük).
