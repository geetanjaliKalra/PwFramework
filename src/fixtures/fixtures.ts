import { test as base, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ComponentsPage } from "../pages/ComponentsPage";

/**
 * Custom Test Fixture
 * Provides page objects to all tests
 * Also compatible with API auth and DB fixtures
 *
 * Usage:
 * test('test with page objects', async ({ loginPage, dashboardPage }) => {
 *   await loginPage.login('user', 'pass');
 * });
 *
 * For API auth tests: use fixtures/api.fixture.ts
 * For database tests: use fixtures/db.fixture.ts
 */
type Pages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  componentsPage: ComponentsPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },
  componentsPage: async ({ page }, use) => {
    const componentsPage = new ComponentsPage(page);
    await use(componentsPage);
  },
});

export { expect } from "@playwright/test";
