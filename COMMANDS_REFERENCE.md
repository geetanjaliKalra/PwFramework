# Complete Command Reference

## 📋 Installation

```bash
# Install Node.js dependencies
npm install

# Install Playwright browsers
npx playwright install

# Install browsers with system dependencies (Linux/WSL)
npx playwright install --with-deps
```

---

## 🚀 Test Execution Commands

### Basic Execution

```bash
# Run all tests
npm run test

# Run in headed mode (browser visible)
npm run test:headed

# Run in debug mode (step-through)
npm run test:debug

# Run in interactive UI mode
npm run test:ui
```

### Browser-Specific Execution

```bash
# Run tests on Chrome only
npm run test:chrome

# Run tests on Firefox only
npm run test:firefox

# Run tests on WebKit (Safari) only
npm run test:webkit

# Run tests on all browsers
npx playwright test
```

### Tag-Based Execution

```bash
# Run only @smoke tagged tests
npm run test:smoke
npx playwright test --grep @smoke

# Run only @regression tagged tests
npm run test:regression
npx playwright test --grep @regression

# Run only @api tagged tests
npx playwright test --grep @api

# Run tests matching multiple tags
npx playwright test --grep "@smoke|@regression"

# Run all tests except @smoke
npx playwright test --grep "^(?!.*@smoke)"
```

### Test File/Spec Execution

```bash
# Run specific test file
npx playwright test tests/specs/login.spec.ts

# Run specific test by name
npx playwright test -g "should successfully login"

# Run tests from multiple files
npx playwright test tests/specs/login.spec.ts tests/specs/dashboard.spec.ts
```

### Execution Control

```bash
# Run tests sequentially (one at a time)
npm run test:sequential
npx playwright test --workers=1

# Run with specific number of workers
npx playwright test --workers=2

# Run with no retries
npx playwright test --retries=0

# Run with 3 retries
npx playwright test --retries=3

# Exit on first failure
npx playwright test --bail
npx playwright test --bail=1

# Stop after N failures
npx playwright test --max-failures=3
```

### Headed and Debug Modes

```bash
# Run in headed mode
npx playwright test --headed

# Run specific test in headed mode
npx playwright test login.spec.ts --headed

# Debug mode with inspector
npx playwright test --debug

# Debug specific test
npx playwright test login.spec.ts --debug
```

### Test Filtering & Selection

```bash
# Run tests only from specific project
npx playwright test --project=chromium

# Run all projects (browsers)
npx playwright test --project=chromium --project=firefox

# Exclude specific project
npx playwright test --project=webkit
```

---

## 📊 Reporting Commands

### View Reports

```bash
# View HTML report
npm run test:report
npx playwright show-report

# View HTML report for specific folder
npx playwright show-report test-results/

# View Allure report
allure serve test-results/allure-results

# View trace
npx playwright show-trace test-results/trace.zip
```

### Generate Reports

```bash
# Generate HTML report
npx playwright merge-reports --reporter html ./test-results

# Generate with Allure
npx playwright test --reporter=allure-playwright

# Generate JUnit report
npx playwright test --reporter=junit
```

---

## 🔍 Advanced Execution

### Parallel Execution with Sharding

```bash
# Run 1st shard of 4
npx playwright test --shard=1/4

# Run 2nd shard of 4
npx playwright test --shard=2/4

# Run 3rd shard of 4
npx playwright test --shard=3/4

# Run 4th shard of 4
npx playwright test --shard=4/4
```

### Test List & Inspection

```bash
# List all tests
npx playwright test --list

# List tests with detailed info
npx playwright test --list --reporter=verbose

# Dry run (list tests without running)
npx playwright test --dry-run
```

### Output Control

```bash
# Verbose output
npx playwright test --reporter=verbose

# Quiet output (errors only)npx playwright test --reporter=dot

# Detailed output with timing
npx playwright test --reporter=list

# JSON output
npx playwright test --reporter=json > results.json
```

---

## 🎯 Real-World Execution Scenarios

### Smoke Testing (Quick Validation)

```bash
npm run test:smoke
# Or
npx playwright test --grep @smoke --workers=4
```

### Regression Testing (Comprehensive)

```bash
npm run test:regression
# Or
npx playwright test --grep @regression --retries=2
```

### Full E2E Testing (All Tests, All Browsers)

```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

### CI/CD Execution (GitHub Actions equivalent)

```bash
npx playwright install --with-deps
npm run test -- --workers=1 --retries=2
```

### Local Development (Single Browser, Debug Ready)

```bash
npm run test:debug --headed
```

### Before Commit (Quick Check)

```bash
npx playwright test --grep @smoke --project=chromium
```

---

## 🌐 Environment-Based Execution

### Development Environment

```bash
ENV=dev npm run test
```

### Staging Environment

```bash
ENV=staging npm run test
```

### Production Environment

```bash
ENV=production npm run test
```

### Custom Base URL

```bash
npx playwright test --base-url=https://custom-url.com
```

---

## 🛠️ Debugging Commands

### Interactive Debugging

```bash
# Launch Playwright Inspector
npm run test:debug

# Inspector for specific test
npx playwright test login.spec.ts --debug

# Pause at specific breakpoint
# Add 'await page.pause()' in test code
```

### Trace Viewing

```bash
# View trace from failed test
npx playwright show-trace test-results/trace.zip

# Run with trace always
npx playwright test --trace=on
```

### Screenshot Viewing

```bash
# Screenshots are saved in test-results/ on failure
# Open in default image viewer
```

### Video Viewing

```bash
# Videos are saved in test-results/ on failure
# Open in default video player
```

### Log Export

```bash
# Test logs are available in HTML report
# Additional logging via EnLogger in tests
```

---

## 📦 Code Generation Commands

### Generate Test Code

```bash
# Interactive code generation
npm run codegen

# Generate against custom URL
npm run codegen -- https://custom-url.com

# Generate and save to file
npx playwright codegen > my_test.spec.ts
```

### Generate for Specific Browser

```bash
# Generate for Chrome
npx playwright codegen --browser=chromium

# Generate for Firefox
npx playwright codegen --browser=firefox

# Generate for Safari
npx playwright codegen --browser=webkit
```

---

## 🧹 Cleanup Commands

### Clear Test Results

```bash
# Remove test artifacts
rm -rf test-results/

# On Windows
rmdir /s /q test-results
```

### Clear Playwright Cache

```bash
# Remove Playwright cache
rm -rf ~/.cache/ms-playwright/

# On Windows
rmdir /s /q %USERPROFILE%\.cache\ms-playwright
```

### Reinstall Everything

```bash
# Full clean reinstall
rm -rf node_modules package-lock.json
npm install
npx playwright install --with-deps
```

---

## 🔐 CI/CD Commands

### GitHub Actions

```bash
# These run automatically on push/PR
# Commands in .github/workflows/playwright.yml
```

### Azure Pipelines

```bash
# These run automatically on push/PR
# Commands in azure-pipelines.yml
```

### Jenkins

```bash
# Pipeline stages defined in Jenkinsfile
# Run pipeline via Jenkins UI or CLI
jenkins-cli build PW_Framework
```

### Local CI Simulation

```bash
# Simulate CI environment
CI=true npm run test
```

---

## 📈 Performance Optimization

### Run Tests Faster

```bash
# Maximum parallel workers
npx playwright test --workers=8

# Reduce retries locally
npx playwright test --retries=0

# Specific browser (not all)
npm run test:chrome
```

### Memory Optimization

```bash
# Sequential execution (lower memory)
npm run test:sequential

# Limited workers
npx playwright test --workers=2
```

---

## 🎓 Learning Commands

### List Available Reporters

```bash
npx playwright test --reporter=list --help
```

### Show Playwright Version

```bash
npx playwright --version
```

### Show Configuration

```bash
# Display loaded config
npx playwright test --config playwright.config.ts --list
```

### Generate Documentation

```bash
# Show all available options
npx playwright test --help
```

---

## 📝 Configuration Override Examples

### Override Base URL

```bash
npx playwright test --base-url=https://staging.example.com
```

### Override Timeout

```bash
# Set timeout to 60 seconds per test
npx playwright test --timeout=60000
```

### Override Retries

```bash
npx playwright test --retries=3
```

### Override Output Directory

```bash
npx playwright test --reporter-output=custom-output/
```

---

## 🎪 Test Status Legend

When running tests, you'll see:

- ✓ Passed (Green)
- ✗ Failed (Red)
- ⊘ Skipped (Yellow)
- ⟳ Flaky (Orange)

---

## 💡 Pro Tips

1. **Quick Smoke Test**: `npm run test:smoke --workers=4`
2. **Debug Failures**: `npm run test:debug --headed`
3. **Check Everything**: `npm run test -- --retries=2`
4. **Before Commit**: `npx playwright test --grep @smoke`
5. **Morning Run**: `npm run test:regression`
6. **Export Results**: `npx playwright test --reporter=json > results.json`
7. **View Trace**: `npx playwright show-trace test-results/trace.zip`
8. **Generate Code**: `npm run codegen`

---

## 🔗 Useful Resources

- [Playwright CLI Reference](https://playwright.dev/docs/test-cli)
- [Playwright Configuration](https://playwright.dev/docs/test-configuration)
- [Debugging Guide](https://playwright.dev/docs/debug)

---

**Happy Testing! 🚀**
