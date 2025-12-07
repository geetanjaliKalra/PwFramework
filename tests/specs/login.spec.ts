import { test, expect } from "../fixtures/fixtures";
import testData from "../testdata/testdata";

test.describe("@smoke Login Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page before each test
    await loginPage.navigateToLoginPage();
  });

  test("should successfully login with valid credentials", async ({
    loginPage,
    dashboardPage,
  }) => {
    // Arrange
    const { username, password } = testData.validCredentials;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test("should display error with invalid credentials", async ({
    loginPage,
  }) => {
    // Arrange
    const { username, password } = testData.invalidCredentials;

    // Act
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test("should display error with empty username", async ({ loginPage }) => {
    // Arrange
    const { password } = testData.validCredentials;

    // Act
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test("should display error with empty password", async ({ loginPage }) => {
    // Arrange
    const { username } = testData.validCredentials;

    // Act
    await loginPage.enterUsername(username);
    await loginPage.clickLoginButton();

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });
});

test.describe("@regression Login Validation Tests", () => {
  test("should validate username field accepts special characters", async ({
    loginPage,
  }) => {
    // Arrange
    const specialUsername = "user@!#$%";

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.enterUsername(specialUsername);

    // Assert
    const inputValue = await loginPage.page.inputValue(loginPage.usernameInput);
    expect(inputValue).toBe(specialUsername);
  });

  test("should remember login page title", async ({ loginPage }) => {
    // Act
    await loginPage.navigateToLoginPage();
    const pageTitle = await loginPage.getPageTitle();

    // Assert
    expect(pageTitle).toContain("Login");
  });
});
