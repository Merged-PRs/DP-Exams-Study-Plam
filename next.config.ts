import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  // Keep dev assets isolated from `next build`; sharing `.next` lets a production
  // build replace chunks that an already-running dev server still references.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  output: 'standalone',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
