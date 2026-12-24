import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4192"

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PORTFOLIO_BROWSER || undefined,
    reducedMotion: "reduce",
  },
  webServer: {
    command: "node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4192 --strictPort",
    url: baseURL,
    reuseExistingServer: false,
  },
})
