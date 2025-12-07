import { test, expect } from "../fixtures/fixtures";

test.describe("@smoke Components Tests", () => {
  test.beforeEach(async ({ componentsPage }) => {
    // Navigate to components page before each test
    await componentsPage.navigateToComponentsPage();
  });

  test("should click button successfully", async ({ componentsPage }) => {
    // Act
    await componentsPage.clickButton();

    // Assert - Button should still exist after click
    const isButtonVisible = await componentsPage.isVisible(
      componentsPage.buttonElement
    );
    expect(isButtonVisible).toBeTruthy();
  });

  test("should fill input field with text", async ({ componentsPage }) => {
    // Arrange
    const testText = "Test Input Value";

    // Act
    await componentsPage.fillInputField(testText);

    // Assert
    const inputValue = await componentsPage.getInputFieldValue();
    expect(inputValue).toBe(testText);
  });

  test("should check and uncheck checkbox", async ({ componentsPage }) => {
    // Act - Check checkbox
    await componentsPage.checkCheckbox();

    // Assert
    let isChecked = await componentsPage.isCheckboxChecked();
    expect(isChecked).toBeTruthy();

    // Act - Uncheck checkbox
    await componentsPage.uncheckCheckbox();

    // Assert
    isChecked = await componentsPage.isCheckboxChecked();
    expect(isChecked).toBeFalsy();
  });

  test("should select radio button", async ({ componentsPage }) => {
    // Act
    await componentsPage.selectRadioButton();

    // Assert
    const isSelected = await componentsPage.page.isChecked(
      componentsPage.radioButton
    );
    expect(isSelected).toBeTruthy();
  });

  test("should select option from dropdown", async ({ componentsPage }) => {
    // Arrange
    const optionValue = "option1";

    // Act
    await componentsPage.selectDropdownOption(optionValue);

    // Assert
    const selectedValue = await componentsPage.page.inputValue(
      componentsPage.dropdownSelect
    );
    expect(selectedValue).toBe(optionValue);
  });
});

test.describe("@regression Components Interaction Tests", () => {
  test.beforeEach(async ({ componentsPage }) => {
    await componentsPage.navigateToComponentsPage();
  });

  test("should fill textarea with multiline text", async ({
    componentsPage,
  }) => {
    // Arrange
    const multilineText = "Line 1\nLine 2\nLine 3";

    // Act
    await componentsPage.fillTextarea(multilineText);

    // Assert
    const textareaValue = await componentsPage.page.inputValue(
      componentsPage.textareaElement
    );
    expect(textareaValue).toContain("Line 1");
    expect(textareaValue).toContain("Line 2");
    expect(textareaValue).toContain("Line 3");
  });

  test("should clear input field", async ({ componentsPage }) => {
    // Arrange
    const testText = "Test Text";
    await componentsPage.fillInputField(testText);

    // Act
    await componentsPage.fillInputField("");

    // Assert
    const inputValue = await componentsPage.getInputFieldValue();
    expect(inputValue).toBe("");
  });

  test("should handle rapid clicks on button", async ({ componentsPage }) => {
    // Act
    for (let i = 0; i < 5; i++) {
      await componentsPage.clickButton();
    }

    // Assert - Button should still be visible
    const isButtonVisible = await componentsPage.isVisible(
      componentsPage.buttonElement
    );
    expect(isButtonVisible).toBeTruthy();
  });
});
