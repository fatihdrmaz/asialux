# Filigran / marka baskısı olan görseller (dokunulmadı)

Yöntem (2026-12-06): `public/images` altındaki 2.195 görsel macOS Vision ile OCR'dan geçirildi; ürün görselleri ayrıca
gri + kontrastı gerilmiş kopyalarıyla ikinci kez tarandı (soluk filigran için). Aranan: marka / alan adı / stok foto
(`lux`, `asia`, `masi`, `www`, `.com`, `©`, `®`, `stock`, `shutter`, `getty` …) ve arka plandaki seri adları
(LUCA, VIGGO …). Ölçü çizimi yazıları ("100 mm", "IP 44") listede değil. Stok foto ya da alan adı filigranı bulunmadı.
Yazısız logo filigranı OCR ile yakalanamaz; "bulunamadı" kesin değil, en olası kaynaklar tarandı.

## Sitede görünen

| Görsel | Ne | Nerede kullanılıyor |
| --- | --- | --- |
| `public/images/products/lambader-masa-lambasi/ME 300/001-me-300.jpg` | Ürün gövdesinde **"masialux"** baskısı | ME 300 kartı ve ürün sayfası (`/products/lamp-shade/me-300`) |
| `public/images/products/lambader-masa-lambasi/ME 301/001-me-1.jpg` | Ürün gövdesinde **"masialux"** baskısı | ME 301 kartı ve ürün sayfası (`/products/lamp-shade/me-301`) |
| `public/images/certificates/iso-725x1024-1.webp`, `iso-9001-aydinlatma-1-746x1024-1.webp` | Belge üzerinde "MASIALUX AYDINLATMA" | Hakkımızda › Sertifikalar (sahip onaylı istisna) |
| `public/images/aboutus/about-production-1600.webp` (ve -800) | Fotoğrafa basılı "asialux · Toplam üretim alanı 13.500 m²" yazısı | Hakkımızda › Üretim (kendi markası; yer adı yok) |

## Seri adı filigranı (arka planda büyük soluk seri adı)

Katalog fotoğraflarının bir kısmında ürünün arkasında büyük, soluk seri adı var (ör. MR 1001'de dikey "LUCA").
Marka / alan adı değil ama fotoğrafa basılı yazı; filigran sayılıyorsa bu liste geçerli. OCR'ın okuduğu:
**536 görsel, 205 ürün klasörü; 499 tanesi sitede doğrudan kullanılıyor.** Klasör bazında tam liste:
[watermarked-series.csv](watermarked-series.csv).

| Grup | Ürün klasörü | Görsel | Sitede |
| --- | --- | --- | --- |
| Sıva Altı (`siva-alti/`) | 103 | 262 | 262 |
| Sıva Üstü (`siva-ustu/`) | 34 | 90 | 86 |
| Magnet (`magnet-ray-spot/`) | 17 | 77 | 47 |
| Ray Spot (`ray-spot/`) | 32 | 77 | 75 |
| Endüstriyel (`endustriyel/`) | 7 | 14 | 14 |
| Dış Mekân (`dis-mekan/`) | 5 | 8 | 7 |
| Lineer (`siva-ustu-lineer/`) | 7 | 8 | 8 |
| **Toplam** | **205** | **536** | **499** |

## Dosya adında geçen

| Görsel | Not |
| --- | --- |
| `public/images/products/aplik/ME 751/001-masalux-aplik-me-751.jpg` | Dosya adı "masalux" (adreste görünür). ME 751 kartı ve ürün sayfası. Yeniden adlandırmak isteğe bağlı. |

## Sitede kullanılmayan

| Görsel | Ne |
| --- | --- |
| `public/images/products/magnet-ray-spot/magnet komponentler/01-magnet-serisi-mrms-100-*.jpg` | Ürün etiketinde "masialux" |

Öneri: ME 300 / ME 301 için baskısız çekim gelene kadar görseller kalabilir ya da ürün sayfası grup kesitine düşürülebilir
(karar sahibin).
