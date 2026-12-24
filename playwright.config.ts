import { defineConfig, devices } from "@playwright/test";

// Testa a pasta dist: rode "npm run build:vercel" antes de "npm run test:e2e".
// BASE_URL permite apontar para um preview da Vercel ou para a produção.
const baseURL = process.env.BASE_URL || "http://localhost:4173";
const executablePath = process.env.CHROME_PATH || undefined;

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  use: { baseURL, locale: "pt-BR", launchOptions: { executablePath } },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "node scripts/serve-dist.js", url: "http://localhost:4173", reuseExistingServer: true },
});
