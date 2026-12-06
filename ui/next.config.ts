import type { NextConfig } from "next";

// Showcase mode: a static export of the marketing pages for GitHub Pages.
const isShowcase = process.env.NEXT_PUBLIC_SITE_MODE === 'showcase';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const remotePatterns = [
  {
    protocol: 'https' as const,
    hostname: 'i.pravatar.cc',
    pathname: '/**',
  },
];

const showcaseConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns,
  },
};

const appConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://api.thesentinel.site/v1/:path*',
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns,
  },
  compress: true,
};

export default isShowcase ? showcaseConfig : appConfig;
