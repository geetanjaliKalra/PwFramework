import { test, expect } from "@playwright/test";
import EnLogger from "../src/utils/EnLogger";

test.describe("@smoke Utility Functions Tests", () => {
  test("should perform calculations using fixture utilities", async ({}) => {
    // Test basic utility functionality
    EnLogger.info("Starting utility tests");

    const addition = 5 + 3;
    expect(addition).toBe(8);
    EnLogger.success("Addition calculation passed");

    const multiplication = 4 * 3;
    expect(multiplication).toBe(12);
    EnLogger.success("Multiplication calculation passed");

    const subtraction = 10 - 4;
    expect(subtraction).toBe(6);
    EnLogger.success("Subtraction calculation passed");

    EnLogger.info("All utility tests completed");
  });

  test("should format strings correctly", async ({}) => {
    EnLogger.info("Starting string formatting tests");

    const email = "test@example.com";
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    expect(isValidEmail).toBeTruthy();
    EnLogger.success("Email validation passed");
  });

  test("should handle date operations", async ({}) => {
    EnLogger.info("Starting date operation tests");

    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

    expect(tomorrow.getDate()).toBe(today.getDate() + 1);
    EnLogger.success("Date calculation passed");
  });
});

test.describe("@regression Logging Tests", () => {
  test("should log messages with different levels", async ({}) => {
    EnLogger.debug("Debug message");
    EnLogger.info("Info message");
    EnLogger.warn("Warning message");
    EnLogger.error("Error message");
    EnLogger.success("Success message");

    const history = EnLogger.getLogHistory();
    expect(history.length).toBeGreaterThan(0);
  });

  test("should maintain log history", async ({}) => {
    const initialCount = EnLogger.getLogHistory().length;

    EnLogger.info("Test log entry 1");
    EnLogger.info("Test log entry 2");
    EnLogger.info("Test log entry 3");

    const finalCount = EnLogger.getLogHistory().length;
    expect(finalCount).toBe(initialCount + 3);
  });
});
