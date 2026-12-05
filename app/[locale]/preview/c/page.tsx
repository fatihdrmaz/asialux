import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import DirectionC from "@/components/preview/DirectionC";
import { fontC } from "@/components/preview/fontC";

export const metadata: Metadata = {
  title: "Tasarım önizlemesi C",
  robots: { index: false, follow: false },
};

export default function PreviewC({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <DirectionC fontClass={fontC.variable} />;
}
