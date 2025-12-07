/**
 * Project Index
 * Complete list of all files and components in the framework
 */

// ============================================================================
// TEST SPECS (tests/specs/)
// ============================================================================
// ✓ login.spec.ts              - Login functionality tests (@smoke, @regression)
// ✓ dashboard.spec.ts          - Dashboard tests (@smoke, @regression)
// ✓ components.spec.ts         - Components interaction tests (@smoke, @regression)
// ✓ api.spec.ts                - API testing tests (@api)
// ✓ visual.spec.ts             - Visual regression tests (@smoke, @regression)
// ✓ products.spec.ts           - E-Commerce product tests (@smoke, @regression)
// ✓ utils.spec.ts              - Utility functions tests (@smoke, @regression)

// ============================================================================
// PAGE OBJECTS (src/pages/)
// ============================================================================
// ✓ BasePage.ts                - Base class with common page methods
// ✓ LoginPage.ts               - Login page operations
// ✓ DashboardPage.ts           - Dashboard page operations
// ✓ ComponentsPage.ts          - Components page operations

// ============================================================================
// CUSTOM FIXTURES (src/fixtures/)
// ============================================================================
// ✓ fixtures.ts                - Custom test fixtures with page objects
// ✓ base.fixture.ts            - Base fixture setup
// ✓ math.fixture.ts            - Math utility fixture

// ============================================================================
// TEST DATA (src/testdata/)
// ============================================================================
// ✓ testdata.ts                - Test data object with credentials and URLs
// ✓ users.json                 - User test data in JSON format
// ✓ products.csv               - Product test data in CSV format

// ============================================================================
// UTILITIES (src/utils/)
// ============================================================================
// ✓ APIUtils.ts                - API request helper with authentication
// ✓ Validations.ts             - Common validation methods
// ✓ Assertions.ts              - Custom assertion methods
// ✓ Actions.ts                 - Common user action methods
// ✓ Locators.ts                - Centralized locator management
// ✓ WaitUtils.ts               - Wait and delay utility methods
// ✓ BrowserContextManager.ts   - Browser context management
// ✓ EnLogger.ts                - Logging utility with color support
// ✓ EnvConfig.ts               - Environment configuration helper
// ✓ TestDataHelper.ts          - Test data loading and management

// ============================================================================
// CONFIGURATION (src/config/)
// ============================================================================
// ✓ env.config.ts              - Environment configuration (dev, staging, prod)
// ✓ env-staging.ts             - Staging environment specific config

// ============================================================================
// REPORTERS (src/reporters/)
// ============================================================================
// ✓ CustomReporter.ts          - Custom test reporter
// ✓ Allure.reporter.ts         - Allure reporting configuration

// ============================================================================
// CI/CD INTEGRATION
// ============================================================================
// ✓ .github/workflows/playwright.yml  - GitHub Actions pipeline
// ✓ azure-pipelines.yml              - Azure Pipelines configuration
// ✓ Jenkinsfile                      - Jenkins pipeline configuration

// ============================================================================
// CONFIGURATION FILES
// ============================================================================
// ✓ playwright.config.ts       - Playwright configuration
// ✓ tsconfig.json              - TypeScript configuration
// ✓ package.json               - Project dependencies and scripts
// ✓ .gitignore                 - Git ignore patterns
// ✓ .env.example               - Environment variables example

// ============================================================================
// DOCUMENTATION
// ============================================================================
// ✓ README.md                  - Comprehensive project documentation

// ============================================================================
// FEATURES INCLUDED
// ============================================================================

// 🔹 PAGE OBJECT MODEL (POM)
//    - BasePage with reusable methods
//    - Specific page objects (LoginPage, DashboardPage, ComponentsPage)
//    - Locator management in Locators.ts

// 🔹 CUSTOM FIXTURES
//    - Auto-injected page objects
//    - Math utility fixture
//    - Type-safe test parameters

// 🔹 TEST DATA MANAGEMENT
//    - Centralized test data (testdata.ts)
//    - JSON user data (users.json)
//    - CSV product data (products.csv)
//    - TestDataHelper for data loading

// 🔹 UTILITIES
//    - API testing with authentication
//    - Common validations and assertions
//    - User actions (hover, drag-drop, file upload)
//    - Wait utilities (element, navigation, condition)
//    - Logging with color support
//    - Environment configuration management
//    - Browser context management

// 🔹 TEST EXECUTION
//    - Parallel execution support
//    - Automatic retries on failure
//    - Screenshots on failure
//    - Video recording on failure
//    - Trace logs for debugging
//    - Multi-browser support (Chrome, Firefox, WebKit)

// 🔹 REPORTING
//    - HTML reports
//    - JUnit XML reports
//    - JSON reports
//    - Allure reports
//    - Custom reporter
//    - Console output with log levels

// 🔹 CI/CD INTEGRATION
//    - GitHub Actions with sharding
//    - Azure Pipelines with matrix builds
//    - Jenkins declarative pipeline
//    - Test result publishing
//    - Artifact uploads

// 🔹 TEST SPECS
//    - Login tests (@smoke, @regression)
//    - Dashboard tests (@smoke, @regression)
//    - Components tests (@smoke, @regression)
//    - API tests
//    - Visual regression tests
//    - E-Commerce product tests
//    - Utility function tests

// ============================================================================
// PROJECT COMMANDS
// ============================================================================

// npm run test                 - Run all tests
// npm run test:headed          - Run with visible browser
// npm run test:debug           - Debug mode
// npm run test:ui              - Interactive UI mode
// npm run test:chrome          - Chrome browser
// npm run test:firefox         - Firefox browser
// npm run test:webkit          - WebKit browser
// npm run test:smoke           - Smoke tests only
// npm run test:regression      - Regression tests only
// npm run test:sequential      - Run tests one at a time
// npm run test:report          - View HTML report
// npm run codegen              - Generate test code

export default { projectStructure: "Complete Playwright E2E Framework" };
