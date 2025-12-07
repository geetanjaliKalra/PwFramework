/**
 * Allure Reporter Configuration
 * Configure Allure report generation with detailed test information
 */
import {
  Reporter,
  FullResult,
  Suite,
  TestCase,
  TestResult,
} from "@playwright/test/reporter";
import fs from "fs";
import path from "path";

export class AllureReporter implements Reporter {
  private allureResultsDir = "test-results/allure-results";

  constructor() {
    // Ensure directory exists
    if (!fs.existsSync(this.allureResultsDir)) {
      fs.mkdirSync(this.allureResultsDir, { recursive: true });
    }
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    // Allure reporter automatically handles test results
    // This is a placeholder for additional custom handling
    console.log(`Test finished: ${test.title} - ${result.status}`);
  }

  async onEnd(result: FullResult): Promise<void> {
    console.log(`\nAllure test results saved to: ${this.allureResultsDir}`);
    console.log(
      `Run 'allure serve ${this.allureResultsDir}' to view the report`
    );
  }
}

export default AllureReporter;
