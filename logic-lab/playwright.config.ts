import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 150_000,
  expect: { timeout: 8_000 },
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4189',
    viewport: { width: 1440, height: 900 },
    channel: 'chrome',
  },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4189',
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
