import { defineConfig } from '@playwright/test';

/**
 * Playwright API test configuration.
 *
 * Environment variables (optional):
 *  - BASE_URL   (default: https://petstore.swagger.io)
 *  - API_KEY    (default: special-key)
 */

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://petstore.swagger.io',
    trace: 'retain-on-failure',
  },

  outputDir: 'test-results',
});
