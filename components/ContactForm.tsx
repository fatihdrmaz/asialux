"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setSubmitStatus("error");
        setErrorMessage(data.message || t("errorMessage"));
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(t("errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "block w-full rounded-2xl border border-line bg-paper px-4 py-3.5 text-ui outline-none transition-colors focus:border-ink";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false} aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-ui-sm font-medium text-ink-700">
            {t("name")}
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-ui-sm font-medium text-ink-700">
            {t("phone")}
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" dir="ltr" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={`${field} rtl:text-end`} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-ui-sm font-medium text-ink-700">
          {t("email")}
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required dir="ltr" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={`${field} rtl:text-end`} />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-ui-sm font-medium text-ink-700">
          {t("message")}
        </label>
        <textarea id="message" name="message" required rows={6} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${field} resize-y`} />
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
