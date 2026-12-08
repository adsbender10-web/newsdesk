import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
