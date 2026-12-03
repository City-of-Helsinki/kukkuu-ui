import fs from 'node:fs';

import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

if (fs.existsSync('.env.test.local')) {
  dotenv.config({ path: '.env.test.local' });
}
dotenv.config({ path: '.env.test' });

const baseURL = process.env.BROWSER_TESTS_ENV_URL;

if (!baseURL) {
  throw new Error('BROWSER_TESTS_ENV_URL is required for Playwright runs.');
}

export default defineConfig({
  testDir: 'e2e/tests',
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  outputDir: 'report/test-results',
  reporter: [
    ['list'],
    ['junit', { outputFile: 'report/e2e-junit-results.xml' }],
    ['html', { open: 'never', outputFolder: 'report/html' }],
  ],
  expect: {
    timeout: 15_000,
  },
  use: {
    baseURL,
    ignoreHTTPSErrors: true,
    locale: 'fi-FI',
    timezoneId: 'Europe/Helsinki',
    viewport: { width: 1920, height: 1080 },
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: { mode: 'only-on-failure', fullPage: true },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ['--disable-features=LocalNetworkAccessChecks'],
        },
      },
    },
  ],
});
