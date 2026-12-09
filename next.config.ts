import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The gallery became the shows page, where every photo now sits with its show.
  async redirects() {
    return [
      { source: "/gallery", destination: "/shows", permanent: true },
      // The music page is paused until there are real videos to show; not permanent, so it can come back.
      { source: "/music", destination: "/", permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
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
