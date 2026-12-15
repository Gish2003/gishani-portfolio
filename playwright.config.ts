import { defineConfig } from '@playwright/test';

// Tests run against the built site: run `npm run build` first.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:4321/gishani-portfolio/' },
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321/gishani-portfolio/',
    reuseExistingServer: !process.env.CI,
  },
});
