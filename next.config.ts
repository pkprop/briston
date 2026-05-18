import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
  experimental: { optimizeCss: true },
  devIndicators: {
    position: 'bottom-right',
  },

};

export default nextConfig;
