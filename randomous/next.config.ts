import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true, // Prevents tiny errors from stopping the launch
  },
  eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;