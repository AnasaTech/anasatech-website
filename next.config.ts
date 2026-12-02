import type { NextConfig } from "next";
import { resolvePublicConfig } from "./src/lib/public-config";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd()),
  turbopack: { root: path.resolve(process.cwd()) },
  env: (() => {
    const config = resolvePublicConfig({ siteUrl: process.env.NEXT_PUBLIC_SITE_URL, signInUrl: process.env.NEXT_PUBLIC_SIGN_IN_URL, signUpUrl: process.env.NEXT_PUBLIC_SIGN_UP_URL }, process.env.NODE_ENV === 'production');
    return { NEXT_PUBLIC_SITE_URL: config.siteUrl, NEXT_PUBLIC_SIGN_IN_URL: config.signInUrl, NEXT_PUBLIC_SIGN_UP_URL: config.signUpUrl };
  })(),
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
    ] }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn-icons-png.flaticon.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year — images are static assets
  },
};

export default nextConfig;
