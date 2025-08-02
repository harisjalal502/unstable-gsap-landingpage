import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    useCache: true,
    viewTransition: true,
  },
};

export default nextConfig;
