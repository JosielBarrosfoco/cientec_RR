import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";

// Detecta se está rodando no Vercel
const isVercel = process.env.VERCEL === "1" || process.env.VERCEL_ENV;

export default defineConfig({
  plugins: [
    react(),
    // Apenas adiciona o plugin do Cloudflare se não estiver no Vercel
    ...(isVercel ? [] : [cloudflare()]),
  ],
  build: {
    chunkSizeWarningLimit: 5000,
    outDir: "dist",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
