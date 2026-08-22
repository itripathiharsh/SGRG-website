import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Static export — generates a plain out/ folder deployable on any host
  // (cPanel, shared hosting, Apache, Nginx, CDN) with no Node.js required.
  output: "export",

  // next/image optimisation requires a Node.js server; disable it for static.
  // Images are still lazy-loaded and sized correctly — just served as-is.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
