import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["*.e2b.app"],
  /* config options here */
  reactStrictMode: false,
};

export default nextConfig;
