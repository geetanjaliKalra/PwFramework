/**
 * Validations Helper
 * Common validation methods
 */

export class Validations {
  /**
   * Validate if text contains substring
   */
  static validateTextContains(text: string, substring: string): boolean {
    return text.includes(substring);
  }

  /**
   * Validate if text equals expected value
   */
  static validateTextEquals(text: string, expectedText: string): boolean {
    return text.trim() === expectedText.trim();
  }

  /**
   * Validate URL contains expected path
   */
  static validateURLContains(url: string, path: string): boolean {
    return url.includes(path);
  }

  /**
   * Validate email format
   */
  static validateEmailFormat(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate if string is not empty
   */
  static validateNotEmpty(text: string): boolean {
    return text.trim().length > 0;
  }
}

export default Validations;
