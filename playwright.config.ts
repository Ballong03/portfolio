import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  reporter: 'list',
  use: { baseURL: 'http://localhost:4300' },
  webServer: {
    command: 'npx http-server dist/portfolio/browser -p 4300 -s -c-1',
    url: 'http://localhost:4300',
    reuseExistingServer: false,
  },
});
