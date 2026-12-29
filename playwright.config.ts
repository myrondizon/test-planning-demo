import { defineConfig, devices } from '@playwright/test';

export const STORAGE_STATE = 'playwright/.auth/user.json';

const signedIn = { storageState: STORAGE_STATE };

export default defineConfig({
  testDir: './playwright-tests/specs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Signs in once; the browser projects reuse the saved session.
    { name: 'setup', testDir: '.', testMatch: 'auth.setup.ts' },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], ...signedIn },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], ...signedIn },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], ...signedIn },
      dependencies: ['setup'],
    },
  ],
});
