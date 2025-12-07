import { test, expect } from "../fixtures/api.fixture";

/**
 * API Authentication Tests
 * Tests for API authentication and authorized requests
 * Uses custom API auth fixture for token management
 */

test.describe("API Authentication Tests", () => {
  test("[SMOKE] Login with valid credentials and get token", async ({
    apiAuth,
  }) => {
    // Arrange & Act
    const token = await apiAuth.login("practice", "SuperSecurePassword!");

    // Assert
    expect(token).toBeTruthy();
    expect(apiAuth.isAuthenticated()).toBe(true);
  });

  test("Make authenticated GET request with token", async ({ apiAuth }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");

    // Act
    const data = await apiAuth.getWithAuth("/api/users/profile");

    // Assert
    expect(data).toBeDefined();
    expect(apiAuth.getToken()).toBeTruthy();
  });

  test("Make authenticated POST request with token", async ({ apiAuth }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");
    const newData = { name: "Test User", email: "test@example.com" };

    // Act
    const response = await apiAuth.postWithAuth("/api/users", newData);

    // Assert
    expect(response).toBeDefined();
  });

  test("Make authenticated PUT request to update resource", async ({
    apiAuth,
  }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");
    const updateData = { name: "Updated Name" };

    // Act
    const response = await apiAuth.putWithAuth("/api/users/1", updateData);

    // Assert
    expect(response).toBeDefined();
  });

  test("Make authenticated DELETE request to remove resource", async ({
    apiAuth,
  }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");

    // Act
    const response = await apiAuth.deleteWithAuth("/api/users/1");

    // Assert
    expect(response).toBeDefined();
  });

  test("Refresh authentication token", async ({ apiAuth }) => {
    // Arrange
    const initialToken = await apiAuth.login(
      "practice",
      "SuperSecurePassword!"
    );

    // Act
    const refreshedToken = await apiAuth.refreshToken();

    // Assert
    expect(refreshedToken).toBeTruthy();
    expect(refreshedToken).not.toBe(initialToken);
    expect(apiAuth.isAuthenticated()).toBe(true);
  });

  test("Logout and clear authentication token", async ({ apiAuth }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");
    expect(apiAuth.isAuthenticated()).toBe(true);

    // Act
    await apiAuth.logout();

    // Assert
    expect(apiAuth.isAuthenticated()).toBe(false);
    expect(apiAuth.getToken()).toBe("");
  });

  test("Access raw APIUtils from authenticated client", async ({ apiAuth }) => {
    // Arrange
    await apiAuth.login("practice", "SuperSecurePassword!");

    // Act
    const apiUtils = apiAuth.getAPIUtils();

    // Assert
    expect(apiUtils).toBeDefined();
  });

  test("Set token manually without login", async ({ apiAuth }) => {
    // Arrange
    const customToken = "custom-jwt-token-xyz";

    // Act
    apiAuth.setToken(customToken);

    // Assert
    expect(apiAuth.getToken()).toBe(customToken);
    expect(apiAuth.isAuthenticated()).toBe(true);
  });

  test("[REGRESSION] Verify token persists across multiple requests", async ({
    apiAuth,
  }) => {
    // Arrange
    const token = await apiAuth.login("practice", "SuperSecurePassword!");

    // Act
    const firstRequest = await apiAuth.getWithAuth("/api/data");
    const secondRequest = await apiAuth.getWithAuth("/api/data");
    const thirdRequest = await apiAuth.getWithAuth("/api/data");

    // Assert
    expect(apiAuth.getToken()).toBe(token);
    expect(firstRequest).toBeDefined();
    expect(secondRequest).toBeDefined();
    expect(thirdRequest).toBeDefined();
  });
});
