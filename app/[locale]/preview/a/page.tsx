import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import DirectionA from "@/components/preview/DirectionA";
import { fontA } from "@/components/preview/fontA";

export const metadata: Metadata = {
  title: "Tasarım önizlemesi A",
  robots: { index: false, follow: false },
};

export default function PreviewA({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <DirectionA fontClass={fontA.variable} />;
}
