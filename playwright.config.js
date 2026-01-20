const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  runner: 'agent',
  testDir: './',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
    slowMo: process.env.DEBUG ? 500 : 0,
  },

  webServer: undefined,

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchArgs: process.env.DEBUG ? ['--disable-blink-features=AutomationControlled'] : [],
      },
    },
  ],
});
