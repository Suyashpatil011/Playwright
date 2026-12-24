import { defineConfig } from '@playwright/test';
import { truncate } from 'node:fs';

export default defineConfig({
  testDir: './tests',
   timeout: 40 * 1000,
    workers: 2,
    fullyParallel: true,

  expect: {
    timeout: 60000,
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: !!process.env.CI,
    screenshot: 'on',
    trace: 'on',
   
  },
    launchOptions: {
            args: ['--start-maximized']
        }
});