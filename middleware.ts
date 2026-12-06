import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { locales } from './i18n';
import { legacyCategoryTarget, legacyProductTarget } from './lib/legacyRedirects';

const intl = createMiddleware({
  locales,
  defaultLocale: 'tr',
  localePrefix: 'as-needed',
  localeDetection: false, // Kullanıcı dil seçimine saygı; / → TR, /en → EN (tarayıcı diline göre yönlendirme yok)
});

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Eski WooCommerce ürün adresleri: kalıcı (301) yönlendirme. Diğer eski adresler next.config.js › redirects.
  const legacy =
    pathname === '/urun' || pathname.startsWith('/urun/')
      ? legacyProductTarget(pathname)
      : pathname.startsWith('/urun-kategori')
        ? legacyCategoryTarget(pathname)
        : null;
  if (legacy) {
    const url = request.nextUrl.clone();
    url.pathname = legacy;
    url.search = '';
    return NextResponse.redirect(url, 301);
  }
  return intl(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
