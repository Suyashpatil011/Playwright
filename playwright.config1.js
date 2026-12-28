import { defineConfig, devices } from '@playwright/test';
import { truncate } from 'node:fs';

export default defineConfig({
  testDir: './tests',
  timeout: 40 * 1000,
  workers: 16,
  fullParallel: true,
  retries: 1,
  fullyParallel: true,

  expect: {
  
    timeout: 60000,
  },

  reporter: 'html',
  projects: [
    {
      name: 'chromium',
      use: {
        //...devices['iPhone 13 Pro'],
         browserName: 'chromium',
        //viewport: { width: 1440, height: 900 },
        //video: 'on',
        video: 'retain-on-failure',
      }
    },
    {
      name: 'firefoxbrowser',
      use: {
        browserName: 'firefox',
        viewport: { width: 720, height: 720 }
      }
    }
  ],
  use: {

    headless: false,
    screenshot: 'on-failure',
    trace: 'on',

  },
  launchOptions: {
    args: ['--start-maximized']
  }
});