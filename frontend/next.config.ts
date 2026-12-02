import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Emits .next/standalone (server.js + traced node_modules) for the Docker image.
  output: 'standalone',
  // For NestJS Observe: only the Docker build sets the release, then uploads and deletes the maps.
  productionBrowserSourceMaps: !!process.env.NEXT_PUBLIC_OBSERVE_RELEASE,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
