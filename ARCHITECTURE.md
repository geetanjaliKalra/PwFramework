# Framework Architecture Overview

## Complete File Structure

```
PwFramework/
│
├── 📄 Configuration Files
│   ├── playwright.config.ts         ⭐ Playwright test runner config
│   ├── tsconfig.json                ⭐ TypeScript configuration
│   ├── package.json                 ⭐ Dependencies and scripts
│   ├── .gitignore                   ⭐ Git ignore patterns
│   └── .env.example                 ⭐ Environment variables template
│
├── 📁 src/
│   │
│   ├── pages/                       🖼️  PAGE OBJECT MODEL
│   │   ├── BasePage.ts              • Common page methods
│   │   ├── LoginPage.ts             • Login operations
│   │   ├── DashboardPage.ts         • Dashboard operations
│   │   └── ComponentsPage.ts        • Components testing
│   │
│   ├── fixtures/                    🔧 CUSTOM FIXTURES
│   │   ├── fixtures.ts              • Page object injection
│   │   ├── base.fixture.ts          • Base setup/teardown
│   │   └── math.fixture.ts          • Math utilities
│   │
│   ├── utils/                       🛠️  UTILITIES
│   │   ├── APIUtils.ts              • API requests & auth
│   │   ├── Actions.ts               • User actions
│   │   ├── Assertions.ts            • Custom assertions
│   │   ├── Locators.ts              • Selector management
│   │   ├── Validations.ts           • Validation helpers
│   │   ├── WaitUtils.ts             • Wait conditions
│   │   ├── EnLogger.ts              • Logging with colors
│   │   ├── EnvConfig.ts             • Environment config
│   │   ├── TestDataHelper.ts        • Data loading
│   │   └── BrowserContextManager.ts • Context management
│   │
│   ├── config/                      ⚙️  CONFIGURATION
│   │   ├── env.config.ts            • Dev/Staging/Prod config
│   │   └── env-staging.ts           • Staging specific config
│   │
│   ├── reporters/                   📊 REPORTING
│   │   ├── CustomReporter.ts        • Custom reporting
│   │   └── Allure.reporter.ts       • Allure integration
│   │
│   └── testdata/                    📋 TEST DATA
│       ├── testdata.ts              • TypeScript data
│       ├── users.json               • User credentials
│       └── products.csv             • Product information
│
├── 📁 tests/
│   └── specs/                       📝 TEST SPECIFICATIONS
│       ├── login.spec.ts            • @smoke, @regression
│       ├── dashboard.spec.ts        • @smoke, @regression
│       ├── components.spec.ts       • @smoke, @regression
│       ├── api.spec.ts              • @api
│       ├── visual.spec.ts           • @smoke, @regression
│       ├── products.spec.ts         • @smoke, @regression
│       └── utils.spec.ts            • @smoke, @regression
│
├── 📁 .github/
│   └── workflows/
│       └── playwright.yml           ⚡ GitHub Actions CI/CD
│
├── 📄 CI/CD Pipelines
│   ├── azure-pipelines.yml          ⚡ Azure DevOps Pipeline
│   └── Jenkinsfile                  ⚡ Jenkins Pipeline
│
├── 📚 Documentation
│   ├── README.md                    📖 Comprehensive guide
│   ├── GETTING_STARTED.md           📖 Quick start guide
│   ├── PROJECT_INDEX.ts             📖 File index & features
│   └── ARCHITECTURE.md              📖 This file
│
└── 📸 Artifacts
    └── Architechture.jpeg           🖼️  System design diagram
```

## Component Relationships

```
┌─────────────────────────────────────────────────────────────┐
│           TEST SPECIFICATIONS (tests/specs/)                 │
├─────────────────────────────────────────────────────────────┤
│  login.spec.ts │ dashboard.spec.ts │ components.spec.ts     │
│  api.spec.ts   │ visual.spec.ts    │ products.spec.ts       │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ├──→ Uses Fixtures (src/fixtures/)
                 │     ├── Page Object Injection
                 │     ├── Math Utilities
                 │     └── Base Fixtures
                 │
                 ├──→ Uses Page Objects (src/pages/)
                 │     ├── BasePage
                 │     ├── LoginPage
                 │     ├── DashboardPage
                 │     └── ComponentsPage
                 │
                 ├──→ Uses Utilities (src/utils/)
                 │     ├── APIUtils
                 │     ├── Actions
                 │     ├── Assertions
                 │     ├── Validations
                 │     ├── Locators
                 │     ├── WaitUtils
                 │     ├── EnLogger
                 │     ├── EnvConfig
                 │     └── TestDataHelper
                 │
                 ├──→ Uses Test Data (src/testdata/)
                 │     ├── users.json
                 │     ├── products.csv
                 │     └── testdata.ts
                 │
                 ├──→ Uses Configuration (src/config/)
                 │     ├── env.config.ts
                 │     └── env-staging.ts
                 │
                 └──→ Uses Reporters (src/reporters/)
                       ├── CustomReporter
                       └── Allure Reporter
```

## Test Execution Flow

```
npm run test
      │
      ├──→ playwright.config.ts
      │    ├── baseURL
      │    ├── retries: 2
      │    ├── workers: 4 (parallel)
      │    └── reporters: [HTML, JSON, JUnit, Allure]
      │
      ├──→ Load Fixtures
      │    ├── Inject Page Objects
      │    ├── Initialize Browser
      │    └── Setup Context
      │
      ├──→ Execute Tests
      │    ├── Use Page Objects for interactions
      │    ├── Use Utilities for common operations
      │    ├── Use Test Data for inputs
      │    ├── Log with EnLogger
      │    └── Assert with custom assertions
      │
      ├──→ Capture Artifacts
      │    ├── Screenshots on failure
      │    ├── Videos on failure
      │    └── Trace logs on first retry
      │
      └──→ Generate Reports
           ├── HTML Report (test-results/html-report/)
           ├── JUnit XML (test-results/junit.xml)
           ├── JSON Report (test-results/results.json)
           └── Allure Report (test-results/allure-results/)
```

## CI/CD Pipeline Integration

```
┌──────────────────────────────────────────────────────────────┐
│                    SOURCE CODE PUSH                           │
└─────────────────────┬──────────────────────────────────────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
         ▼            ▼            ▼
    GitHub Actions  Azure Pipelines  Jenkins
    ├── Setup       ├── Setup        ├── Setup
    ├── Install     ├── Install      ├── Install
    ├── Tests       ├── Tests        ├── Tests
    ├── Sharding    ├── Matrix       ├── Stages
    ├── Report      ├── Report       ├── Report
    └── Artifacts   └── Artifacts    └── Artifacts
         │            │            │
         └────────────┼────────────┘
                      │
         ┌────────────▼────────────┐
         │   TEST RESULTS          │
         ├─────────────────────────┤
         │ • HTML Report           │
         │ • JUnit XML             │
         │ • Allure Report         │
         │ • Screenshots/Videos    │
         │ • Trace Logs            │
         └─────────────────────────┘
```

## Data Flow

```
Test Data Management:
  ├── testdata.ts (TypeScript constants)
  │   └── validCredentials, invalidCredentials, testUser, urls
  │
  ├── users.json (JSON file)
  │   └── Loaded by TestDataHelper.loadUsers()
  │
  └── products.csv (CSV file)
      └── Loaded by TestDataHelper.loadProducts()
```

## Logging & Reporting

```
Logging (EnLogger):
  ├── DEBUG    (Cyan)
  ├── INFO     (White)
  ├── WARN     (Yellow)
  ├── ERROR    (Red)
  └── SUCCESS  (Green)

Reports:
  ├── HTML Report
  │   └── Interactive UI with detailed results
  │
  ├── JUnit XML
  │   └── CI/CD integration format
  │
  ├── JSON Report
  │   └── Machine-readable format
  │
  ├── Allure Report
  │   └── Advanced analytics and history
  │
  ├── Artifacts
  │   ├── Screenshots (on failure)
  │   ├── Videos (on failure)
  │   └── Trace Logs (on first retry)
  │
  └── Console Output
      └── Real-time colored logs
```

## Configuration Management

```
Environment Hierarchy:
  1. .env.example (Template)
     ↓
  2. .env (Local overrides)
     ↓
  3. process.env (Runtime values)
     ↓
  4. EnvConfig Helper
     ├── env.config.ts (dev, staging, prod)
     └── env-staging.ts (staging specific)
```

## Feature Coverage

```
✅ Page Object Model (POM)
   ├── BasePage with common methods
   ├── Specific page classes
   └── Locator management

✅ Test Execution
   ├── Parallel execution (4 workers)
   ├── Multi-browser (Chrome, Firefox, WebKit)
   ├── Automatic retries
   └── Tag-based filtering (@smoke, @regression, @api)

✅ Test Data
   ├── TypeScript objects
   ├── JSON files
   ├── CSV files
   └── Dynamic loading with TestDataHelper

✅ Utilities
   ├── API testing with authentication
   ├── User actions (click, fill, upload, drag-drop)
   ├── Wait conditions
   ├── Validations and assertions
   ├── Logging with levels
   └── Environment configuration

✅ Reporting
   ├── HTML reports
   ├── JUnit XML
   ├── JSON reports
   ├── Allure analytics
   ├── Screenshots on failure
   ├── Video recordings
   └── Trace logs

✅ CI/CD Integration
   ├── GitHub Actions with sharding
   ├── Azure Pipelines with matrix
   └── Jenkins declarative pipeline

✅ Best Practices
   ├── AAA pattern (Arrange, Act, Assert)
   ├── Independent tests
   ├── Centralized configuration
   ├── Type safety (TypeScript)
   ├── Error handling
   └── Meaningful assertions
```

## Summary Statistics

- **Test Specs**: 7 files
- **Page Objects**: 4 classes
- **Custom Fixtures**: 3 files
- **Utilities**: 10+ helper classes
- **Configuration Files**: 6 files
- **Reporters**: 2 custom reporters
- **CI/CD Pipelines**: 3 integrations
- **Test Data Sources**: 3 formats (TS, JSON, CSV)
- **Documentation Files**: 4 guides

**Total Components: 50+ files and classes**

---

This framework follows the complete system design shown in the architecture diagram and includes all essential components for enterprise-level Playwright test automation.
