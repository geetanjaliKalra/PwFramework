# Playwright TypeScript E2E Framework

A comprehensive Playwright E2E testing framework built with TypeScript, featuring page objects, custom fixtures, parallel execution, reporting, and CI/CD integration.

## 📋 Project Structure

```
PwFramework/
├── src/
│   ├── pages/
│   │   ├── BasePage.ts              # Base class for all page objects
│   │   ├── LoginPage.ts             # Login page object
│   │   ├── DashboardPage.ts         # Dashboard page object
│   │   └── ComponentsPage.ts        # Components page object
│   ├── fixtures/
│   │   ├── fixtures.ts              # Custom test fixtures with page objects
│   │   └── base.fixture.ts          # Base fixture setup
│   ├── testdata/
│   │   └── testdata.ts              # Test data management
│   ├── utils/
│   │   ├── APIUtils.ts              # API request utilities
│   │   ├── Validations.ts           # Validation helper methods
│   │   └── Assertions.ts            # Custom assertion methods
│   ├── config/
│   │   └── env.config.ts            # Environment configuration
│   └── reporters/
│       └── CustomReporter.ts        # Custom test reporter
├── tests/
│   └── specs/
│       ├── login.spec.ts            # Login test scenarios (@smoke, @regression)
│       ├── dashboard.spec.ts        # Dashboard test scenarios
│       ├── components.spec.ts       # Components test scenarios
│       └── api.spec.ts              # API test scenarios
├── .github/
│   └── workflows/
│       └── playwright.yml           # GitHub Actions CI/CD pipeline
├── playwright.config.ts             # Playwright configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Project dependencies
├── azure-pipelines.yml              # Azure Pipelines configuration
├── Jenkinsfile                      # Jenkins Pipeline configuration
└── README.md                        # This file
```

## 🎯 Key Features

### Page Object Model (POM)

- **BasePage**: Base class with common functionality
- **LoginPage**: Login operations
- **DashboardPage**: Dashboard operations
- **ComponentsPage**: UI components testing

### Custom Fixtures

- Auto-injected page objects in tests
- Centralized fixture setup and teardown
- Type-safe test parameters

### Test Data Management

- Centralized test data repository
- Environment-specific configurations
- Data factory patterns

### Utilities

- **APIUtils**: RESTful API testing with authentication
- **Validations**: Common validation helpers
- **Assertions**: Custom assertion methods

### Reporting & CI/CD

- **HTML Reports**: Detailed test execution reports
- **JUnit XML**: CI/CD integration format
- **JSON Reports**: Machine-readable results
- **Allure Reports**: Advanced reporting with history
- **GitHub Actions**: Automated CI/CD pipeline with sharding
- **Azure Pipelines**: Azure DevOps integration
- **Jenkins**: Jenkins pipeline support

### Browser Support

- ✓ Chromium
- ✓ Firefox
- ✓ WebKit (Safari)

### Test Execution Features

- Parallel execution (configurable workers)
- Automatic retries on failure
- Screenshots on failure
- Video recording on failure
- Trace logs for debugging

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone or download the project
cd PwFramework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests on specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run tests sequentially (one at a time)
npm run test:sequential

# Generate test report
npm run test:report
```

## 🏷️ Test Tags

Tests are tagged with `@smoke` and `@regression` for selective execution:

```typescript
test.describe("@smoke Login Tests", () => {
  test("should successfully login", async ({ loginPage }) => {
    // test implementation
  });
});

test.describe("@regression Login Validation Tests", () => {
  test("should validate credentials", async ({ loginPage }) => {
    // test implementation
  });
});
```

Run tagged tests:

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
```

## 📊 Reports

After test execution, reports are generated in `test-results/` directory:

- **HTML Report**: `html-report/index.html`
- **JUnit XML**: `junit.xml`
- **JSON Report**: `results.json`
- **Allure Report**: `allure-results/`

View HTML report:

```bash
npm run test:report
```

## 🔧 Configuration

### playwright.config.ts

- Base URL configuration
- Timeout settings
- Retry configuration
- Reporter setup
- Browser options
- Screenshots/Videos on failure

### Environment Configuration

Edit `src/config/env.config.ts`:

```typescript
export const envConfig = {
  dev: {
    baseURL: "https://dev.example.com",
    timeout: 30000,
  },
  production: {
    baseURL: "https://example.com",
    timeout: 60000,
  },
};
```

## 🔄 CI/CD Integration

### GitHub Actions

Pipeline file: `.github/workflows/playwright.yml`

Features:

- Automatic test run on push/PR
- Parallel sharding across 4 workers
- Test result publishing
- Artifact upload (30-day retention)
- Report merging from all shards

### Azure Pipelines

Pipeline file: `azure-pipelines.yml`

Features:

- Multi-browser testing matrix
- JUnit test result publishing
- HTML report generation
- Artifact archiving

### Jenkins

Pipeline file: `Jenkinsfile`

Features:

- Declarative pipeline syntax
- Multi-browser testing stages
- Test result publishing
- Artifact archiving

## 📝 Writing Tests

### Test Structure

```typescript
import { test, expect } from "../fixtures/fixtures";
import testData from "../testdata/testdata";

test.describe("Feature Name", () => {
  test.beforeEach(async ({ loginPage }) => {
    // Setup
    await loginPage.navigateToLoginPage();
  });

  test("should perform action", async ({ loginPage, dashboardPage }) => {
    // Arrange
    const { username, password } = testData.validCredentials;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test.afterEach(async ({ loginPage }) => {
    // Cleanup
    await loginPage.goBack();
  });
});
```

## 🛠️ Available Commands

| Command                   | Description                      |
| ------------------------- | -------------------------------- |
| `npm run test`            | Run all tests                    |
| `npm run test:headed`     | Run tests with visible browser   |
| `npm run test:debug`      | Run tests in debug mode          |
| `npm run test:ui`         | Run tests in UI mode             |
| `npm run test:chrome`     | Run tests on Chrome              |
| `npm run test:firefox`    | Run tests on Firefox             |
| `npm run test:webkit`     | Run tests on WebKit              |
| `npm run test:smoke`      | Run smoke tests                  |
| `npm run test:regression` | Run regression tests             |
| `npm run test:sequential` | Run tests sequentially           |
| `npm run test:report`     | View HTML test report            |
| `npm run codegen`         | Generate test code interactively |

## 📚 Best Practices

1. **Use Page Objects**: Keep selectors and actions in page objects
2. **Meaningful Test Names**: Use descriptive test names
3. **AAA Pattern**: Arrange, Act, Assert structure
4. **Test Independence**: Tests should not depend on each other
5. **Data Management**: Use centralized test data
6. **Error Handling**: Add meaningful assertions and error messages
7. **Screenshots/Videos**: Use for debugging failed tests
8. **Parallel Execution**: Design tests to run independently
9. **Environment Variables**: Use ENV variables for configuration
10. **Regular Cleanup**: Clean up test data and resources

## 🐛 Debugging

### Debug Mode

```bash
npm run test:debug
```

### UI Mode (Interactive)

```bash
npm run test:ui
```

### View Traces

Playwright automatically records traces on first retry. View them in the HTML report or:

```bash
npx playwright show-trace test-results/trace.zip
```

## 📖 Documentation

- [Playwright Official Docs](https://playwright.dev)
- [Playwright TypeScript Guide](https://playwright.dev/docs/typescript)
- [Page Object Model Best Practices](https://playwright.dev/docs/pom)
- [Fixtures Documentation](https://playwright.dev/docs/test-fixtures)

## 🤝 Contributing

1. Create feature branch
2. Write tests for new features
3. Follow project structure
4. Submit pull request

## 📄 License

MIT License - feel free to use this framework for your projects

## 👨‍💻 Author

**Naveen AutomationLabs**

---

**Happy Testing! 🚀**
