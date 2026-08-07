import { defineConfig, devices } from '@playwright/test'

// E2E smoke + functionality suite. Runs against the production build
// (`next start`) so it mirrors what deploys. The frontend falls back to static
// data when Strapi is unreachable, so these tests exercise the full UI without
// requiring the backend to be up.
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // 2 workers: localStorage-backed cart/wishlist tests get starved for CPU under
  // heavier parallelism (4+ headless Chromium + the Next server saturate the box),
  // which flakes hydration timing. 2 keeps the run fast and stable.
  workers: 2,
  // A single automatic retry absorbs any residual timing flake in CI.
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3100',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run start -- -p 3100',
    url: 'http://localhost:3100',
    timeout: 120_000,
    reuseExistingServer: true,
  },
})
