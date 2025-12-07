import { test, expect } from "../fixtures/fixtures";
import testData from "../testdata/testdata";

test.describe("@smoke Dashboard Tests", () => {
  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    // Navigate to login page and login before each test
    await loginPage.navigateToLoginPage();
    const { username, password } = testData.validCredentials;
    await loginPage.login(username, password);

    // Verify we are on the dashboard
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test("should verify user is logged in on dashboard", async ({
    dashboardPage,
  }) => {
    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test("should display welcome message on dashboard", async ({
    dashboardPage,
  }) => {
    // Act
    const welcomeMessage = await dashboardPage.getWelcomeMessage();

    // Assert
    expect(welcomeMessage.length).toBeGreaterThan(0);
  });

  test("should be able to logout from dashboard", async ({
    loginPage,
    dashboardPage,
    page,
  }) => {
    // Act
    await dashboardPage.clickLogoutButton();

    // Assert - Should navigate back to login page
    const currentURL = await dashboardPage.getCurrentURL();
    expect(currentURL).toContain("/login");
  });

  test("should display profile icon on dashboard", async ({
    dashboardPage,
  }) => {
    // Assert
    const isProfileIconVisible = await dashboardPage.isVisible(
      dashboardPage.profileIcon
    );
    expect(isProfileIconVisible).toBeTruthy();
  });
});

test.describe("@regression Dashboard Navigation Tests", () => {
  test("should navigate to dashboard URL directly", async ({
    dashboardPage,
  }) => {
    // Act
    await dashboardPage.navigateToDashboard();

    // Assert
    const currentURL = await dashboardPage.getCurrentURL();
    expect(currentURL).toContain("/dashboard");
  });

  test("should reload dashboard page successfully", async ({
    loginPage,
    dashboardPage,
  }) => {
    // Arrange - Login first
    await loginPage.navigateToLoginPage();
    const { username, password } = testData.validCredentials;
    await loginPage.login(username, password);

    // Act
    await dashboardPage.reloadPage();

    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });
});
