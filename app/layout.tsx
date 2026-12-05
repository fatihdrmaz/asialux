import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/seo";
import "./globals.css";

const siteName = "Asialux";
const defaultTitle = "Asialux - Premium Lighting Solutions";
const defaultDescription =
  "Premium LED lighting solutions: track spot, recessed, surface-mounted, pendant, outdoor and industrial lighting. Export-focused manufacturer.";
const defaultKeywords =
  "lighting, LED, track spot, recessed, surface mounted, pendant, outdoor lighting, industrial lighting, Asialux";

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_GB", "ar_EG"],
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: "/images/spaces/lobby-1400.webp", width: 1400, height: 934, alt: "Asialux" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

/**
 * <html> ve <body> app/[locale]/layout.tsx içinde render edilir;
 * böylece `lang` ve `dir` her dil için doğru değeri alır.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
