"use client";

/**
 * İletişim formu.
 * - Alan içi doğrulama (lib/contactValidation, sunucuyla aynı kural): gönderimde tüm alanlar, sonra
 *   dokunulan alan çıkışta (blur) ve düzeltilirken yeniden denetlenir. Hata: aria-invalid + aria-describedby,
 *   ilk hatalı alana odak, üstte kısa özet (role=alert).
 * - reCAPTCHA v3 ("contact_form") token'ı ile /api/contact; sunucu `code` döner, mesaj burada dile çevrilir.
 */

import { useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import ReCaptchaProvider from "@/components/ReCaptchaProvider";
import { CONTACT_LIMITS, validateContact, validateContactField, type ContactData, type ContactErrorKey, type ContactField } from "@/lib/contactValidation";

const EMPTY: ContactData = { name: "", email: "", phone: "", message: "" };
const ORDER: ContactField[] = ["name", "phone", "email", "message"];
const SERVER_MESSAGE: Record<string, string> = { recaptcha_missing: "security", recaptcha_failed: "security", invalid_fields: "summary" };

export default function ContactForm() {
  const locale = useLocale();
  return (
    <ReCaptchaProvider locale={locale}>
      <ContactFormInner />
    </ReCaptchaProvider>
  );
}

function ContactFormInner() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [formData, setFormData] = useState<ContactData>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<ContactField, ContactErrorKey>>>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const setField = (f: ContactField, v: string) => {
    setFormData((d) => ({ ...d, [f]: v }));
    // Hata gösterilen alan yazarken düzelir (yeni hata eklenmez, yalnız kalkar / güncellenir).
    if (touched[f] || errors[f]) setErrors((e) => ({ ...e, [f]: validateContactField(f, v) }));
  };
  const onBlur = (f: ContactField) => {
    setTouched((x) => ({ ...x, [f]: true }));
    // Boş bırakılıp geçilen zorunlu alan için hemen uyarma; gönderimde uyarılır.
    if (formData[f].trim() || errors[f]) setErrors((e) => ({ ...e, [f]: validateContactField(f, formData[f]) }));
  };

  const focusFirst = (errs: Partial<Record<ContactField, unknown>>) => {
    const first = ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContact(formData);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(errs).length) {
      setSubmitStatus("error");
      setErrorMessage(t("errors.summary"));
      focusFirst(errs);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      let recaptchaToken: string | undefined;
      if (executeRecaptcha) {
        recaptchaToken = await executeRecaptcha("contact_form");
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, locale, recaptchaToken }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setFormData(EMPTY);
        setTouched({});
        setErrors({});
      } else {
        setSubmitStatus("error");
        if (data.fields && typeof data.fields === "object") {
          setErrors(data.fields);
          focusFirst(data.fields);
        }
        const key = SERVER_MESSAGE[data.code as string];
        setErrorMessage(key ? t(`errors.${key}` as never) : t("errorMessage"));
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(t("errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (f: ContactField) =>
    `block w-full rounded-2xl border bg-paper px-4 py-3.5 text-ui outline-none transition-colors focus:border-ink ${
      errors[f] ? "border-danger" : "border-line"
    }`;

  const a11y = (f: ContactField) => ({
    id: `contact-${f}`,
    name: f,
    value: formData[f],
    maxLength: CONTACT_LIMITS[f],
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `contact-${f}-error` : undefined,
    onBlur: () => onBlur(f),
  });

  const FieldError = ({ f }: { f: ContactField }) =>
    errors[f] ? (
      <p id={`contact-${f}-error`} className="mt-2 flex items-start gap-1.5 text-ui-sm text-danger">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        {t(`errors.${errors[f]}` as never)}
      </p>
    ) : null;

  const Label = ({ f, optional }: { f: ContactField; optional?: boolean }) => (
    <label htmlFor={`contact-${f}`} className="mb-2 block text-ui-sm font-medium text-ink-700">
      {t(f)}
      {optional ? <span className="font-normal text-ink-600"> ({t("optional")})</span> : <span aria-hidden className="text-ink-600"> *</span>}
    </label>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label f="name" />
          <input {...a11y("name")} type="text" autoComplete="name" required aria-required onChange={(e) => setField("name", e.target.value)} className={field("name")} />
          <FieldError f="name" />
        </div>
        <div>
          <Label f="phone" optional />
          <input {...a11y("phone")} type="tel" autoComplete="tel" inputMode="tel" dir="ltr" onChange={(e) => setField("phone", e.target.value)} className={`${field("phone")} rtl:text-end`} />
          <FieldError f="phone" />
        </div>
      </div>
      <div>
        <Label f="email" />
        <input {...a11y("email")} type="email" autoComplete="email" required aria-required dir="ltr" onChange={(e) => setField("email", e.target.value)} className={`${field("email")} rtl:text-end`} />
        <FieldError f="email" />
      </div>
      <div>
        <Label f="message" />
        <textarea {...a11y("message")} required aria-required rows={6} onChange={(e) => setField("message", e.target.value)} className={`${field("message")} resize-y`} />
        <FieldError f="message" />
      </div>

      <div id="contact-status" aria-live="polite">
        {submitStatus === "success" && (
          <p role="status" className="flex items-start gap-2 rounded-2xl bg-surface p-4 text-ui text-success">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            {t("successMessage")}
          </p>
        )}
        {submitStatus === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-2xl bg-surface p-4 text-ui text-danger">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            {errorMessage}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn-primary min-h-[52px] w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper border-t-transparent" aria-hidden />
            {t("submitting")}
          </>
        ) : (
          <>
            <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            {t("send")}
          </>
        )}
      </button>
    </form>
  );
}
