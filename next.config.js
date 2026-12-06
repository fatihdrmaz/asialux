const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/**
 * Ürün dokümanları (datasheet, montaj kılavuzu, 2D/3D çizim) henüz yerel kopyaya
 * taşınmadı. Site üzerinde /downloads/... olarak sunulur; istek sunucu tarafında
 * katalog kaynağına iletilir, ziyaretçi yalnızca asialux alan adını görür.
 */
const DOCUMENT_ORIGIN = process.env.DOCUMENT_ORIGIN || 'https://masialux.com';

/**
 * Eski WordPress sitesinin (2026 başına kadar) sayfa adresleri -> yeni karşılıkları (301).
 * /urun/... ve /urun-kategori/... ürün eşlemesi middleware.ts içinde (ürün verisine bakar).
 * Ayrıntı: docs/launch/url-map.md
 */
const LEGACY_PAGES = [
  ['/hakkimizda', '/about'],
  ['/kurumsal', '/about'],
  ['/kurumsal/:path*', '/about'],
  ['/sertifikalar', '/about#certificates'],
  ['/kalite-belgelerimiz', '/about#certificates'],
  ['/iletisim', '/contact'],
  ['/bize-ulasin', '/contact'],
  ['/magaza', '/products'],
  ['/shop', '/products'],
  ['/urunler', '/products'],
  ['/urunlerimiz', '/products'],
  ['/katalog', '/products'],
  ['/referanslar', '/applications'],
  ['/projeler', '/applications'],
  ['/projelerimiz', '/applications'],
  ['/uygulamalar', '/applications'],
  ['/haberler', '/blog'],
  ['/home', '/'],
  ['/anasayfa', '/'],
  ['/index.php', '/'],
  ['/feed', '/blog'],
  ['/en/about-us', '/en/about'],
  ['/en/contact-us', '/en/contact'],
];

/**
 * Mükerrer katalog kayıtları kaldırıldı (sahip kararı 2026-12-06, docs/seo/data-fixes.md): tr / en / ar adresleri
 * asıl ürüne kalıcı yönlenir.
 */
const DUPLICATE_PRODUCTS = [
  ['/products/recessed/md-601-1-100', '/products/recessed/md-160-1-100'],
  ['/products/industrial-lighting/mps-300-30', '/products/industrial-lighting/mp-300-30'],
].flatMap(([from, to]) => ['', '/en', '/ar'].map((l) => [`${l}${from}`, `${l}${to}`]));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    domains: ['asialux.com.tr', 'images.unsplash.com'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async redirects() {
    return [...LEGACY_PAGES, ...DUPLICATE_PRODUCTS].map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  /**
   * /downloads/* dosyaları katalog kaynağının PDF / ZIP'leri: içlerinde kaynak marka ve alan adı yazıyor ve aynı dosyalar
   * kaynakta da yayında. Arama sonuçlarında asialux alan adıyla görünmesinler, sayfa sinyalini bölmesinler diye dizine
   * alınmaz; ziyaretçi indirmeye devam eder. Ayrıntı: docs/seo/audit.md (P1).
   */
  async headers() {
    return [{ source: '/downloads/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
  async rewrites() {
    return [
      {
        source: '/downloads/:path*',
        destination: `${DOCUMENT_ORIGIN}/downloads/:path*`,
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
