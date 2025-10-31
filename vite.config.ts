import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
      },
      injectRegister: "auto",
      manifest: {
        name: "LitePOS Website",
        short_name: "LitePOS",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#1b8f5a",
        icons: [
          { "src": "/apple-touch-icon.png", "sizes": "180x180", "type": "image/png" },
          { "src": "/favicon.ico", "sizes": "48x48 32x32 16x16", "type": "image/x-icon" }
        ]
      }
    })
  ],
  build: { outDir: "dist" }
});
