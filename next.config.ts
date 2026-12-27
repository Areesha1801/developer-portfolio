import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js writes this value into the pages while building, so the footer shows the build year.
  // Calling new Date() inside a page would stop the build, because pages are made ahead of time.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
