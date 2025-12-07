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
