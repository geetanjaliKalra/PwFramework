/**
 * Assertions Helper
 * Common assertion methods
 */
import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class Assertions {
  /**
   * Assert element is visible
   */
  static async assertElementVisible(
    page: Page,
    selector: string
  ): Promise<void> {
    expect(await page.isVisible(selector)).toBeTruthy();
  }

  /**
   * Assert element is hidden
   */
  static async assertElementHidden(
    page: Page,
    selector: string
  ): Promise<void> {
    expect(await page.isVisible(selector)).toBeFalsy();
  }

  /**
   * Assert element contains text
   */
  static async assertElementContainsText(
    page: Page,
    selector: string,
    text: string
  ): Promise<void> {
    const content = await page.textContent(selector);
    expect(content).toContain(text);
  }

  /**
   * Assert page title
   */
  static async assertPageTitle(
    page: Page,
    expectedTitle: string
  ): Promise<void> {
    expect(await page.title()).toBe(expectedTitle);
  }

  /**
   * Assert current URL
   */
  static async assertCurrentURL(
    page: Page,
    expectedURL: string
  ): Promise<void> {
    expect(page.url()).toContain(expectedURL);
  }

  /**
   * Assert element count
   */
  static async assertElementCount(
    page: Page,
    selector: string,
    expectedCount: number
  ): Promise<void> {
    const elements = await page.locator(selector).count();
    expect(elements).toBe(expectedCount);
  }

  /**
   * Assert element has attribute
   */
  static async assertElementHasAttribute(
    page: Page,
    selector: string,
    attributeName: string,
    attributeValue: string
  ): Promise<void> {
    const attribute = await page.getAttribute(selector, attributeName);
    expect(attribute).toBe(attributeValue);
  }
}

export default Assertions;
