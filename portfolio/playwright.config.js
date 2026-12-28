import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4192"

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 45000,
  expect: { timeout: 8000 },
  use: {
    baseURL,
    channel: process.env.PORTFOLIO_BROWSER || undefined,
    reducedMotion: "reduce",
  },
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4192",
    url: baseURL,
    reuseExistingServer: false,
  },
})
