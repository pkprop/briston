import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  output: 'export',
  images: { unoptimized: true },
  experimental: { optimizeCss: true },
  devIndicators: {
    position: 'bottom-right',
  },

};



export default nextConfig;
