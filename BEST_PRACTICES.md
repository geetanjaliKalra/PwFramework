# Best Practices Guide

## ✅ Testing Best Practices

### 1. Use Page Object Model (POM)

❌ **Bad**:

```typescript
test("login", async ({ page }) => {
  await page.fill('input[id="username"]', "user");
  await page.fill('input[id="password"]', "pass");
  await page.click('button[id="login"]');
});
```

✅ **Good**:

```typescript
test("login", async ({ loginPage }) => {
  await loginPage.login("user", "pass");
});
```

### 2. Follow AAA Pattern

✅ **Good**:

```typescript
test("should login successfully", async ({ loginPage, dashboardPage }) => {
  // Arrange
  const { username, password } = testData.validCredentials;

  // Act
  await loginPage.login(username, password);

  // Assert
  expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();
});
```

### 3. Use Meaningful Test Names

❌ **Bad**:

```typescript
test('test1', async ({ page }) => { ... });
test('test', async ({ page }) => { ... });
test('should work', async ({ page }) => { ... });
```

✅ **Good**:

```typescript
test('should login successfully with valid credentials', async ({ loginPage }) => { ... });
test('should display error message with invalid credentials', async ({ loginPage }) => { ... });
test('should redirect to dashboard after successful login', async ({ loginPage }) => { ... });
```

### 4. Use Tags for Test Categorization

✅ **Good**:

```typescript
test.describe('@smoke Login Tests', () => {
  test('should login successfully', async ({ loginPage }) => { ... });
});

test.describe('@regression Login Validation', () => {
  test('should validate password strength', async ({ loginPage }) => { ... });
});
```

### 5. Keep Tests Independent

❌ **Bad**:

```typescript
// Test 1: Create user
test("create user", async ({ page }) => {
  // ... create logic
});

// Test 2: Depends on Test 1
test("update user", async ({ page }) => {
  // Assumes user from Test 1 exists
});
```

✅ **Good**:

```typescript
// Each test creates its own data
test("create user", async ({ page }) => {
  // ... create logic
});

test("update user", async ({ page }) => {
  // ... create user first
  // ... then update
});
```

### 6. Use Fixtures for Setup/Teardown

❌ **Bad**:

```typescript
test("login", async ({ page }) => {
  // Setup
  await page.goto("/");
  await page.fill('input[id="username"]', "user");

  // Test logic

  // Teardown
  await page.close();
});
```

✅ **Good**:

```typescript
test.beforeEach(async ({ loginPage }) => {
  // Setup
  await loginPage.navigateToLoginPage();
});

test("login", async ({ loginPage }) => {
  // Just test logic
  await loginPage.login("user", "pass");
});

test.afterEach(async ({ page }) => {
  // Cleanup
  await page.close();
});
```

### 7. Use Centralized Test Data

❌ **Bad**:

```typescript
test("login", async ({ loginPage }) => {
  await loginPage.login("practice", "SuperSecurePassword!");
  // Hardcoded credentials in test
});
```

✅ **Good**:

```typescript
import testData from "../testdata/testdata";

test("login", async ({ loginPage }) => {
  const { username, password } = testData.validCredentials;
  await loginPage.login(username, password);
});

// Or with TestDataHelper
test("login", async ({ loginPage }) => {
  const user = testDataHelper.getUserByUsername("practice");
  await loginPage.login(user.username, user.password);
});
```

### 8. Add Meaningful Assertions

❌ **Bad**:

```typescript
test("login", async ({ loginPage, page }) => {
  await loginPage.login("user", "pass");
  // Weak assertion
  expect(page.url()).toBeTruthy();
});
```

✅ **Good**:

```typescript
test("login", async ({ loginPage, dashboardPage }) => {
  await loginPage.login("user", "pass");
  // Strong, specific assertion
  expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();
  expect(await dashboardPage.getWelcomeMessage()).toContain("Welcome");
});
```

### 9. Use Logging

✅ **Good**:

```typescript
import EnLogger from "../src/utils/EnLogger";

test("login", async ({ loginPage }) => {
  EnLogger.info("Starting login test");

  await loginPage.login("user", "pass");
  EnLogger.success("Login successful");

  // Assertion
  EnLogger.debug("Checking dashboard visibility");
});
```

### 10. Handle Errors Gracefully

❌ **Bad**:

```typescript
test("login", async ({ loginPage }) => {
  // May crash without context
  await loginPage.click(unknownSelector);
});
```

✅ **Good**:

```typescript
test("login", async ({ loginPage }) => {
  try {
    const isVisible = await loginPage.isVisible(selector);
    expect(isVisible).toBeTruthy();
  } catch (error) {
    EnLogger.error(`Element not found: ${selector}`);
    throw error;
  }
});
```

---

## 🎯 Page Object Design Patterns

### 1. Single Responsibility

✅ **Good**:

```typescript
// LoginPage handles only login
export class LoginPage extends BasePage {
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }
}
```

### 2. Encapsulation

❌ **Bad**:

```typescript
// Selectors exposed publicly
export class LoginPage extends BasePage {
  public usernameInput = 'input[id="username"]';
  // Test can directly access selector
}
```

✅ **Good**:

```typescript
// Selectors private
export class LoginPage extends BasePage {
  private usernameInput = 'input[id="username"]';
  // Only expose behavior
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }
}
```

### 3. Method Naming

✅ **Good**:

```typescript
// Clear, descriptive names
async fillUsername(username: string): Promise<void> { }
async clickLoginButton(): Promise<void> { }
async isLoginErrorDisplayed(): Promise<boolean> { }
async getErrorMessage(): Promise<string> { }
```

### 4. Return Values

✅ **Good**:

```typescript
// Return relevant data for next steps
async login(username: string, password: string): Promise<void> {
  await this.enterUsername(username);
  await this.enterPassword(password);
  await this.clickLoginButton();
  // Wait for navigation
  await this.page.waitForNavigation();
}
```

---

## 🔧 Code Organization

### 1. Separate Concerns

```
src/
├── pages/          # Page object logic
├── fixtures/       # Test setup/teardown
├── utils/          # Helper functions
├── config/         # Configuration
├── reporters/      # Reporting logic
└── testdata/       # Test data
```

### 2. Consistent File Structure

✅ **Good**:

```typescript
// 1. Imports
import { BasePage } from "./BasePage";
import { Page } from "@playwright/test";

// 2. Class definition
export class LoginPage extends BasePage {
  // 3. Locators
  private usernameInput = "...";

  // 4. Constructor
  constructor(page: Page) {
    super(page);
  }

  // 5. Public methods
  async login(username: string, password: string): Promise<void> {}

  // 6. Private methods
  private enterUsername(username: string): Promise<void> {}
}
```

### 3. Use Consistent Naming

✅ **Good**:

```typescript
// Page objects: PascalCase
class LoginPage { }
class DashboardPage { }

// Methods: camelCase
async clickButton() { }
async fillUsername() { }

// Selectors: lowercase with underscores
private username_input = '...';
private login_button = '...';

// Constants: UPPER_CASE
const MAX_RETRIES = 3;
const TIMEOUT_MS = 5000;
```

---

## 📊 Reporting Best Practices

### 1. Use Descriptive Test Tags

✅ **Good**:

```typescript
test.describe("@smoke @auth Login Tests", () => {
  test("should login with valid credentials", async ({}) => {});
});
```

### 2. Capture Screenshots on Failure

✅ **Good**:

```typescript
// playwright.config.ts
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
}
```

### 3. Generate Meaningful Reports

✅ **Good**:

```typescript
// playwright.config.ts
reporter: [
  ["html", { outputFolder: "test-results/html-report" }],
  ["json", { outputFile: "test-results/results.json" }],
  ["junit", { outputFile: "test-results/junit.xml" }],
  ["allure-playwright", { outputFolder: "test-results/allure-results" }],
];
```

---

## ⚙️ Configuration Best Practices

### 1. Environment-Specific Config

✅ **Good**:

```typescript
// env.config.ts
export const envConfig = {
  dev: { baseURL: "https://dev.example.com", retries: 0 },
  staging: { baseURL: "https://staging.example.com", retries: 1 },
  production: { baseURL: "https://example.com", retries: 2 },
};
```

### 2. Use Environment Variables

✅ **Good**:

```bash
# .env
BASE_URL=https://practice.expandtesting.com
ENV=dev
API_TIMEOUT=30000
```

```typescript
// Load from .env
const baseURL = process.env.BASE_URL;
const environment = process.env.ENV;
```

### 3. Timeout Management

✅ **Good**:

```typescript
// playwright.config.ts
{
  timeout: 30 * 1000,           // 30s per test
  expect: {
    timeout: 5000,              // 5s per assertion
  },
}
```

---

## 🚀 Performance Best Practices

### 1. Use Parallel Execution

✅ **Good**:

```typescript
// playwright.config.ts
{
  fullyParallel: true,
  workers: 4,                   // 4 parallel workers
}
```

### 2. Implement Retry Logic

✅ **Good**:

```typescript
// playwright.config.ts
{
  retries: process.env.CI ? 2 : 0,  // Retries in CI, not locally
}
```

### 3. Avoid Unnecessary Waits

❌ **Bad**:

```typescript
await page.waitForTimeout(5000); // Arbitrary wait
```

✅ **Good**:

```typescript
await page.waitForSelector(selector, { timeout: 5000 }); // Condition-based wait
```

---

## 🔒 Security Best Practices

### 1. Don't Commit Secrets

❌ **Bad**:

```typescript
// testdata.ts
const credentials = {
  password: "ActualPassword123!", // Hardcoded secret
};
```

✅ **Good**:

```typescript
// .env (in .gitignore)
PASSWORD = ActualPassword123!;

// testdata.ts
const credentials = {
  password: process.env.PASSWORD,
};
```

### 2. Use Environment Variables for Sensitive Data

✅ **Good**:

```typescript
const apiToken = process.env.API_TOKEN;
const dbPassword = process.env.DB_PASSWORD;
```

### 3. Don't Log Sensitive Information

❌ **Bad**:

```typescript
EnLogger.info(`Password: ${password}`);
```

✅ **Good**:

```typescript
EnLogger.info("Password set successfully");
```

---

## 📝 Documentation Best Practices

### 1. Add JSDoc Comments

✅ **Good**:

```typescript
/**
 * Login with provided credentials
 * @param username - User's username or email
 * @param password - User's password
 * @throws {Error} If login fails
 */
async login(username: string, password: string): Promise<void> {
  // Implementation
}
```

### 2. Keep README Updated

✅ **Good**:

- Update README when adding new features
- Document test tags
- Add command examples
- Include troubleshooting section

### 3. Document Test Data

✅ **Good**:

```typescript
/**
 * Test Users
 * - practice: Admin user (active)
 * - testuser: Regular user (active)
 * - invaliduser: Disabled account (inactive)
 */
```

---

## 🧪 Test Writing Best Practices

### 1. One Assertion Per Test (When Possible)

❌ **Bad**:

```typescript
test("login and dashboard", async ({ loginPage, dashboardPage }) => {
  // Too many assertions
  await loginPage.login("user", "pass");
  expect(await dashboardPage.isLoggedIn()).toBeTruthy();
  expect(await dashboardPage.getWelcome()).toBeTruthy();
  expect(await dashboardPage.hasMenu()).toBeTruthy();
});
```

✅ **Good**:

```typescript
test("should redirect to dashboard after login", async ({
  loginPage,
  dashboardPage,
}) => {
  await loginPage.login("user", "pass");
  expect(await dashboardPage.isLoggedIn()).toBeTruthy();
});

test("should display welcome message on dashboard", async ({
  dashboardPage,
}) => {
  // Setup: already logged in
  expect(await dashboardPage.getWelcome()).toBeTruthy();
});
```

### 2. Use Before/After Hooks

✅ **Good**:

```typescript
test.describe("Dashboard Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    // Setup for all tests in this describe block
    await loginPage.navigateToLoginPage();
    await loginPage.login("user", "pass");
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
    await page.close();
  });

  test("should display user profile", async ({ dashboardPage }) => {
    // Test logic
  });
});
```

### 3. Use Test.Skip for Conditional Tests

✅ **Good**:

```typescript
test.skip(
  process.env.ENV === "prod",
  "should create test data",
  async ({ page }) => {
    // This test only runs in non-production environments
  }
);
```

---

## 🎓 Summary Checklist

- ✅ Use Page Object Model
- ✅ Follow AAA pattern
- ✅ Use meaningful names
- ✅ Keep tests independent
- ✅ Centralize test data
- ✅ Use fixtures for setup/teardown
- ✅ Add meaningful assertions
- ✅ Implement logging
- ✅ Handle errors gracefully
- ✅ Use tags for organization
- ✅ Configure retries in CI
- ✅ Use parallel execution
- ✅ Avoid hardcoded secrets
- ✅ Keep documentation updated
- ✅ Review and refactor regularly

---

**Follow these practices to build a robust, maintainable, and scalable test framework! 🚀**
