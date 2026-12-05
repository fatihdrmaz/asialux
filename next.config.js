const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/**
 * Ürün dokümanları (datasheet, montaj kılavuzu, 2D/3D çizim) henüz yerel kopyaya
 * taşınmadı. Site üzerinde /downloads/... olarak sunulur; istek sunucu tarafında
 * katalog kaynağına iletilir, ziyaretçi yalnızca asialux alan adını görür.
 */
const DOCUMENT_ORIGIN = process.env.DOCUMENT_ORIGIN || 'https://masialux.com';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    domains: ['asialux.com.tr', 'images.unsplash.com'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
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
