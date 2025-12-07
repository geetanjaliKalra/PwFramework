# 🧩 Custom Fixtures Guide

Complete guide to all custom fixtures in the Playwright framework.

## Overview

Fixtures are reusable setup/teardown utilities that provide dependencies to tests. This framework includes **5 custom fixtures** for comprehensive test automation.

---

## 📦 Available Fixtures

### 1. **Main Fixtures** (`fixtures.ts`)

Provides Page Objects for UI automation tests.

```typescript
import { test, expect } from "../fixtures/fixtures";

test("UI test example", async ({
  loginPage,
  dashboardPage,
  componentsPage,
}) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login("practice", "SuperSecurePassword!");
  const welcomeMsg = await dashboardPage.getWelcomeMessage();
  expect(welcomeMsg).toContain("Welcome");
});
```

**Available Page Objects:**

- `loginPage` - LoginPage instance
- `dashboardPage` - DashboardPage instance
- `componentsPage` - ComponentsPage instance

---

### 2. **Base Fixture** (`base.fixture.ts`)

Setup and teardown configurations for all tests.

```typescript
import { test, expect } from "../fixtures/base.fixture";

test("test with base setup", async ({ page }) => {
  // Base setup has already run
  await page.goto("https://example.com");
  // Base teardown will run automatically
});
```

**Features:**

- Pre-test setup
- Post-test cleanup
- Automatic browser context management

---

### 3. **Math Fixture** (`math.fixture.ts`)

Custom math utilities for calculation-based tests.

```typescript
import { test, expect } from "../fixtures/math.fixture";

test("math operations", async ({ math }) => {
  expect(math.add(5, 3)).toBe(8);
  expect(math.multiply(4, 5)).toBe(20);
  expect(math.divide(100, 4)).toBe(25);
});
```

**Available Methods:**

- `add(a, b)` - Addition
- `subtract(a, b)` - Subtraction
- `multiply(a, b)` - Multiplication
- `divide(a, b)` - Division

---

### 4. **API Auth Fixture** (`api.fixture.ts`) ✨ NEW

Provides authenticated API client with token management.

```typescript
import { test, expect } from "../fixtures/api.fixture";

test("authenticated API request", async ({ apiAuth }) => {
  // Login and get token
  const token = await apiAuth.login("practice", "SuperSecurePassword!");
  expect(token).toBeTruthy();

  // Make authenticated request
  const data = await apiAuth.getWithAuth("/api/users/profile");
  expect(data).toBeDefined();

  // Logout (automatic in fixture cleanup)
});
```

**Available Methods:**

- `login(username, password)` - Authenticate and get token
- `getWithAuth(endpoint)` - GET with authentication
- `postWithAuth(endpoint, body)` - POST with authentication
- `putWithAuth(endpoint, body)` - PUT with authentication
- `deleteWithAuth(endpoint)` - DELETE with authentication
- `refreshToken()` - Refresh JWT token
- `logout()` - Clear authentication
- `getToken()` - Get current token
- `setToken(token)` - Set token manually
- `isAuthenticated()` - Check auth status
- `getAPIUtils()` - Get raw API client

**Use Cases:**

- API authentication testing
- Authorized API requests
- Token refresh validation
- Session management

---

### 5. **Database Fixture** (`db.fixture.ts`) ✨ NEW

Provides database client with CRUD operations.

```typescript
import { test, expect } from "../fixtures/db.fixture";

test("database operations", async ({ db }) => {
  // Get all records
  const users = await db.getAll("users");
  expect(users.length).toBeGreaterThan(0);

  // Insert new record
  const newUser = await db.insert("users", {
    username: "newuser",
    email: "new@example.com",
  });
  expect(newUser.id).toBeTruthy();

  // Update record
  await db.update("users", newUser.id, { email: "updated@example.com" });

  // Delete record
  await db.delete("users", newUser.id);
});
```

**Available Methods:**

- `connect()` - Connect to database
- `disconnect()` - Close connection
- `query(sql, params)` - Execute custom SQL
- `getAll(table)` - Get all records from table
- `getById(table, id)` - Get record by ID
- `insert(table, data)` - Insert new record
- `update(table, id, data)` - Update record
- `delete(table, id)` - Delete record
- `clearTable(table)` - Clear all records
- `resetAll()` - Reset to initial state
- `getCount(table)` - Get record count
- `findBy(table, condition)` - Find records by condition
- `isConnected_status()` - Check connection status

**Use Cases:**

- Database testing
- Test data setup/teardown
- Data validation
- Query testing

---

## 🔄 Fixture Lifecycle

### Setup Phase (Before Test)

```
Test Start
    ↓
Fixture Setup
    ├─ Connect to resources
    ├─ Initialize data
    └─ Inject to test
    ↓
Test Runs
```

### Cleanup Phase (After Test)

```
Test Ends
    ↓
Fixture Cleanup
    ├─ Clear data
    ├─ Disconnect
    └─ Reset state
    ↓
Next Test
```

---

## 📝 Test Examples

### UI Test with Page Objects

```typescript
import { test, expect } from "../fixtures/fixtures";

test("complete login flow", async ({ loginPage, dashboardPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername("practice");
  await loginPage.enterPassword("SuperSecurePassword!");
  await loginPage.clickLoginButton();

  const message = await dashboardPage.getWelcomeMessage();
  expect(message).toContain("Welcome");
});
```

### API Test with Authentication

```typescript
import { test, expect } from "../fixtures/api.fixture";

test("create user via API", async ({ apiAuth }) => {
  await apiAuth.login("practice", "SuperSecurePassword!");

  const newUser = await apiAuth.postWithAuth("/api/users", {
    username: "testuser",
    email: "test@example.com",
  });

  expect(newUser.id).toBeTruthy();
  expect(newUser.username).toBe("testuser");
});
```

### Database Test with CRUD

```typescript
import { test, expect } from "../fixtures/db.fixture";

test("database CRUD operations", async ({ db }) => {
  // Create
  const product = await db.insert("products", {
    name: "Test Product",
    price: 99.99,
  });

  // Read
  const retrieved = await db.getById("products", product.id);
  expect(retrieved.name).toBe("Test Product");

  // Update
  const updated = await db.update("products", product.id, {
    price: 89.99,
  });
  expect(updated.price).toBe(89.99);

  // Delete
  await db.delete("products", product.id);
});
```

### Math Fixture Example

```typescript
import { test, expect } from "../fixtures/math.fixture";

test("math calculations", async ({ math }) => {
  const sum = math.add(10, 20);
  const product = math.multiply(sum, 2);
  const result = math.divide(product, 5);

  expect(result).toBe(12);
});
```

### Combined Fixtures

```typescript
import { test, expect } from "../fixtures/fixtures";

test("UI + API combined test", async ({ loginPage, dashboardPage, page }) => {
  // UI Actions
  await loginPage.navigateToLoginPage();
  await loginPage.login("practice", "SuperSecurePassword!");

  // Get session info
  const sessionId = await page.evaluate(() => document.cookie.split("=")[1]);

  expect(sessionId).toBeTruthy();
});
```

---

## 🛠️ Fixture Configuration

### Environment Variables

Set these in `.env` file for fixture configuration:

```env
# API Fixture
API_BASE_URL=https://api.expandtesting.com
API_TIMEOUT=30000

# Database Fixture
DATABASE_URL=postgresql://localhost/testdb
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=testdb
```

### Custom Configuration

Each fixture can be customized:

```typescript
// Override base URL for API fixture
process.env.API_BASE_URL = "https://custom-api.example.com";

// Override database connection
process.env.DATABASE_URL = "postgresql://custom/db";
```

---

## 🔌 Composing Fixtures

Create composite fixtures combining multiple fixtures:

```typescript
import { test as apiTest } from "../fixtures/api.fixture";
import { test as dbTest } from "../fixtures/db.fixture";

// Custom fixture combining API auth + Database
const compositeTest = apiTest.extend({
  db: async ({ db }, use) => {
    await use(db);
  },
});

compositeTest("API + DB test", async ({ apiAuth, db }) => {
  // Use both fixtures
  await apiAuth.login("practice", "password");
  const users = await db.getAll("users");
});
```

---

## 🧪 Testing Fixtures

### Test Fixture Isolation

```typescript
test("each test gets fresh fixture", async ({ db }) => {
  const count = await db.getCount("users");
  // count is always consistent due to resetAll()
});

test("next test also gets fresh fixture", async ({ db }) => {
  const count = await db.getCount("users");
  // Same fresh state
});
```

### Fixture Dependency

```typescript
test("fixture dependencies", async ({ loginPage, dashboardPage }) => {
  // Both fixtures initialized before test
  // Cleanup happens after test
  // Order is maintained
});
```

---

## 📊 Fixture Comparison

| Feature             | Main | Base | Math | API Auth | Database |
| ------------------- | ---- | ---- | ---- | -------- | -------- |
| Page Objects        | ✅   | ✅   | ❌   | ❌       | ❌       |
| Setup/Teardown      | ✅   | ✅   | ✅   | ✅       | ✅       |
| API Operations      | ❌   | ❌   | ❌   | ✅       | ❌       |
| Auth Management     | ❌   | ❌   | ❌   | ✅       | ❌       |
| Database Operations | ❌   | ❌   | ❌   | ❌       | ✅       |
| Math Operations     | ❌   | ❌   | ✅   | ❌       | ❌       |
| Auto Cleanup        | ✅   | ✅   | ✅   | ✅       | ✅       |

---

## 🚀 Best Practices

### 1. Choose Right Fixture

- UI tests → Use `fixtures.ts`
- API tests → Use `api.fixture.ts`
- DB tests → Use `db.fixture.ts`

### 2. Proper Cleanup

```typescript
test("with proper cleanup", async ({ db }) => {
  // Fixture auto-disconnects after test
  // No manual cleanup needed
});
```

### 3. Error Handling

```typescript
test("handle fixture errors", async ({ apiAuth }) => {
  try {
    await apiAuth.login("invalid", "invalid");
  } catch (error) {
    // Handle error gracefully
  }
});
```

### 4. Fixture Isolation

```typescript
test.describe("isolated tests", () => {
  test("test 1", async ({ db }) => {
    // Fresh database state
  });

  test("test 2", async ({ db }) => {
    // Another fresh database state
  });
});
```

---

## 📚 Related Files

- `src/fixtures/fixtures.ts` - Main fixture definition
- `src/fixtures/base.fixture.ts` - Base setup/teardown
- `src/fixtures/math.fixture.ts` - Math utilities
- `src/fixtures/api.fixture.ts` - API authentication
- `src/fixtures/db.fixture.ts` - Database operations
- `tests/specs/api-auth.spec.ts` - API auth test examples
- `tests/specs/database.spec.ts` - Database test examples

---

## 🎓 Summary

This framework provides **5 powerful fixtures** for:

- ✅ UI Automation (Page Objects)
- ✅ API Testing (Authentication)
- ✅ Database Testing (CRUD Operations)
- ✅ Mathematical Operations
- ✅ Base Configuration

Each fixture handles setup/teardown automatically, making tests cleaner and more maintainable.

---

**Start using fixtures to supercharge your test automation! 🚀**
