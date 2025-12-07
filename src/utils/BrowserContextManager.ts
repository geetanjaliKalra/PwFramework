/**
 * Browser Context Manager
 * Manages browser context configuration and initialization
 */
import { BrowserContext, Browser } from "@playwright/test";

export class BrowserContextManager {
  /**
   * Create browser context with custom options
   */
  static async createContext(browser: Browser): Promise<BrowserContext> {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      locale: "en-US",
      timezoneId: "America/New_York",
      colorScheme: "light",
    });

    return context;
  }

  /**
   * Clear browser context storage
   */
  static async clearContext(context: BrowserContext): Promise<void> {
    await context.clearCookies();
    // Clear local storage and session storage
    await context.addInitScript(() => {
      window.localStorage.clear();
      window.sessionStorage.clear();
    });
  }

  /**
   * Add authentication cookies to context
   */
  static async addAuthCookies(
    context: BrowserContext,
    cookies: Array<{
      name: string;
      value: string;
      domain: string;
      path: string;
    }>
  ): Promise<void> {
    await context.addCookies(cookies);
  }

  /**
   * Close browser context
   */
  static async closeContext(context: BrowserContext): Promise<void> {
    await context.close();
  }
}

export default BrowserContextManager;
