import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow serving large static frame assets
  images: {
    unoptimized: false,
    // Increase timeout for large static folders
  },
  // Follow symlinks/junctions in public folder
  experimental: {
    // @ts-ignore - follows junctions on Windows
  },
};

export default nextConfig;
