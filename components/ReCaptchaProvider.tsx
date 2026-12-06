"use client";

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

/**
 * Yalnız iletişim formunu sarar: reCAPTCHA betiği (~150 KB, üçüncü taraf) yalnız /contact sayfasında yüklenir.
 * Anahtar yoksa (yerel geliştirme) form token'sız gönderir; sunucu RECAPTCHA_SECRET_KEY tanımlıysa reddeder.
 */
export default function ReCaptchaProvider({ children, locale }: { children: React.ReactNode; locale: string }) {
  if (!siteKey) {
    return <>{children}</>;
  }
  return (
    <GoogleReCaptchaProvider reCaptchaKey={siteKey} language={locale}>
      {children}
    </GoogleReCaptchaProvider>
  );
}
