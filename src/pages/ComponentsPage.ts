import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";

/**
 * Components Page Object
 * Handles components/UI elements testing
 */
export class ComponentsPage extends BasePage {
  // Locators
  readonly pageTitle = 'h1:has-text("Components")';
  readonly buttonElement = 'button[id="button"]';
  readonly inputField = 'input[id="input"]';
  readonly checkboxElement = 'input[type="checkbox"]';
  readonly radioButton = 'input[type="radio"]';
  readonly dropdownSelect = 'select[id="select"]';
  readonly textareaElement = 'textarea[id="textarea"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to components page
   */
  async navigateToComponentsPage(): Promise<void> {
    await this.goto("/components");
  }

  /**
   * Click on button
   */
  async clickButton(): Promise<void> {
    await this.click(this.buttonElement);
  }

  /**
   * Fill input field
   */
  async fillInputField(text: string): Promise<void> {
    await this.fill(this.inputField, text);
  }

  /**
   * Get input field value
   */
  async getInputFieldValue(): Promise<string> {
    return await this.page.inputValue(this.inputField);
  }

  /**
   * Check checkbox
   */
  async checkCheckbox(): Promise<void> {
    await this.page.check(this.checkboxElement);
  }

  /**
   * Uncheck checkbox
   */
  async uncheckCheckbox(): Promise<void> {
    await this.page.uncheck(this.checkboxElement);
  }

  /**
   * Is checkbox checked
   */
  async isCheckboxChecked(): Promise<boolean> {
    return await this.page.isChecked(this.checkboxElement);
  }

  /**
   * Select radio button
   */
  async selectRadioButton(): Promise<void> {
    await this.page.check(this.radioButton);
  }

  /**
   * Select option from dropdown
   */
  async selectDropdownOption(value: string): Promise<void> {
    await this.page.selectOption(this.dropdownSelect, value);
  }

  /**
   * Fill textarea
   */
  async fillTextarea(text: string): Promise<void> {
    await this.fill(this.textareaElement, text);
  }
}
