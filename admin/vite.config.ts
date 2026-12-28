import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The built admin lands in ../public/admin-app. The website serves it at /admin (see next.config.ts).
export default defineConfig({
  base: "/admin-app/",
  plugins: [react()],
  build: { outDir: "../public/admin-app", emptyOutDir: true, sourcemap: false },
  server: {
    port: 5173,
    // While developing the admin on its own, API calls and photos go to the website's dev server.
    proxy: { "/api": "http://localhost:3000", "/media": "http://localhost:3000" },
    fs: { allow: [".."] },
  },
});
