import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for GitHub Pages (project site → sub-path /cx-network) */
  output: "export",
  basePath: "/cx-network",
  trailingSlash: true,
  /* Static export is incompatible with these two (Next 16 docs) */
  cacheComponents: false,
  partialPrefetching: false,
  /* Build-time public base path for manually-referenced assets */
  env: {
    NEXT_PUBLIC_BASE_PATH: "/cx-network",
  },
  images: {
    unoptimized: true,
  },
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
