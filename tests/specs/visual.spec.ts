import { test, expect } from "../fixtures/fixtures";

test.describe("@smoke Visual Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should have correct page layout", async ({ page }) => {
    // Verify page is loaded
    const isVisible = await page.isVisible("body");
    expect(isVisible).toBeTruthy();
  });

  test("should take screenshot for visual comparison", async ({ page }) => {
    // Take screenshot for visual regression testing
    await expect(page).toHaveScreenshot("homepage.png");
  });

  test("should verify header is visible", async ({ page }) => {
    const header = await page.isVisible("header");
    expect(header).toBeTruthy();
  });

  test("should verify footer is visible", async ({ page }) => {
    const footer = await page.isVisible("footer");
    expect(footer).toBeTruthy();
  });
});

test.describe("@regression Visual Regression Tests", () => {
  test("should match layout snapshot", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveScreenshot("full-page-layout.png");
  });

  test("should verify responsive layout", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await expect(page).toHaveScreenshot("tablet-layout.png");
  });

  test("should verify mobile layout", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await expect(page).toHaveScreenshot("mobile-layout.png");
  });
});
