import { test, expect } from "../fixtures/fixtures";

test.describe("@smoke E-Commerce Product Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/products");
  });

  test("should display product list", async ({ page }) => {
    // Verify products are loaded
    const productElements = await page
      .locator('[data-testid="product-item"]')
      .count();
    expect(productElements).toBeGreaterThan(0);
  });

  test("should filter products by category", async ({ page }) => {
    // Select category filter
    await page.selectOption('[data-testid="category-select"]', "electronics");

    // Wait for filter to apply
    await page.waitForLoadState("networkidle");

    // Verify filtered results
    const productElements = await page
      .locator('[data-testid="product-item"]')
      .count();
    expect(productElements).toBeGreaterThan(0);
  });

  test("should search for product", async ({ page }) => {
    // Type in search field
    await page.fill('[data-testid="search-input"]', "laptop");

    // Press enter
    await page.press('[data-testid="search-input"]', "Enter");

    // Wait for results
    await page.waitForLoadState("networkidle");

    // Verify search results
    const productTitle = await page.textContent(
      '[data-testid="product-title"]'
    );
    expect(productTitle).toContain("Laptop");
  });
});

test.describe("@regression Product Details Tests", () => {
  test("should display product details", async ({ page }) => {
    await page.goto("/products");

    // Click on first product
    await page.click('[data-testid="product-item"]:first-child');

    // Verify product details page
    const productName = await page.isVisible('[data-testid="product-name"]');
    expect(productName).toBeTruthy();

    const productPrice = await page.isVisible('[data-testid="product-price"]');
    expect(productPrice).toBeTruthy();

    const productDescription = await page.isVisible(
      '[data-testid="product-description"]'
    );
    expect(productDescription).toBeTruthy();
  });

  test("should add product to cart", async ({ page }) => {
    await page.goto("/products/1");

    // Click add to cart button
    await page.click('[data-testid="add-to-cart-btn"]');

    // Verify success message or cart update
    const successMessage = await page.isVisible(
      '[data-testid="success-message"]'
    );
    expect(successMessage).toBeTruthy();
  });
});
