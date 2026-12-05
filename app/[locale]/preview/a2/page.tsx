import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import DirectionAPlus from "@/components/preview/DirectionAPlus";
import { fontA } from "@/components/preview/fontA";

export const metadata: Metadata = {
  title: "Tasarım önizlemesi A2",
  robots: { index: false, follow: false },
};

/** ?band=1 (varsayılan) | ?band=2 — rakamlar + referans markalar bandının varyantları */
export default function Preview({ params, searchParams }: { params: { locale: string }; searchParams: { band?: string } }) {
  setRequestLocale(params.locale);
  const band = searchParams?.band === "2" ? 2 : 1;
  return <DirectionAPlus fontClass={fontA.variable} variant="a2" band={band} />;
}
