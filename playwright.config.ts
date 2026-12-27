import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:4321', browserName: 'chromium', headless: true, launchOptions: { executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] } },
  webServer: { command: 'pnpm preview --host 127.0.0.1', port: 4321, reuseExistingServer: !process.env.CI },
});
