import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static site into out/ for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is the repo sub-path, e.g. "/bhromonhat".
const pages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: !pages,
  partialPrefetching: !pages,
  ...(pages && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
  }),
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
