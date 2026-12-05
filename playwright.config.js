// Playwright E2E config. Tests live in e2e/ and read admin credentials from
// backend/.env (the same source the seed uses) so they exercise the real account.
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: [
    { command: 'npm --prefix backend run dev', url: 'http://localhost:4000/api/health', reuseExistingServer: true, timeout: 30_000 },
    { command: 'npm --prefix frontend run dev', url: 'http://localhost:5173', reuseExistingServer: true, timeout: 30_000 },
  ],
})
