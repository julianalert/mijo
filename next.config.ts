import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Deux layouts racine ((playful) et (v1)) : la 404 est définie une fois
    // dans app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
