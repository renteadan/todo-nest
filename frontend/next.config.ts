import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Emits .next/standalone (server.js + traced node_modules) for the Docker image.
  output: 'standalone',
  // For NestJS Observe: the Dockerfile uploads them, then deletes them from the image.
  productionBrowserSourceMaps: true,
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
