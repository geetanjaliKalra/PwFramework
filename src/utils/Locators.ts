/**
 * Locators Helper
 * Centralized locator management
 */

export class Locators {
  // Authentication locators
  static readonly AUTH = {
    USERNAME_INPUT: 'input[id="username"]',
    PASSWORD_INPUT: 'input[id="password"]',
    LOGIN_BUTTON: 'button[id="login"]',
    LOGOUT_BUTTON: 'button:has-text("Logout")',
    ERROR_MESSAGE: 'div[class="alert alert-danger"]',
    SUCCESS_MESSAGE: 'div[class="alert alert-success"]',
  };

  // Navigation locators
  static readonly NAV = {
    HEADER: "header",
    SIDEBAR: 'aside[class="sidebar"]',
    MENU_TOGGLE: 'button[id="menu-toggle"]',
    USER_PROFILE: 'div[class="user-profile"]',
    PROFILE_ICON: 'img[alt="Profile"]',
  };

  // Product locators
  static readonly PRODUCTS = {
    PRODUCT_LIST: '[data-testid="product-list"]',
    PRODUCT_ITEM: '[data-testid="product-item"]',
    PRODUCT_NAME: '[data-testid="product-name"]',
    PRODUCT_PRICE: '[data-testid="product-price"]',
    PRODUCT_DESCRIPTION: '[data-testid="product-description"]',
    ADD_TO_CART_BTN: '[data-testid="add-to-cart-btn"]',
    CATEGORY_SELECT: '[data-testid="category-select"]',
    SEARCH_INPUT: '[data-testid="search-input"]',
  };

  // Form locators
  static readonly FORMS = {
    INPUT_FIELD: 'input[type="text"]',
    EMAIL_FIELD: 'input[type="email"]',
    PASSWORD_FIELD: 'input[type="password"]',
    CHECKBOX: 'input[type="checkbox"]',
    RADIO_BUTTON: 'input[type="radio"]',
    TEXTAREA: "textarea",
    SUBMIT_BUTTON: 'button[type="submit"]',
    CANCEL_BUTTON: 'button[type="cancel"]',
  };

  // Table locators
  static readonly TABLE = {
    TABLE: "table",
    TABLE_HEADER: "thead",
    TABLE_BODY: "tbody",
    TABLE_ROW: "tr",
    TABLE_CELL: "td",
    SORT_BUTTON: 'th[role="columnheader"]',
  };

  // Modal/Dialog locators
  static readonly MODAL = {
    MODAL: '[role="dialog"]',
    MODAL_HEADER: '[role="dialog"] .modal-header',
    MODAL_BODY: '[role="dialog"] .modal-body',
    MODAL_FOOTER: '[role="dialog"] .modal-footer',
    CLOSE_BUTTON: '[role="dialog"] .close',
    CONFIRM_BUTTON: '[role="dialog"] button.confirm',
    CANCEL_BUTTON: '[role="dialog"] button.cancel',
  };

  // Common locators
  static readonly COMMON = {
    SPINNER: '[class*="spinner"]',
    LOADING: '[class*="loading"]',
    PAGE_TITLE: "h1, h2",
    LINK: "a",
    BUTTON: "button",
  };

  /**
   * Get dynamic locator with parameter
   */
  static getDynamicLocator(template: string, param: string): string {
    return template.replace("{}", param);
  }

  /**
   * Get row by index
   */
  static getTableRowByIndex(index: number): string {
    return `${this.TABLE.TABLE_ROW}:nth-child(${index})`;
  }

  /**
   * Get button by text
   */
  static getButtonByText(text: string): string {
    return `button:has-text("${text}")`;
  }

  /**
   * Get link by text
   */
  static getLinkByText(text: string): string {
    return `a:has-text("${text}")`;
  }

  /**
   * Get element by data-testid
   */
  static getElementByTestId(testId: string): string {
    return `[data-testid="${testId}"]`;
  }

  /**
   * Get element by text
   */
  static getElementByText(text: string): string {
    return `//*[contains(text(), '${text}')]`;
  }
}

export default Locators;
