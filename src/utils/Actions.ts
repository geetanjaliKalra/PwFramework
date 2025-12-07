/**
 * Actions Helper
 * Common user action methods
 */
import { Page } from "@playwright/test";

export class Actions {
  /**
   * Hover over element
   */
  static async hoverElement(page: Page, selector: string): Promise<void> {
    await page.hover(selector);
  }

  /**
   * Drag and drop
   */
  static async dragAndDrop(
    page: Page,
    fromSelector: string,
    toSelector: string
  ): Promise<void> {
    await page.dragAndDrop(fromSelector, toSelector);
  }

  /**
   * Select from dropdown by value
   */
  static async selectFromDropdown(
    page: Page,
    selector: string,
    value: string
  ): Promise<void> {
    await page.selectOption(selector, value);
  }

  /**
   * Select from dropdown by label
   */
  static async selectFromDropdownByLabel(
    page: Page,
    selector: string,
    label: string
  ): Promise<void> {
    const option = await page.$(`${selector} >> text=${label}`);
    if (option) {
      await option.click();
    }
  }

  /**
   * Upload file
   */
  static async uploadFile(
    page: Page,
    selector: string,
    filePath: string
  ): Promise<void> {
    await page.locator(selector).setInputFiles(filePath);
  }

  /**
   * Double click element
   */
  static async doubleClick(page: Page, selector: string): Promise<void> {
    await page.dblclick(selector);
  }

  /**
   * Right click element
   */
  static async rightClick(page: Page, selector: string): Promise<void> {
    await page.click(selector, { button: "right" });
  }

  /**
   * Triple click to select all text
   */
  static async tripleClick(page: Page, selector: string): Promise<void> {
    await page.click(selector, { clickCount: 3 });
  }

  /**
   * Clear field using keyboard
   */
  static async clearFieldWithKeyboard(
    page: Page,
    selector: string
  ): Promise<void> {
    await page.focus(selector);
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Backspace");
  }

  /**
   * Press key combination
   */
  static async pressKeyCombo(page: Page, keys: string): Promise<void> {
    await page.keyboard.press(keys);
  }

  /**
   * Scroll to element
   */
  static async scrollToElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Scroll page
   */
  static async scrollPage(
    page: Page,
    direction: "up" | "down",
    times: number = 1
  ): Promise<void> {
    for (let i = 0; i < times; i++) {
      if (direction === "down") {
        await page.keyboard.press("PageDown");
      } else {
        await page.keyboard.press("PageUp");
      }
    }
  }
}

export default Actions;
