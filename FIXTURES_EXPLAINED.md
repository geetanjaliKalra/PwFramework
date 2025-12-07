# 🧩 Understanding Playwright Fixtures - Comprehensive Guide

## What Are Fixtures?

Fixtures are **reusable, isolated setup and teardown mechanisms** that provide dependencies to tests. Think of them as test utilities that are automatically injected into your test functions.

### Simple Analogy

Imagine you're going to the gym:

- **Without Fixtures**: You arrive at the gym, set up your equipment, work out, clean up, and leave. Every day you repeat this.
- **With Fixtures**: The gym provides equipment, towels, and cleaning crew. You just show up and work out.

---

## Why Use Fixtures?

### 1. **Reusability**

Instead of writing setup code in every test, write it once in a fixture.

```typescript
// ❌ WITHOUT FIXTURE - Setup repeated in every test
test("test 1", async () => {
  const math = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b,
  };

  const result = math.add(5, 3);
  expect(result).toBe(8);
});

test("test 2", async () => {
  const math = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b,
  };

  const result = math.multiply(4, 5);
  expect(result).toBe(20);
});

// ✅ WITH FIXTURE - Setup once, use everywhere
test("test 1", async ({ math }) => {
  const result = math.add(5, 3);
  expect(result).toBe(8);
});

test("test 2", async ({ math }) => {
  const result = math.multiply(4, 5);
  expect(result).toBe(20);
});
```

### 2. **Clean Test Code**

Tests focus on logic, not setup/cleanup.

```typescript
// ✅ Clean and readable
test("calculate sum correctly", async ({ math }) => {
  expect(math.add(10, 20)).toBe(30);
});

// ❌ Cluttered with setup
test("calculate sum correctly", async () => {
  const math = initMath();
  const result = math.add(10, 20);
  cleanup(math);
  expect(result).toBe(30);
});
```

### 3. **Automatic Setup & Teardown**

Fixtures handle initialization and cleanup automatically.

```typescript
// Fixture automatically:
// 1. Sets up before test
// 2. Injects to test
// 3. Cleans up after test
test("example", async ({ math }) => {
  // math is ready to use
  // Auto cleanup happens after test
});
```

### 4. **Isolation**

Each test gets a fresh fixture instance.

```typescript
test("test 1", async ({ math }) => {
  const result = math.add(5, 5); // Gets fresh math instance
});

test("test 2", async ({ math }) => {
  const result = math.add(10, 10); // Gets another fresh math instance
});
// No interference between tests
```

### 5. **Dependency Injection**

Fixtures can depend on other fixtures.

```typescript
test("uses multiple fixtures", async ({ math, loginPage, db }) => {
  // All fixtures injected and ready
  // Dependencies resolved automatically
});
```

### 6. **Scope Control**

Define fixture scope: test, worker, or project.

```typescript
// test scope - fresh for each test (default)
// worker scope - reused across tests in same worker
// project scope - shared across entire test run
```

---

## Math Fixture Deep Dive

### The Math Fixture Code

```typescript
import { test as base } from "@playwright/test";

/**
 * Math Fixture
 * Provides math utility methods for tests
 */
type MathFixture = {
  math: {
    add: (a: number, b: number) => number;
    subtract: (a: number, b: number) => number;
    multiply: (a: number, b: number) => number;
    divide: (a: number, b: number) => number;
  };
};

export const test = base.extend<MathFixture>({
  math: async ({}, use) => {
    const mathUtils = {
      add: (a: number, b: number) => a + b,
      subtract: (a: number, b: number) => a - b,
      multiply: (a: number, b: number) => a * b,
      divide: (a: number, b: number) => {
        if (b === 0) throw new Error("Cannot divide by zero");
        return a / b;
      },
    };

    await use(mathUtils);
  },
});

export { expect } from "@playwright/test";
```

### Breaking It Down

#### 1. **Import Base Test**

```typescript
import { test as base } from "@playwright/test";
```

- `test` is Playwright's base test function
- Renamed to `base` so we can extend it

#### 2. **Define Type**

```typescript
type MathFixture = {
  math: {
    add: (a: number, b: number) => number;
    subtract: (a: number, b: number) => number;
    multiply: (a: number, b: number) => number;
    divide: (a: number, b: number) => number;
  };
};
```

- Defines the shape of the fixture
- `math` property contains the utilities
- Type-safe - TypeScript knows what methods are available

#### 3. **Extend Base Test**

```typescript
export const test = base.extend<MathFixture>({
  // Define fixture implementation
});
```

- Creates new test function with custom fixture
- `<MathFixture>` tells TypeScript the fixture type

#### 4. **Implement Fixture**

```typescript
math: async ({}, use) => {
  const mathUtils = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => {
      if (b === 0) throw new Error("Cannot divide by zero");
      return a / b;
    },
  };

  await use(mathUtils);
};
```

**The Three Phases:**

1. **Setup** (Before `await use()`)

   ```typescript
   // Initialize the math utility object
   const mathUtils = { ... };
   ```

2. **Provide** (The `use()` call)

   ```typescript
   await use(mathUtils); // Inject to test
   ```

3. **Cleanup** (After `await use()`)
   ```typescript
   // Optional cleanup code here
   // (Not needed for math, but could disconnect DB, logout API, etc.)
   ```

#### 5. **Export Custom Test & Expect**

```typescript
export { expect } from "@playwright/test";
```

- Export the new test function so specs can import it
- Also export `expect` for assertions

---

## Using Math Fixture in Spec Files

### Basic Usage

```typescript
import { test, expect } from "../fixtures/math.fixture";

test("add two numbers", async ({ math }) => {
  const result = math.add(5, 3);
  expect(result).toBe(8);
});

test("subtract two numbers", async ({ math }) => {
  const result = math.subtract(10, 4);
  expect(result).toBe(6);
});

test("multiply two numbers", async ({ math }) => {
  const result = math.multiply(4, 5);
  expect(result).toBe(20);
});

test("divide two numbers", async ({ math }) => {
  const result = math.divide(100, 4);
  expect(result).toBe(25);
});
```

### Advanced Usage

#### 1. **Error Handling**

```typescript
test("throw error when dividing by zero", async ({ math }) => {
  expect(() => math.divide(10, 0)).toThrow("Cannot divide by zero");
});
```

#### 2. **Complex Calculations**

```typescript
test("calculate compound formula", async ({ math }) => {
  // Formula: ((10 + 5) * 2) / 3 = 10
  const step1 = math.add(10, 5); // 15
  const step2 = math.multiply(step1, 2); // 30
  const step3 = math.divide(step2, 3); // 10

  expect(step3).toBe(10);
});
```

#### 3. **Multiple Assertions**

```typescript
test("validate all math operations", async ({ math }) => {
  expect(math.add(2, 3)).toBe(5);
  expect(math.subtract(10, 4)).toBe(6);
  expect(math.multiply(3, 4)).toBe(12);
  expect(math.divide(20, 4)).toBe(5);
});
```

#### 4. **Using in Test Groups**

```typescript
test.describe("Math Operations", () => {
  test("addition works correctly", async ({ math }) => {
    expect(math.add(1, 1)).toBe(2);
  });

  test("subtraction works correctly", async ({ math }) => {
    expect(math.subtract(5, 3)).toBe(2);
  });

  test.describe("Division", () => {
    test("divide positive numbers", async ({ math }) => {
      expect(math.divide(10, 2)).toBe(5);
    });

    test("handle division by zero", async ({ math }) => {
      expect(() => math.divide(10, 0)).toThrow();
    });
  });
});
```

#### 5. **With Tags for Filtering**

```typescript
test("[SMOKE] basic math operations", async ({ math }) => {
  expect(math.add(1, 1)).toBe(2);
});

test("[REGRESSION] edge case calculations", async ({ math }) => {
  expect(math.divide(0, 5)).toBe(0);
});

test("[CRITICAL] division by zero", async ({ math }) => {
  expect(() => math.divide(10, 0)).toThrow();
});
```

### Real-World Example

```typescript
import { test, expect } from "../fixtures/math.fixture";

test.describe("Math Fixture Real-World Scenarios", () => {
  test("calculate total price with tax", async ({ math }) => {
    // Product costs $100, tax is 10%
    const basePrice = 100;
    const taxRate = 0.1;

    const tax = math.multiply(basePrice, taxRate); // $10
    const totalPrice = math.add(basePrice, tax); // $110

    expect(totalPrice).toBe(110);
  });

  test("calculate discount and final price", async ({ math }) => {
    // Product: $200, Discount: 20%, Tax: 15%
    const originalPrice = 200;
    const discountRate = 0.2;
    const taxRate = 0.15;

    const discountAmount = math.multiply(originalPrice, discountRate); // $40
    const priceAfterDiscount = math.subtract(originalPrice, discountAmount); // $160
    const tax = math.multiply(priceAfterDiscount, taxRate); // $24
    const finalPrice = math.add(priceAfterDiscount, tax); // $184

    expect(finalPrice).toBe(184);
  });

  test("calculate average score", async ({ math }) => {
    const score1 = 85;
    const score2 = 90;
    const score3 = 95;

    const total = math.add(math.add(score1, score2), score3); // 270
    const average = math.divide(total, 3); // 90

    expect(average).toBe(90);
  });

  test("calculate compound interest", async ({ math }) => {
    // Principal: $1000, Rate: 5%, Time: 2 years
    const principal = 1000;
    const rate = 0.05;
    const time = 2;

    const interest = math.multiply(math.multiply(principal, rate), time); // $100

    const totalAmount = math.add(principal, interest); // $1100

    expect(totalAmount).toBe(1100);
  });

  test("[REGRESSION] handle negative numbers", async ({ math }) => {
    expect(math.add(-5, 3)).toBe(-2);
    expect(math.subtract(-10, -5)).toBe(-5);
    expect(math.multiply(-4, 5)).toBe(-20);
    expect(math.divide(-20, 4)).toBe(-5);
  });

  test("[CRITICAL] verify error on division by zero", async ({ math }) => {
    expect(() => math.divide(100, 0)).toThrow("Cannot divide by zero");
  });
});
```

---

## Fixture Lifecycle Visualization

```
┌─────────────────────────────────────────────┐
│         Test Execution Flow                 │
└─────────────────────────────────────────────┘

    ┌──────────────────────┐
    │  Test 1 Starts       │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Fixture Setup       │
    │  (Create mathUtils)  │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Inject to Test      │
    │  ({ math }) =>       │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Test Code Runs      │
    │  math.add(5, 3)      │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Fixture Cleanup     │
    │  (Optional)          │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Test 1 Ends         │
    └──────────────────────┘
            ↓
    ┌──────────────────────┐
    │  Test 2 Starts       │
    │  (Fresh fixture!)    │
    └──────────────────────┘
```

---

## Common Fixture Patterns

### Pattern 1: Simple Utility

```typescript
export const test = base.extend({
  math: async ({}, use) => {
    await use({
      add: (a, b) => a + b,
      // ...
    });
  },
});
```

### Pattern 2: Class Instance

```typescript
export const test = base.extend({
  apiClient: async ({}, use) => {
    const client = new APIClient();
    await use(client);
    // Cleanup optional
  },
});
```

### Pattern 3: With Setup & Cleanup

```typescript
export const test = base.extend({
  database: async ({}, use) => {
    // Setup
    const db = new Database();
    await db.connect();

    // Provide
    await use(db);

    // Cleanup
    await db.disconnect();
  },
});
```

### Pattern 4: Dependent Fixtures

```typescript
type CustomFixtures = {
  math: MathUtils;
  calculator: Calculator;
};

export const test = base.extend<CustomFixtures>({
  math: async ({}, use) => {
    await use(mathUtils);
  },
  calculator: async ({ math }, use) => {
    // Depends on math
    const calc = new Calculator(math);
    await use(calc);
  },
});
```

---

## Benefits Summary Table

| Aspect               | Without Fixture           | With Fixture          |
| -------------------- | ------------------------- | --------------------- |
| **Code Repetition**  | High - setup in each test | Low - once in fixture |
| **Test Readability** | Cluttered                 | Clean                 |
| **Maintenance**      | Hard - change everywhere  | Easy - change once    |
| **Isolation**        | Manual cleanup required   | Automatic             |
| **Reusability**      | Low                       | High                  |
| **Type Safety**      | No                        | Yes (TypeScript)      |
| **Setup/Teardown**   | Manual                    | Automatic             |

---

## Example Comparison: Before & After

### Before Fixture

```typescript
import { test, expect } from "@playwright/test";

test("test 1", async () => {
  const math = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b === 0 ? null : a / b),
  };

  const result = math.add(5, 3);
  expect(result).toBe(8);
});

test("test 2", async () => {
  const math = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b === 0 ? null : a / b),
  };

  const result = math.multiply(4, 5);
  expect(result).toBe(20);
});

test("test 3", async () => {
  const math = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b === 0 ? null : a / b),
  };

  const result = math.divide(100, 4);
  expect(result).toBe(25);
});
```

### After Fixture

```typescript
import { test, expect } from "../fixtures/math.fixture";

test("test 1", async ({ math }) => {
  expect(math.add(5, 3)).toBe(8);
});

test("test 2", async ({ math }) => {
  expect(math.multiply(4, 5)).toBe(20);
});

test("test 3", async ({ math }) => {
  expect(math.divide(100, 4)).toBe(25);
});
```

**Differences:**

- ✅ 70% less code
- ✅ No duplication
- ✅ Easy to modify (change once, affects all tests)
- ✅ Better readability

---

## Key Takeaways

### Why Fixtures?

1. **DRY Principle** - Don't Repeat Yourself
2. **Separation of Concerns** - Setup separate from test logic
3. **Reusability** - Write once, use many times
4. **Maintainability** - Change once, affects all tests
5. **Isolation** - Each test gets fresh state
6. **Type Safety** - Full TypeScript support

### Math Fixture Shows

- Simple fixture structure
- Setup phase (create utilities)
- Injection phase (pass to test)
- Automatic cleanup (implicit)
- Type-safe interface
- Easy to extend

### In Spec Files

- Import fixture instead of base test
- Destructure fixture in test function
- Use injected utilities directly
- Focus on test logic, not setup

---

## Real-World Fixtures in This Framework

| Fixture      | Purpose        | Setup               | Cleanup       |
| ------------ | -------------- | ------------------- | ------------- |
| **Main**     | Page objects   | Instantiate classes | N/A           |
| **Base**     | Browser config | Initialize browser  | Close browser |
| **Math**     | Calculations   | Create utilities    | N/A           |
| **API Auth** | API testing    | Login & get token   | Logout        |
| **Database** | DB testing     | Connect to DB       | Disconnect    |

---

## Next Steps

1. **Use Math Fixture** - Try the examples in your tests
2. **Create Custom Fixture** - Build your own for your needs
3. **Combine Fixtures** - Use multiple fixtures in one test
4. **Explore Scopes** - Learn about test, worker, and project scopes
5. **Advanced Patterns** - Dependency injection and composition

---

**Fixtures are the foundation of maintainable, scalable test automation!** 🚀
