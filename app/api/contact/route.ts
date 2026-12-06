import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getBaseUrl } from "@/lib/seo";
import { validateContact } from "@/lib/contactValidation";

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
/** Alıcı e-posta (form mesajlarının gideceği adres). Boşsa SMTP_USER kullanılır. */
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || SMTP_USER;
const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;

/** Formu dolduran kişiye giden otomatik yanıt e-postası metinleri */
const AUTO_REPLY: Record<string, { subject: string; greeting: string; body: string; closing: string }> = {
  tr: {
    subject: "Asialux - Mesajınız Alındı",
    greeting: "Merhaba",
    body: "İletişim formu üzerinden gönderdiğiniz mesajınız tarafımıza ulaşmıştır. Talebiniz en kısa sürede değerlendirilecek ve size dönüş yapılacaktır.",
    closing: "Saygılarımızla,\nAsialux Lighting Design",
  },
  en: {
    subject: "Asialux - Your Message Has Been Received",
    greeting: "Hello",
    body: "We have received your message submitted through our contact form. Your request will be reviewed as soon as possible and we will get back to you.",
    closing: "Best regards,\nAsialux Lighting Design",
  },
  ar: {
    subject: "أسيا لوكس - تم استلام رسالتك",
    greeting: "مرحباً",
    body: "لقد استلمنا رسالتك المرسلة عبر نموذج الاتصال. سيتم مراجعة طلبك في أقرب وقت وسنتواصل معك.",
    closing: "مع أطيب التحيات،\nأسيا لوكس للتصميم الإضاءة",
  },
  de: {
    subject: "Asialux - Ihre Nachricht wurde empfangen",
    greeting: "Hallo",
    body: "Wir haben Ihre über das Kontaktformular gesendete Nachricht erhalten. Ihre Anfrage wird so schnell wie möglich bearbeitet und wir werden uns bei Ihnen melden.",
    closing: "Mit freundlichen Grüßen,\nAsialux Lighting Design",
  },
  ru: {
    subject: "Asialux - Ваше сообщение получено",
    greeting: "Здравствуйте",
    body: "Мы получили ваше сообщение, отправленное через форму обратной связи. Ваш запрос будет рассмотрен в ближайшее время, и мы свяжемся с вами.",
    closing: "С уважением,\nAsialux Lighting Design",
  },
};

/**
 * Yanıtlar `code` taşır; form bunu kendi dilindeki mesaja çevirir (message yalnız kayıt / eski istemci için).
 * Sıra: yapılandırma -> gövde -> alan doğrulaması (lib/contactValidation, istemciyle aynı) -> reCAPTCHA -> SMTP.
 */
function fail(code: string, message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ success: false, code, message, ...extra }, { status });
}

/** reCAPTCHA v3: başarılı, skor >= 0.5 ve eylem formun eylemi ("contact_form") olmalı. */
async function verifyRecaptcha(token: string): Promise<boolean> {
  if (!RECAPTCHA_SECRET_KEY) return false;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: RECAPTCHA_SECRET_KEY,
        response: token,
      }),
    });
    const data = await res.json();
    return data.success === true && (data.score ?? 0) >= 0.5 && (!data.action || data.action === "contact_form");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_HOST / SMTP_USER / SMTP_PASS missing");
    return fail("config", "SMTP ayarları eksik.", 500);
  }

  let body: { name?: string; email?: string; phone?: string; message?: string; locale?: string; recaptchaToken?: string };
  try {
    body = await request.json();
  } catch {
    return fail("bad_request", "Geçersiz istek.", 400);
  }

  const { name, email, phone, message, locale = "tr", recaptchaToken } = body;
  const fields = validateContact({ name, email, phone, message });
  if (Object.keys(fields).length || !name || !email || !message) {
    return fail("invalid_fields", "Ad, e-posta ve mesaj zorunludur; e-posta geçerli olmalıdır.", 400, { fields });
  }

  if (RECAPTCHA_SECRET_KEY) {
    if (!recaptchaToken?.trim()) {
      return fail("recaptcha_missing", "Güvenlik doğrulaması eksik. Lütfen sayfayı yenileyip tekrar deneyin.", 400);
    }
    const verified = await verifyRecaptcha(recaptchaToken);
    if (!verified) {
      return fail("recaptcha_failed", "Güvenlik doğrulaması başarısız. Lütfen tekrar deneyin.", 400);
    }
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const to = CONTACT_EMAIL || SMTP_USER;
  const text = [
    `Ad Soyad: ${name.trim()}`,
    `E-posta: ${email.trim()}`,
    phone?.trim() ? `Telefon: ${phone.trim()}` : "",
    "",
    "Mesaj:",
    message.trim(),
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <p><strong>Ad Soyad:</strong> ${escapeHtml(name.trim())}</p>
    <p><strong>E-posta:</strong> ${escapeHtml(email.trim())}</p>
    ${phone?.trim() ? `<p><strong>Telefon:</strong> ${escapeHtml(phone.trim())}</p>` : ""}
    <p><strong>Mesaj:</strong></p>
    <p>${escapeHtml(message.trim()).replace(/\n/g, "<br>")}</p>
  `;

  const autoReply = AUTO_REPLY[locale] ?? AUTO_REPLY.tr;
  const baseUrl = getBaseUrl();
  const autoReplyText = [
    `${autoReply.greeting} ${name.trim()},`,
    "",
    autoReply.body,
    "",
    "—",
    autoReply.closing,
    "",
    "Asialux Lighting Design",
    baseUrl,
    "bilgi@asialux.com.tr | +90 212 244 06 05",
  ].join("\n");

  const autoReplyHtml = `
    <p>${autoReply.greeting} ${escapeHtml(name.trim())},</p>
    <p>${autoReply.body.replace(/\n/g, "<br>")}</p>
    <p>—</p>
    <p>${autoReply.closing.replace(/\n/g, "<br>")}</p>
    <hr style="border:none;border-top:1px solid #eee;margin:20px 0" />
    <p style="color:#666;font-size:14px">
      <strong>Asialux Lighting Design</strong><br />
      <a href="${escapeHtml(baseUrl)}">${escapeHtml(baseUrl.replace(/^https?:\/\//, ""))}</a><br />
      bilgi@asialux.com.tr | +90 212 244 06 05
    </p>
  `;

  try {
    await transporter.sendMail({
      from: `"Asialux İletişim" <${SMTP_USER}>`,
      to,
      replyTo: email.trim(),
      subject: `İletişim formu: ${name.trim().replace(/[\r\n]+/g, " ")}`,
      text,
      html,
    });
  } catch (err) {
    console.error("Contact form SMTP error:", err);
    return fail("send_failed", "E-posta gönderilemedi. Lütfen daha sonra tekrar deneyin.", 500);
  }

  // Otomatik yanıt: asıl mesaj ulaştıysa bunun hatası kullanıcıya hata olarak dönmez (yalnız kayda düşer).
  try {
    await transporter.sendMail({
      from: `"Asialux" <${SMTP_USER}>`,
      to: email.trim(),
      subject: autoReply.subject,
      text: autoReplyText,
      html: autoReplyHtml,
    });
  } catch (err) {
    console.error("Contact form auto-reply error:", err);
  }

  return NextResponse.json({ success: true });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
