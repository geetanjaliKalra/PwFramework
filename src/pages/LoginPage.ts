import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";

/**
 * Login Page Object
 * Handles login functionality
 */
export class LoginPage extends BasePage {
  // Locators
  readonly usernameInput = 'input[id="username"]';
  readonly passwordInput = 'input[id="password"]';
  readonly loginButton = 'button[id="login"]';
  readonly errorMessage = 'div[class="alert alert-danger"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.goto("/login");
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    // Wait for navigation to complete
    await this.page.waitForNavigation({ waitUntil: "networkidle" });
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  /**
   * Get error message text
   */
  async getErrorMessageText(): Promise<string> {
    return await this.getText(this.errorMessage);
  }
}
