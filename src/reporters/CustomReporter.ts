/**
 * Custom Reporter
 * Generates custom test reports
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

export class CustomReporter implements Reporter {
  private results: {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    tests: Array<{
      title: string;
      status: string;
      duration: number;
    }>;
  } = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    tests: [],
  };

  onTestEnd(test: TestCase, result: TestResult): void {
    this.results.total++;
    this.results.tests.push({
      title: test.title,
      status: result.status,
      duration: result.duration,
    });

    if (result.status === "passed") {
      this.results.passed++;
    } else if (result.status === "failed") {
      this.results.failed++;
    } else if (result.status === "skipped") {
      this.results.skipped++;
    }
  }

  async onEnd(result: FullResult): Promise<void> {
    const reportPath = path.join("test-results", "custom-report.json");

    // Ensure directory exists
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });

    // Write report
    fs.writeFileSync(reportPath, JSON.stringify(this.results, null, 2));

    console.log(`\n${"=".repeat(50)}`);
    console.log("TEST EXECUTION SUMMARY");
    console.log(`${"=".repeat(50)}`);
    console.log(`Total Tests: ${this.results.total}`);
    console.log(`✓ Passed: ${this.results.passed}`);
    console.log(`✗ Failed: ${this.results.failed}`);
    console.log(`⊘ Skipped: ${this.results.skipped}`);
    console.log(`${"=".repeat(50)}\n`);
  }
}

export default CustomReporter;
