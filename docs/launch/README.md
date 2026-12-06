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

Sahip Vercel panelinden doğruladı (2026-12-06): aşağıdaki sekiz değişken **All Environments** için tanımlı.
Değerler hiçbir yerde okunmadı / yazdırılmadı.

| Ortam değişkeni | Gerekli | Durum |
| --- | --- | --- |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | evet | tanımlı |
| `SMTP_PORT` | hayır (varsayılan 587) | tanımlı |
| `CONTACT_EMAIL` | hayır (yoksa `SMTP_USER`) | tanımlı |
| `RECAPTCHA_SECRET_KEY` | evet | tanımlı. **Not:** Vercel'de "Needs Attention" rozeti var (büyük olasılıkla Sensitive işaretli değil). Engel değil; isteğe bağlı olarak değişken Sensitive olarak yeniden kaydedilebilir. |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | evet | tanımlı |
| `NEXT_PUBLIC_SITE_URL` | önerilir | tanımlı (canonical `https://www.asialux.com.tr`) |
| `DOCUMENT_ORIGIN` | hayır | indirme dosyaları için; yoksa varsayılan kaynak |

### Sahibin yayın sonrası tek test adımı

`https://www.asialux.com.tr/contact` sayfasında kendi e-posta adresinizle formu doldurup **Gönder**'e basın ve
2 dakika içinde şunları görün: ekranda yeşil "Mesajınız gönderildi"; şirket kutusunda (CONTACT_EMAIL, yoksa SMTP_USER)
"İletişim formu: <adınız>" e-postası (Yanıtla sizin adresiniz); kendi kutunuzda "Asialux - Mesajınız Alındı".
Biri gelmezse Vercel › Logs'ta `Contact form` satırına bakın.

## Diğer

- URL haritası ve 301'ler: [url-map.md](url-map.md)
- Filigran / marka baskısı: [watermarked.md](watermarked.md)
- Ürün çevirileri (EN/AR, gözden geçirme CSV'leri): [../translations/README.md](../translations/README.md)
