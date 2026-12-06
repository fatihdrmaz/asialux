# Montaj, güvenlik ve garanti sayfası (2026-12-06)

Sahip kararı: her ürün sayfasında tekrar eden montaj / güvenlik uyarıları ve garanti metni tek sayfaya taşındı.

## Ne değişti

- **Yeni sayfa:** `/installation-safety-warranty` (tr), `/en/…`, `/ar/…` — kendi title / description'ı, hreflang, sitemap'te,
  footer'da (kurumsal bağlantılar) bağlantı. İçerik `messages/*.json › care`.
- **Ürün sayfası:** uyarı akordeonu (montaj, önemli uyarılar, garanti) yerine 2 cümlelik özet ("2 yıl garanti, elektrik
  bağlantısı uzman personelce ve enerji kesikken") + sayfaya bağlantı. Akordeonu olmayan ürünlerde (86 ürün) değişiklik yok.
  `components/ProductWarningsAccordion.tsx` kullanılmadığı için kaldırıldı; veri (`mountingSafetyWarnings` vb.) yerinde duruyor.

## Neden tek sayfa (grup başına değil)

Ürünlerdeki 41 farklı metin seti incelendi (`m1-items`: 56 montaj, 28 önemli uyarı, 39 garanti maddesi). Farklar yalnız
ürün tipi kelimesi ("Ray spotunuzu;", "sıva altı spotunuzu;", "Özel Koleksiyon sarkıt …") ve yazım farklarıydı; aplik / acil /
bronz grubundaki kısa set, uzun setin özetidir. Garanti süresi (2 yıl, fatura tarihinden), tamir süresi (20 iş günü),
6502 sayılı Kanun 11. madde hakları ve garanti dışı durumlar bütün gruplarda aynı. Bu yüzden gruplar arası tek sayfa.

## Bilgi korunumu

Her eski madde yeni sayfada karşılığıyla yer alıyor (kendi ifademizle):

| Eski bilgi | Yeni sayfada |
| --- | --- |
| Teslimde hasar ve aksesuar kontrolü; nakliye hasarında kargo / ambardan değişim | Teslim alırken 1 |
| Kutu, aksesuar, fatura saklama | Teslim alırken 2 |
| Barkod, model, seri no korunmalı; okunmazsa garanti dışı | Teslim alırken 3 |
| Elektrik bağlantısı yalnız uzman personel; kurulumda elektrik kapalı | Montaj 1 |
| Kablo / dış çeper kontrolü; hasarlı güç kablosuyla kullanmama (ölüm, yaralanma, hasar riski) | Montaj 2 |
| Etiketteki gerilimden yüksek gerilim yok; uyuşmazlık arızasında satıcı sorumlu değil, garanti dışı | Montaj 3 |
| Ülke tesisat yönetmeliğine uygun bağlantı malzemesi | Montaj 4 |
| Klemens / eriyen bantla yalıtım | Montaj 5 |
| Yalnız firmanın belirlediği ek aparatlar | Montaj 6 |
| Elektrik kaçağı olan yerde kullanmama | Montaj 7 |
| Amaç dışı kullanmama; usulsüz kullanımda satıcı sorumlu değil | Montaj 8 |
| Tadilat / tamir / oynama yok; hasar ve garantinin geçersizliği | Montaj 9 |
| Arızada uzman yetkili servis; başkası müdahale ederse garanti dışı | Kullanım 1 |
| Hasarlı bükülgen kablo / kordon yetkili kişice değiştirilmeli | Kullanım 2 |
| Çalışırken yüzey sıcak: enerji kesilip soğuması beklenmeli; ışığa doğrudan bakmama | Kullanım 3 |
| Alkol, benzin gibi yanıcı maddelerle temizlememe | Kullanım 4 |
| Çocukların erişemeyeceği yerde, kutusunda saklama | Kullanım 5 |
| 2 yıl garanti, fatura tarihinden; tüm parçalar kapsamda | Garanti 1 |
| Ayıplı üründe 6502 s. Kanun md. 11: ücretsiz onarım ya da yenisiyle değişim | Garanti 2 |
| Ücretsiz onarımda satıcının ücret istememe yükümlülüğü | Garanti 3 |
| Tamirde geçen süre garantiye eklenir; tamir 20 iş gününü aşamaz | Garanti 4 |
| Garanti dışı durumlar (kılavuza aykırı kullanım, elektrik / kullanıcı kaynaklı arızalar, yetkisiz müdahale, etiket hasarı, kırık / çizik, tozlu / nemli / aşırı sıcak-soğuk ortam, doğal afetler) | Garanti 5 |

Atılan tek ifade: bazı endüstriyel ürünlerde garanti listesine karışmış "Tüm endüstriyel aydınlatma ürünlerimizi incelemek için
linke tıklayınız.." satırı (bilgi değil, kazıma artığı).

## Ölçüm

| Ölçü | Önce | Sonra |
| --- | --- | --- |
| **Tam ürün sayfası (TR), masialux kaydında birebir geçen kelime oranı** — 80 ürün örneklemi, 8 grup | **%59,6** (38.613 kelime) | **%1,3** (9.425 kelime) |
| Yeni sayfa: masialux uyarı / garanti metinleriyle birebir cümle (TR / EN) | — | 0 / 0 |

Yöntem duplicate-content.md ile aynı (sayfadaki ≥ 4 kelimelik metin öğeleri, normalize, kaynak kayıtta birebir arama).
"Önce" = canlı site (dalga 1–5 sonrası), "sonra" = bu dalın yerel üretim derlemesi. Kalan %1,3 teknik tablo değerleri
(ör. "Alüminyum enjeksiyon gövde ve enjeksiyon kafa").
