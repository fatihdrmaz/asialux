import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import DirectionB from "@/components/preview/DirectionB";
import { fontB } from "@/components/preview/fontB";

export const metadata: Metadata = {
  title: "Tasarım önizlemesi B",
  robots: { index: false, follow: false },
};

export default function PreviewB({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <DirectionB fontClass={fontB.variable} />;
}
