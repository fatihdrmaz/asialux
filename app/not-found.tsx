import Link from "next/link";
import "./globals.css";

/** Yerel ayar dışındaki adresler için yedek 404 (kök layout <html> render etmez). */
export default function RootNotFound() {
  return (
    <html lang="tr">
      <body className="flex min-h-screen items-center justify-center bg-paper px-6 font-sans text-ink">
        <div className="max-w-md text-center">
          <p className=" text-6xl font-semibold tracking-[-0.02em]">404</p>
          <p className="mt-4 text-ink-600">Aradığınız sayfa bulunamadı.</p>
          <Link href="/" className="mt-8 inline-block underline">
            Ana sayfa
          </Link>
        </div>
      </body>
    </html>
  );
}
