/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true, // Retained temporarily to prevent build blocks during refactoring phases
  },
  images: {
    unoptimized: false, // Critical Fix: Enabled Next.js Image Optimization
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        source: '/authors/zahra-al-bahraini',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/routes/bahrain-to-dammam-taxi',
        destination: '/bahrain-to-dammam-taxi',
        permanent: true,
      },
      {
        source: '/routes/bahrain-to-khobar-taxi',
        destination: '/bahrain-to-khobar-taxi',
        permanent: true,
      },
      {
        source: '/routes/manama-to-riyadh-taxi',
        destination: '/manama-to-riyadh-taxi',
        permanent: true,
      },
      {
        source: '/weekly-monthly-chauffeur-hire',
        destination: '/chauffeur-services/monthly-chauffeur',
        permanent: true,
      },
      {
        source: '/private-driver-bahrain',
        destination: '/chauffeur-services/private-driver',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  webpack: (config, { isServer }) => {
    config.ignoreWarnings = [
      { module: /node_modules\/@supabase\/realtime-js/ },
    ];
    return config;
  },
};

module.exports = nextConfig;
