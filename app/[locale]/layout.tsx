import { Onest, IBM_Plex_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";
import { WhatsAppMessageProvider } from "@/contexts/WhatsAppMessageContext";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ReCaptchaProvider from "@/components/ReCaptchaProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MotionRoot from "@/components/motion/MotionRoot";

// `subsets` yalnız preload edilecekleri belirler; latin-ext (Türkçe ş/ğ/İ) yüzü CSS'te
// unicode-range ile yine tanımlıdır, ihtiyaç olunca yüklenir.
const onest = Onest({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const isRtl = locale === "ar";
  const fontVars = isRtl ? `${onest.variable} ${plexArabic.variable}` : onest.variable;

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} className={fontVars} suppressHydrationWarning>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <ReCaptchaProvider>
          <GoogleAnalytics />
          <NextIntlClientProvider key={locale} locale={locale} messages={messages}>
            <WhatsAppMessageProvider>
              <MotionRoot />
              <Header />
              <main id="main" className="min-h-screen overflow-x-clip">
                {children}
              </main>
              <Footer />
              <WhatsAppButton />
            </WhatsAppMessageProvider>
          </NextIntlClientProvider>
          <Analytics />
          <SpeedInsights />
        </ReCaptchaProvider>
      </body>
    </html>
  );
}
