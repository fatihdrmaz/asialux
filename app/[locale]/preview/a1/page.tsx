import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import DirectionAPlus from "@/components/preview/DirectionAPlus";
import { fontA } from "@/components/preview/fontA";

export const metadata: Metadata = {
  title: "Tasarım önizlemesi A1",
  robots: { index: false, follow: false },
};

export default function Preview({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <DirectionAPlus fontClass={fontA.variable} variant="a1" />;
}
