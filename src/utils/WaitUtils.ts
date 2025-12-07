/**
 * Wait Utils
 * Helper methods for waits and delays
 */
import { Page } from "@playwright/test";

export class WaitUtils {
  /**
   * Wait for specific duration in milliseconds
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Wait for element to be present in DOM
   */
  static async waitForElementPresent(
    page: Page,
    selector: string,
    timeout = 5000
  ): Promise<void> {
    await page.waitForSelector(selector, { timeout });
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForElementHidden(
    page: Page,
    selector: string,
    timeout = 5000
  ): Promise<void> {
    await page.waitForSelector(selector, { state: "hidden", timeout });
  }

  /**
   * Wait for element to be visible
   */
  static async waitForElementVisible(
    page: Page,
    selector: string,
    timeout = 5000
  ): Promise<void> {
    await page.waitForSelector(selector, { state: "visible", timeout });
  }

  /**
   * Wait for navigation
   */
  static async waitForNavigation(page: Page, timeout = 5000): Promise<void> {
    await page.waitForNavigation({ timeout });
  }

  /**
   * Wait for URL to contain text
   */
  static async waitForURLContains(
    page: Page,
    urlPart: string,
    timeout = 5000
  ): Promise<void> {
    await page.waitForURL(`**/*${urlPart}*`, { timeout });
  }

  /**
   * Wait for function condition
   */
  static async waitForCondition(
    condition: () => Promise<boolean>,
    timeout = 5000,
    interval = 500
  ): Promise<void> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return;
      }
      await this.sleep(interval);
    }
    throw new Error("Condition not met within timeout");
  }

  /**
   * Wait for all requests to complete (network idle)
   */
  static async waitForNetworkIdle(page: Page, timeout = 5000): Promise<void> {
    await page.waitForLoadState("networkidle", { timeout });
  }

  /**
   * Wait for page to load completely
   */
  static async waitForPageLoad(page: Page, timeout = 5000): Promise<void> {
    await page.waitForLoadState("load", { timeout });
  }
}

export default WaitUtils;
