import { test as base } from "@playwright/test";
import { APIUtils } from "../utils/APIUtils";

/**
 * API Auth Fixture
 * Provides authenticated API client for test automation
 * Handles token management and request authentication
 */

type APIAuthFixture = {
  apiAuth: APIAuthClient;
};

class APIAuthClient {
  private apiUtils: APIUtils;
  private token: string = "";
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.apiUtils = new APIUtils(baseURL);
  }

  /**
   * Login and get authentication token
   */
  async login(username: string, password: string): Promise<string> {
    try {
      const response = await this.apiUtils.post("/api/auth/login", {
        username,
        password,
      });

      if (response && typeof response === "object" && "token" in response) {
        this.token = response.token as string;
        return this.token;
      }
      throw new Error("No token received from login response");
    } catch (error) {
      throw new Error(`Login failed: ${error}`);
    }
  }

  /**
   * Get current authentication token
   */
  getToken(): string {
    return this.token;
  }

  /**
   * Set authentication token manually
   */
  setToken(token: string): void {
    this.token = token;
  }

  /**
   * Make authenticated GET request
   */
  async getWithAuth(endpoint: string): Promise<any> {
    return this.apiUtils.get(endpoint, {
      Authorization: `Bearer ${this.token}`,
    });
  }

  /**
   * Make authenticated POST request
   */
  async postWithAuth(endpoint: string, body: any): Promise<any> {
    return this.apiUtils.post(endpoint, body, {
      Authorization: `Bearer ${this.token}`,
    });
  }

  /**
   * Make authenticated PUT request
   */
  async putWithAuth(endpoint: string, body: any): Promise<any> {
    return this.apiUtils.put(endpoint, body, {
      Authorization: `Bearer ${this.token}`,
    });
  }

  /**
   * Make authenticated DELETE request
   */
  async deleteWithAuth(endpoint: string): Promise<any> {
    return this.apiUtils.delete(endpoint, {
      Authorization: `Bearer ${this.token}`,
    });
  }

  /**
   * Refresh authentication token
   */
  async refreshToken(): Promise<string> {
    try {
      const response = await this.apiUtils.post("/api/auth/refresh", {
        token: this.token,
      });

      if (response && typeof response === "object" && "token" in response) {
        this.token = response.token as string;
        return this.token;
      }
      throw new Error("Failed to refresh token");
    } catch (error) {
      throw new Error(`Token refresh failed: ${error}`);
    }
  }

  /**
   * Logout and clear token
   */
  async logout(): Promise<void> {
    try {
      await this.apiUtils.post(
        "/api/auth/logout",
        {},
        {
          Authorization: `Bearer ${this.token}`,
        }
      );
      this.token = "";
    } catch (error) {
      throw new Error(`Logout failed: ${error}`);
    }
  }

  /**
   * Check if authenticated
   */
  isAuthenticated(): boolean {
    return this.token.length > 0;
  }

  /**
   * Get raw API Utils instance for custom requests
   */
  getAPIUtils(): APIUtils {
    return this.apiUtils;
  }
}

/**
 * API Auth Fixture Definition
 * Provides authenticated API client to tests
 *
 * Usage:
 * test('API test with auth', async ({ apiAuth }) => {
 *   await apiAuth.login('user', 'pass');
 *   const data = await apiAuth.getWithAuth('/api/data');
 *   expect(data).toBeDefined();
 * });
 */
export const test = base.extend<APIAuthFixture>({
  apiAuth: async ({}, use) => {
    const baseURL = process.env.API_BASE_URL || "https://api.example.com";
    const apiAuth = new APIAuthClient(baseURL);

    // Setup - runs before test
    console.log("🔐 API Auth fixture initialized");

    // Provide to test
    await use(apiAuth);

    // Cleanup - runs after test
    if (apiAuth.isAuthenticated()) {
      try {
        await apiAuth.logout();
        console.log("🔐 API Auth session closed");
      } catch (error) {
        console.log("⚠️ Error during logout:", error);
      }
    }
  },
});

export { expect } from "@playwright/test";
