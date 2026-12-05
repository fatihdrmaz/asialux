import Link from "next/link";
import Image from "next/image";
import { Onest } from "next/font/google";
import "./globals.css";

/**
 * Yerel ayar dışındaki adresler için yedek 404. Kök layout <html> render etmediği için
 * yazı tipi ve tokenlar burada ayrıca bağlanır (yoksa tarayıcının varsayılan serif yazısı görünür).
 */
const onest = Onest({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "700"], variable: "--font-onest", display: "swap" });

export default function RootNotFound() {
  return (
    <html lang="tr" className={onest.variable}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <header className="container-page flex h-header items-center">
          <Link href="/" aria-label="Asialux ana sayfa">
            <Image src="/images/logo-w.webp" alt="Asialux" width={405} height={70} className="h-8 w-auto" />
          </Link>
        </header>
        <main className="container-page flex flex-1 flex-col justify-center pb-section">
          <h1 className="max-w-[16ch] text-balance text-headline font-bold">Aradığınız sayfa bulunamadı.</h1>
          <p className="mt-4 max-w-prose text-body text-ink-600">Hata 404: adres değişmiş ya da kaldırılmış olabilir. Ürünlere göz atabilir veya ürün kodunu aratabilirsiniz.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">
              Ürünlere göz atın
            </Link>
            <Link href="/" className="inline-flex min-h-[48px] items-center rounded-full border border-line px-5 text-ui-sm font-medium transition-colors hover:border-ink">
              Ana sayfa
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
