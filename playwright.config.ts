import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright Configuration
 * Supports: Chrome, Firefox, WebKit
 * Features: Parallel execution, Retries, Screenshots/Videos on failure
 */
export default defineConfig({
  testDir: "./tests/specs",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4,
  reporter: [
    ["html", { outputFolder: "test-results/html-report" }],
    ["json", { outputFile: "test-results/results.json" }],
    ["junit", { outputFile: "test-results/junit.xml" }],
    ["allure-playwright", { outputFolder: "test-results/allure-results" }],
  ],
  use: {
    baseURL: process.env.BASE_URL || "https://practice.expandtesting.com",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
  webServer: undefined, // Configure if you have a local dev server
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
});
