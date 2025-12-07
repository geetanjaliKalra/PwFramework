import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";

/**
 * Dashboard Page Object
 * Handles dashboard functionality
 */
export class DashboardPage extends BasePage {
  // Locators
  readonly pageTitle = 'h1:has-text("Dashboard")';
  readonly logoutButton = 'button:has-text("Logout")';
  readonly welcomeMessage = 'div[class="welcome-msg"]';
  readonly profileIcon = 'img[alt="Profile"]';
  readonly userMenu = 'div[class="user-menu"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to dashboard
   */
  async navigateToDashboard(): Promise<void> {
    await this.goto("/dashboard");
  }

  /**
   * Check if user is logged in (page title visible)
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.isVisible(this.pageTitle);
  }

  /**
   * Get welcome message
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * Click on profile icon
   */
  async clickProfileIcon(): Promise<void> {
    await this.click(this.profileIcon);
  }

  /**
   * Click logout button
   */
  async clickLogoutButton(): Promise<void> {
    await this.click(this.logoutButton);
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    await this.clickLogoutButton();
    await this.page.waitForNavigation({ waitUntil: "networkidle" });
  }
}
