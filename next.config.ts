import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Fewer odd barrel-import chunks (can avoid "__webpack_modules__[id] is not a function" after bad cache)
    optimizePackageImports: ["@heroicons/react"],
  },
};

export default nextConfig;
