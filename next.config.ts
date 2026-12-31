import type { NextConfig } from "next";

// `npm run dev` keeps its files in .next-dev, separate from the production build in .next,
// so building the site never breaks a dev server that is already running.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Hide the round "N" badge that Next.js shows in the corner while developing (it covers the page; visitors never see it).
  devIndicators: false,
  distDir: isDev ? ".next-dev" : ".next",
  // The Journeys page lives in src/app/journeys but is published at the SEO slug from the keyword sheet.
  async rewrites() {
    return [
      { source: "/best-time-to-visit-kerala", destination: "/journeys" },
      // The blog admin is its own app (see /admin). Its built files are served from /admin-app; every /admin address opens it.
      { source: "/admin/:path*", destination: "/admin-app/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/journeys", destination: "/best-time-to-visit-kerala", permanent: false },
      // The address used to be spelled "voisit"; keep old links working.
      { source: "/best-time-to-voisit-kerala", destination: "/best-time-to-visit-kerala", permanent: true },
    ];
  },
  // Lint the backend folder as well as src when building.
  eslint: { dirs: ["src", "backend"] },
  async headers() {
    const keepOut = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/admin/:path*", headers: keepOut },
      { source: "/admin-app/:path*", headers: keepOut },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  images: {
    // Serve modern formats; Next picks the best one each browser supports.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2560],
    qualities: [70, 75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
