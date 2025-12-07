/**
 * Test Data Helper
 * Load and manage test data from JSON and CSV files
 */
import fs from "fs";
import path from "path";
import csv from "csv-parse/sync";

export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  status: string;
}

export interface Product {
  id: string;
  productName: string;
  category: string;
  price: number;
  stock: number;
  status: string;
}

export class TestDataHelper {
  private testDataDir = path.join(__dirname, "../testdata");

  /**
   * Load users from JSON file
   */
  loadUsers(): User[] {
    const filePath = path.join(this.testDataDir, "users.json");
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as User[];
  }

  /**
   * Get specific user by username
   */
  getUserByUsername(username: string): User | undefined {
    const users = this.loadUsers();
    return users.find((user) => user.username === username);
  }

  /**
   * Get active users
   */
  getActiveUsers(): User[] {
    const users = this.loadUsers();
    return users.filter((user) => user.status === "active");
  }

  /**
   * Get admin users
   */
  getAdminUsers(): User[] {
    const users = this.loadUsers();
    return users.filter((user) => user.role === "admin");
  }

  /**
   * Load products from CSV file
   */
  loadProducts(): Product[] {
    const filePath = path.join(this.testDataDir, "products.csv");
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const records = csv.parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
    });

    return records.map((record: any) => ({
      id: record.id,
      productName: record.productName,
      category: record.category,
      price: parseFloat(record.price),
      stock: parseInt(record.stock),
      status: record.status,
    }));
  }

  /**
   * Get products by category
   */
  getProductsByCategory(category: string): Product[] {
    const products = this.loadProducts();
    return products.filter((product) => product.category === category);
  }

  /**
   * Get active products
   */
  getActiveProducts(): Product[] {
    const products = this.loadProducts();
    return products.filter((product) => product.status === "active");
  }

  /**
   * Get product by name
   */
  getProductByName(name: string): Product | undefined {
    const products = this.loadProducts();
    return products.find((product) => product.productName === name);
  }

  /**
   * Get products with price range
   */
  getProductsByPriceRange(minPrice: number, maxPrice: number): Product[] {
    const products = this.loadProducts();
    return products.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    );
  }

  /**
   * Get out of stock products
   */
  getOutOfStockProducts(): Product[] {
    const products = this.loadProducts();
    return products.filter((product) => product.stock === 0);
  }
}

export default new TestDataHelper();
