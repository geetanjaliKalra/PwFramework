# Getting Started Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
npx playwright install
```

### 2. Run Tests

```bash
npm run test
```

### 3. View Reports

```bash
npm run test:report
```

---

## 📁 Project Structure Overview

```
PwFramework/
├── src/
│   ├── pages/               # Page Objects
│   ├── fixtures/            # Custom Fixtures
│   ├── utils/               # Utility Classes
│   ├── config/              # Configuration Files
│   ├── reporters/           # Custom Reporters
│   └── testdata/            # Test Data (JSON/CSV)
├── tests/
│   └── specs/               # Test Specifications
├── .github/
│   └── workflows/           # GitHub Actions CI/CD
├── playwright.config.ts     # Playwright Configuration
├── tsconfig.json            # TypeScript Configuration
├── package.json             # Dependencies
└── README.md                # Documentation
```

---

## 🎯 Key Components

### Page Objects

Located in `src/pages/`:

- `BasePage.ts` - Common methods (click, fill, getText, etc.)
- `LoginPage.ts` - Login functionality
- `DashboardPage.ts` - Dashboard operations
- `ComponentsPage.ts` - Component testing

### Test Specs

Located in `tests/specs/`:

- `login.spec.ts` - Authentication tests
- `dashboard.spec.ts` - Dashboard tests
- `components.spec.ts` - UI component tests
- `api.spec.ts` - API tests
- `visual.spec.ts` - Visual regression tests
- `products.spec.ts` - E-Commerce tests
- `utils.spec.ts` - Utility function tests

### Utilities

Located in `src/utils/`:

- `APIUtils.ts` - API requests with auth
- `Validations.ts` - Validation helpers
- `Assertions.ts` - Custom assertions
- `Actions.ts` - User actions (hover, drag, upload)
- `Locators.ts` - Centralized selectors
- `WaitUtils.ts` - Wait conditions
- `EnLogger.ts` - Logging with colors
- `EnvConfig.ts` - Environment configuration
- `TestDataHelper.ts` - Data loading

### Test Data

Located in `src/testdata/`:

- `testdata.ts` - TypeScript test data
- `users.json` - User credentials
- `products.csv` - Product information

### Fixtures

Located in `src/fixtures/`:

- `fixtures.ts` - Page object injection
- `math.fixture.ts` - Math utilities

### Configuration

Located in `src/config/`:

- `env.config.ts` - Multi-environment config
- `env-staging.ts` - Staging specific config

### Reporters

Located in `src/reporters/`:

- `CustomReporter.ts` - Custom reporting
- `Allure.reporter.ts` - Allure reporting

### CI/CD

- `.github/workflows/playwright.yml` - GitHub Actions
- `azure-pipelines.yml` - Azure Pipelines
- `Jenkinsfile` - Jenkins Pipeline

---

## 🚀 Running Tests

### All Tests

```bash
npm run test
```

### Specific Browser

```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### By Tags

```bash
npm run test:smoke          # Run @smoke tests
npm run test:regression     # Run @regression tests
```

### Debug Modes

```bash
npm run test:headed         # Browser visible
npm run test:debug          # Debug mode with step-through
npm run test:ui             # Interactive UI mode
```

### Sequential Execution

```bash
npm run test:sequential     # Run tests one-by-one
```

### View Reports

```bash
npm run test:report         # HTML report
```

---

## 📊 Test Data

### JSON Test Data (users.json)

```json
{
  "username": "practice",
  "password": "SuperSecurePassword!",
  "email": "practice@example.com",
  "role": "admin",
  "status": "active"
}
```

### CSV Test Data (products.csv)

```csv
id,productName,category,price,stock,status
1,Laptop,Electronics,999.99,50,active
2,Mouse,Electronics,25.50,200,active
```

### Loading Test Data

```typescript
import testDataHelper from "../src/utils/TestDataHelper";

// Load all users
const users = testDataHelper.loadUsers();

// Get specific user
const user = testDataHelper.getUserByUsername("practice");

// Get products by category
const products = testDataHelper.getProductsByCategory("Electronics");

// Get products in price range
const budget = testDataHelper.getProductsByPriceRange(50, 200);
```

---

## 🔧 Configuration

### Environment Variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Edit `.env`:

```
BASE_URL=https://practice.expandtesting.com
ENV=dev
API_URL=https://api.example.com
```

### Playwright Config

Edit `playwright.config.ts`:

```typescript
- baseURL: Application URL
- timeout: Test timeout
- retries: Retry count
- workers: Parallel workers
- screenshot: Screenshot on failure
- video: Video on failure
- trace: Trace logs
```

### Environment Specific Config

```typescript
// dev, staging, or production
const config = envConfigHelper.getConfig();
const baseURL = config.baseURL;
```

---

## 📝 Writing Tests

### Test Structure

```typescript
import { test, expect } from "../fixtures/fixtures";
import testData from "../testdata/testdata";

test.describe("@smoke Feature Tests", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
  });

  test("should perform action", async ({ loginPage, dashboardPage }) => {
    // Arrange
    const { username, password } = testData.validCredentials;

    // Act
    await loginPage.login(username, password);

    // Assert
    expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();
  });

  test.afterEach(async ({ page }) => {
    // Cleanup
  });
});
```

### Using Utilities

```typescript
// Logging
import EnLogger from "../src/utils/EnLogger";
EnLogger.info("Test message");
EnLogger.success("Test passed");

// Validations
import { Validations } from "../src/utils/Validations";
Validations.validateEmailFormat("test@example.com");

// Actions
import { Actions } from "../src/utils/Actions";
await Actions.hoverElement(page, selector);
await Actions.uploadFile(page, selector, filePath);

// Wait Utils
import { WaitUtils } from "../src/utils/WaitUtils";
await WaitUtils.waitForElementVisible(page, selector);
```

---

## 🔄 CI/CD Pipelines

### GitHub Actions

- Triggers on push/PR
- Parallel execution with 4 shards
- Multi-browser testing
- Report merging

### Azure Pipelines

- Matrix strategy for browsers
- JUnit result publishing
- HTML report generation

### Jenkins

- Declarative pipeline
- Multi-stage execution
- Artifact archiving

---

## 🐛 Debugging

### Step-Through Debugging

```bash
npm run test:debug
```

### Interactive UI Mode

```bash
npm run test:ui
```

### View Trace Logs

```bash
npx playwright show-trace test-results/trace.zip
```

### Screenshots/Videos

Automatically captured on failure in:

- `test-results/` directory

---

## 📊 Reports

After test execution, reports available at:

- **HTML Report**: `test-results/html-report/index.html`
- **JUnit XML**: `test-results/junit.xml`
- **JSON Report**: `test-results/results.json`
- **Allure Report**: `test-results/allure-results/`

### View HTML Report

```bash
npm run test:report
```

---

## 🔍 Project Index

See `PROJECT_INDEX.ts` for complete file listing and features.

---

## 📚 Best Practices

1. ✓ Use Page Object Model
2. ✓ Keep tests independent
3. ✓ Use meaningful test names
4. ✓ Follow AAA pattern (Arrange, Act, Assert)
5. ✓ Centralize test data
6. ✓ Use fixtures for setup/teardown
7. ✓ Add meaningful assertions
8. ✓ Use tags for test categorization
9. ✓ Log important steps
10. ✓ Handle errors gracefully

---

## 🆘 Troubleshooting

### Tests not running

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npx playwright install
```

### Browser issues

```bash
# Reinstall browsers
npx playwright install --with-deps
```

### Port already in use

```bash
# Change port in configuration or kill process
```

### Tests timing out

```bash
# Increase timeout in playwright.config.ts
timeout: 60000 // 60 seconds
```

---

## 📖 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

---

**Happy Testing! 🚀**
