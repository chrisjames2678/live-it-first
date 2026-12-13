import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Static files are already small 8-bit sRGB WebPs. The default loader
    // sends every photo through /_next/image, and on Vercel an uncached width
    // returns 402 text instead of an image. iOS Safari then shows a broken icon.
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/legal/privacy', destination: '/privacy', permanent: true },
      { source: '/legal/terms', destination: '/terms', permanent: true },
      { source: '/legal/cookies', destination: '/cookies', permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
