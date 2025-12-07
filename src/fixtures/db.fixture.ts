import { test as base } from "@playwright/test";

/**
 * Database Fixture
 * Provides database connection and query utilities for test automation
 * Supports setup/teardown operations and data management
 */

type DatabaseFixture = {
  db: DatabaseClient;
};

type QueryResult = {
  rows: any[];
  rowCount: number;
  command: string;
};

class DatabaseClient {
  private connectionString: string;
  private isConnected: boolean = false;
  private mockData: Map<string, any[]> = new Map();

  constructor(connectionString: string) {
    this.connectionString = connectionString;
    this.initializeMockData();
  }

  /**
   * Initialize mock database data
   * In production, replace with actual database client (pg, mysql2, etc.)
   */
  private initializeMockData(): void {
    this.mockData.set("users", [
      {
        id: 1,
        username: "practice",
        email: "practice@example.com",
        role: "admin",
      },
      {
        id: 2,
        username: "testuser",
        email: "testuser@example.com",
        role: "user",
      },
      {
        id: 3,
        username: "guest",
        email: "guest@example.com",
        role: "guest",
      },
    ]);

    this.mockData.set("products", [
      {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 999.99,
        stock: 50,
      },
      {
        id: 2,
        name: "Mouse",
        category: "Accessories",
        price: 29.99,
        stock: 200,
      },
      {
        id: 3,
        name: "Keyboard",
        category: "Accessories",
        price: 79.99,
        stock: 150,
      },
      {
        id: 4,
        name: "Monitor",
        category: "Electronics",
        price: 299.99,
        stock: 75,
      },
    ]);

    this.mockData.set("orders", [
      {
        id: 1,
        userId: 1,
        productId: 1,
        quantity: 1,
        total: 999.99,
        status: "delivered",
      },
      {
        id: 2,
        userId: 2,
        productId: 2,
        quantity: 2,
        total: 59.98,
        status: "pending",
      },
    ]);
  }

  /**
   * Connect to database
   */
  async connect(): Promise<void> {
    try {
      // In production, implement actual database connection
      // Example: const client = new Client(this.connectionString);
      // await client.connect();

      console.log("✅ Database connected");
      this.isConnected = true;
    } catch (error) {
      throw new Error(`Database connection failed: ${error}`);
    }
  }

  /**
   * Disconnect from database
   */
  async disconnect(): Promise<void> {
    try {
      // In production: await client.end();
      console.log("❌ Database disconnected");
      this.isConnected = false;
    } catch (error) {
      throw new Error(`Database disconnection failed: ${error}`);
    }
  }

  /**
   * Execute custom SQL query
   */
  async query(sql: string, params?: any[]): Promise<QueryResult> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    try {
      // In production: const result = await client.query(sql, params);
      // return { rows: result.rows, rowCount: result.rowCount, command: result.command };

      console.log(`📊 Query executed: ${sql}`);
      return {
        rows: [],
        rowCount: 0,
        command: "SELECT",
      };
    } catch (error) {
      throw new Error(`Query execution failed: ${error}`);
    }
  }

  /**
   * Get all records from table
   */
  async getAll(table: string): Promise<any[]> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const data = this.mockData.get(table) || [];
    console.log(`📊 Retrieved ${data.length} records from ${table}`);
    return data;
  }

  /**
   * Get record by ID
   */
  async getById(table: string, id: number): Promise<any> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const data = this.mockData.get(table) || [];
    const record = data.find((r: any) => r.id === id);

    if (!record) {
      throw new Error(`No record found with id ${id} in ${table}`);
    }

    console.log(`📊 Retrieved record from ${table} with id ${id}`);
    return record;
  }

  /**
   * Insert record into table
   */
  async insert(table: string, data: any): Promise<any> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const tableData = this.mockData.get(table) || [];
    const newId = Math.max(...tableData.map((r: any) => r.id || 0)) + 1;
    const newRecord = { id: newId, ...data };

    tableData.push(newRecord);
    this.mockData.set(table, tableData);

    console.log(`📊 Inserted record into ${table}:`, newRecord);
    return newRecord;
  }

  /**
   * Update record in table
   */
  async update(table: string, id: number, data: any): Promise<any> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const tableData = this.mockData.get(table) || [];
    const index = tableData.findIndex((r: any) => r.id === id);

    if (index === -1) {
      throw new Error(`No record found with id ${id} in ${table}`);
    }

    tableData[index] = { ...tableData[index], ...data };
    this.mockData.set(table, tableData);

    console.log(`📊 Updated record in ${table}:`, tableData[index]);
    return tableData[index];
  }

  /**
   * Delete record from table
   */
  async delete(table: string, id: number): Promise<boolean> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const tableData = this.mockData.get(table) || [];
    const index = tableData.findIndex((r: any) => r.id === id);

    if (index === -1) {
      throw new Error(`No record found with id ${id} in ${table}`);
    }

    tableData.splice(index, 1);
    this.mockData.set(table, tableData);

    console.log(`📊 Deleted record from ${table} with id ${id}`);
    return true;
  }

  /**
   * Clear table (delete all records)
   */
  async clearTable(table: string): Promise<void> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    this.mockData.set(table, []);
    console.log(`🗑️ Cleared table: ${table}`);
  }

  /**
   * Reset all tables to initial state
   */
  async resetAll(): Promise<void> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    this.initializeMockData();
    console.log("🔄 Database reset to initial state");
  }

  /**
   * Get connection status
   */
  isConnected_status(): boolean {
    return this.isConnected;
  }

  /**
   * Get record count for table
   */
  async getCount(table: string): Promise<number> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const count = (this.mockData.get(table) || []).length;
    console.log(`📊 Record count in ${table}: ${count}`);
    return count;
  }

  /**
   * Find records by condition
   */
  async findBy(table: string, condition: any): Promise<any[]> {
    if (!this.isConnected) {
      throw new Error("Database not connected");
    }

    const data = this.mockData.get(table) || [];
    const results = data.filter((record: any) => {
      return Object.keys(condition).every(
        (key) => record[key] === condition[key]
      );
    });

    console.log(`📊 Found ${results.length} matching records in ${table}`);
    return results;
  }
}

/**
 * Database Fixture Definition
 * Provides database client to tests
 *
 * Usage:
 * test('Database test', async ({ db }) => {
 *   const users = await db.getAll('users');
 *   expect(users.length).toBeGreaterThan(0);
 * });
 */
export const test = base.extend<DatabaseFixture>({
  db: async ({}, use) => {
    const connectionString =
      process.env.DATABASE_URL || "postgresql://localhost/testdb";
    const db = new DatabaseClient(connectionString);

    // Setup - connect before test
    await db.connect();

    // Provide to test
    await use(db);

    // Cleanup - disconnect after test
    await db.disconnect();
  },
});

export { expect } from "@playwright/test";
