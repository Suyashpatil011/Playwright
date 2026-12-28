import { defineConfig } from '@playwright/test';
import { truncate } from 'node:fs';

export default defineConfig({
  testDir: './tests',
  globalSetup: './tests/utils/terminalProductSetup.js',
  forbidOnly: !!process.env.CI,
   timeout: 40 * 1000,
    workers: 2,
    fullyParallel: true,

  expect: {
    timeout: 60000,
  },

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright'],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],

  use: {
    browserName: 'chromium',
    headless: !!process.env.CI,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 900 }
  },
    launchOptions: {
            args: ['--start-maximized']
        }
});