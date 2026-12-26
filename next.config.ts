import type { NextConfig } from "next";

// `npm run dev` keeps its files in .next-dev, separate from the production build in .next,
// so building the site never breaks a dev server that is already running.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  distDir: isDev ? ".next-dev" : ".next",
  // The Journeys page lives in src/app/journeys but is published at the SEO slug from the keyword sheet.
  async rewrites() {
    return [{ source: "/best-time-to-voisit-kerala", destination: "/journeys" }];
  },
  async redirects() {
    return [{ source: "/journeys", destination: "/best-time-to-voisit-kerala", permanent: false }];
  },
  images: {
    // Serve modern formats; Next picks the best one each browser supports.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2560],
    qualities: [70, 75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Blog photos uploaded in Sanity are served from Sanity's image CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
