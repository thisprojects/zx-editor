import { defineConfig } from '@playwright/test';

// Always runs Playwright's own Chromium, headless, so local runs and CI behave the same.
// One-time setup on a machine: `npx playwright install chromium`.
// @playwright/test is pinned to 1.60.0, as in the assembly trainers: newer releases no longer
// support macOS 13. Raise the pin when the development machine is upgraded.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3123',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1400, height: 1000 },
    trace: 'retain-on-failure',
  },
  // test the production build, not the dev server
  webServer: {
    command: 'npm run build && npm run start -- --port 3123',
    url: 'http://localhost:3123',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
