# Yayın kontrol listesi (PR #4, 2026-12-06)

## Geri dönüş (Instant Rollback)

Şu anki production: commit **6e7bf5f** (main), Vercel dağıtımı
**`asialux-30mymu94x-fatih-durmazs-projects.vercel.app`** (2026-12-05 20:14 UTC; GitHub deployment 8315124667).
Sorun olursa: Vercel › Project › Deployments › bu dağıtım › **Instant Rollback**.

## İletişim formu

Akış: form (istemci doğrulaması) → reCAPTCHA v3 token (`contact_form`) → `POST /api/contact` → sunucu doğrulaması
(aynı kurallar, `lib/contactValidation.ts`) → reCAPTCHA doğrulaması (skor ≥ 0.5, eylem eşleşmeli) → nodemailer ile
şirkete e-posta (Yanıtla = gönderen) → gönderene otomatik yanıt (dilinde; başarısızsa yalnız kayda düşer).
reCAPTCHA betiği artık yalnız `/contact` sayfasında yükleniyor.

| Ortam değişkeni | Gerekli | Production'da |
| --- | --- | --- |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | evet | **tanımlı** (canlı API, boş istekte "SMTP ayarları eksik" yerine doğrulama hatası döndü; e-posta gönderilmedi) |
| `SMTP_PORT` | hayır (587) | CLI ile doğrulanamadı |
| `CONTACT_EMAIL` | hayır (yoksa `SMTP_USER`) | CLI ile doğrulanamadı |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | evet | **tanımlı** (canlı JS paketinde site anahtarı var) |
| `RECAPTCHA_SECRET_KEY` | evet | CLI ile doğrulanamadı (yoksa sunucu doğrulamayı atlar, form yine çalışır) |
| `NEXT_PUBLIC_SITE_URL` | önerilir | **tanımlı** (canonical `https://www.asialux.com.tr`) |
| `DOCUMENT_ORIGIN` | hayır | indirme dosyaları için; yoksa varsayılan kaynak |

Vercel CLI bu makinede oturumsuz olduğu için adlar CLI'dan okunamadı; değer hiçbir yerde okunmadı / yazdırılmadı.

### Sahibin yayın sonrası tek test adımı

`https://www.asialux.com.tr/contact` sayfasında kendi e-posta adresinizle formu doldurup **Gönder**'e basın ve
2 dakika içinde şunları görün: ekranda yeşil "Mesajınız gönderildi"; şirket kutusunda (CONTACT_EMAIL, yoksa SMTP_USER)
"İletişim formu: <adınız>" e-postası (Yanıtla sizin adresiniz); kendi kutunuzda "Asialux - Mesajınız Alındı".
Biri gelmezse Vercel › Logs'ta `Contact form` satırına bakın.

## Diğer

- URL haritası ve 301'ler: [url-map.md](url-map.md)
- Filigran / marka baskısı: [watermarked.md](watermarked.md)
- Ürün çevirileri (EN/AR, gözden geçirme CSV'leri): [../translations/README.md](../translations/README.md)
