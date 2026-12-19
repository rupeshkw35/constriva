import type { NextConfig } from "next";
import content from "./data/content.json";
const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: { root: process.cwd() },
  devIndicators: false,
  images: { unoptimized: true },
  rewrites() {
    return Object.entries(content.resort.routes).map(([source, destination]) => ({
      source,
      destination,
    }));
  },
};
export default nextConfig;
