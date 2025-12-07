import { test, expect } from "../fixtures/db.fixture";

/**
 * Database Tests
 * Tests for database operations and data validation
 * Uses custom database fixture for setup/teardown
 */

test.describe("Database Tests", () => {
  test("[SMOKE] Connect to database and verify connection", async ({ db }) => {
    // Arrange & Act & Assert
    expect(db.isConnected_status()).toBe(true);
  });

  test("Get all users from database", async ({ db }) => {
    // Arrange & Act
    const users = await db.getAll("users");

    // Assert
    expect(users).toBeDefined();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
  });

  test("Get user by ID from database", async ({ db }) => {
    // Arrange & Act
    const user = await db.getById("users", 1);

    // Assert
    expect(user).toBeDefined();
    expect(user.id).toBe(1);
    expect(user.username).toBe("practice");
  });

  test("Get product count from database", async ({ db }) => {
    // Arrange & Act
    const count = await db.getCount("products");

    // Assert
    expect(count).toBeGreaterThan(0);
    expect(typeof count).toBe("number");
  });

  test("Insert new product into database", async ({ db }) => {
    // Arrange
    const newProduct = {
      name: "Test Product",
      category: "Test Category",
      price: 99.99,
      stock: 100,
    };

    // Act
    const inserted = await db.insert("products", newProduct);

    // Assert
    expect(inserted).toBeDefined();
    expect(inserted.id).toBeTruthy();
    expect(inserted.name).toBe("Test Product");
    expect(inserted.price).toBe(99.99);
  });

  test("Update product in database", async ({ db }) => {
    // Arrange
    const updateData = { stock: 500, price: 1299.99 };

    // Act
    const updated = await db.update("products", 1, updateData);

    // Assert
    expect(updated).toBeDefined();
    expect(updated.stock).toBe(500);
    expect(updated.price).toBe(1299.99);
  });

  test("Delete product from database", async ({ db }) => {
    // Arrange
    const initialCount = await db.getCount("products");

    // Act
    const deleted = await db.delete("products", 1);

    // Assert
    expect(deleted).toBe(true);
    const newCount = await db.getCount("products");
    expect(newCount).toBe(initialCount - 1);
  });

  test("Find records by condition in database", async ({ db }) => {
    // Arrange & Act
    const electronics = await db.findBy("products", {
      category: "Electronics",
    });

    // Assert
    expect(Array.isArray(electronics)).toBe(true);
    expect(electronics.length).toBeGreaterThan(0);
    electronics.forEach((product) => {
      expect(product.category).toBe("Electronics");
    });
  });

  test("Clear table and verify records are removed", async ({ db }) => {
    // Arrange
    const initialCount = await db.getCount("orders");
    expect(initialCount).toBeGreaterThan(0);

    // Act
    await db.clearTable("orders");

    // Assert
    const newCount = await db.getCount("orders");
    expect(newCount).toBe(0);
  });

  test("[REGRESSION] Reset database to initial state", async ({ db }) => {
    // Arrange
    const initialUserCount = await db.getCount("users");

    // Act
    await db.resetAll();

    // Assert
    const resetCount = await db.getCount("users");
    expect(resetCount).toBe(initialUserCount);
  });

  test("Get all orders and verify structure", async ({ db }) => {
    // Arrange & Act
    const orders = await db.getAll("orders");

    // Assert
    expect(orders).toBeDefined();
    expect(Array.isArray(orders)).toBe(true);
    orders.forEach((order) => {
      expect(order).toHaveProperty("id");
      expect(order).toHaveProperty("userId");
      expect(order).toHaveProperty("productId");
      expect(order).toHaveProperty("quantity");
      expect(order).toHaveProperty("total");
      expect(order).toHaveProperty("status");
    });
  });

  test("Execute custom database query", async ({ db }) => {
    // Arrange & Act
    const result = await db.query("SELECT * FROM users WHERE id = $1", [1]);

    // Assert
    expect(result).toBeDefined();
    expect(result).toHaveProperty("rows");
    expect(result).toHaveProperty("rowCount");
    expect(result).toHaveProperty("command");
  });

  test("Find inactive users in database", async ({ db }) => {
    // Arrange & Act
    const inactiveUsers = await db.findBy("users", { status: "inactive" });

    // Assert
    expect(Array.isArray(inactiveUsers)).toBe(true);
    inactiveUsers.forEach((user) => {
      expect(user.status).toBe("inactive");
    });
  });

  test("Verify user has admin role", async ({ db }) => {
    // Arrange & Act
    const user = await db.getById("users", 1);

    // Assert
    expect(user).toBeDefined();
    expect(user.role).toBe("admin");
  });

  test("Get all products with price filtering", async ({ db }) => {
    // Arrange & Act
    const products = await db.getAll("products");
    const expensiveProducts = products.filter((p: any) => p.price > 100);

    // Assert
    expect(Array.isArray(expensiveProducts)).toBe(true);
    expensiveProducts.forEach((product: any) => {
      expect(product.price).toBeGreaterThan(100);
    });
  });

  test("Verify database maintains data integrity after insert", async ({
    db,
  }) => {
    // Arrange
    const countBefore = await db.getCount("products");

    // Act
    await db.insert("products", {
      name: "Integrity Test",
      category: "Test",
      price: 50,
      stock: 10,
    });

    // Assert
    const countAfter = await db.getCount("products");
    expect(countAfter).toBe(countBefore + 1);
  });
});
