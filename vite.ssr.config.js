import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Build auxiliar: gera o módulo que scripts/prerender.js usa para escrever o HTML da página.
export default defineConfig({
  plugins: [react()],
  build: {
    ssr: "src/react-app/entry-server.tsx",
    outDir: "node_modules/.prerender",
    emptyOutDir: true,
    copyPublicDir: false,
  },
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
});
