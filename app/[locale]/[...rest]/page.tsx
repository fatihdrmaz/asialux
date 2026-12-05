import { notFound } from "next/navigation";

/** Bilinmeyen her adres dil düzeni içindeki yerelleştirilmiş 404'e düşer (app/[locale]/not-found.tsx). */
export default function CatchAll() {
  notFound();
}
