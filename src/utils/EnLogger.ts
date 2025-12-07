/**
 * Logger Utility
 * Provides logging functionality for tests
 */

export enum LogLevel {
  DEBUG = "DEBUG",
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR",
  SUCCESS = "SUCCESS",
}

export class EnLogger {
  private logLevel: LogLevel = LogLevel.INFO;
  private enableConsoleOutput: boolean = true;
  private logHistory: Array<{
    level: LogLevel;
    message: string;
    timestamp: string;
  }> = [];

  constructor(level?: LogLevel, enableConsole: boolean = true) {
    this.logLevel = level || LogLevel.INFO;
    this.enableConsoleOutput = enableConsole;
  }

  /**
   * Log debug message
   */
  debug(message: string): void {
    this.log(LogLevel.DEBUG, message);
  }

  /**
   * Log info message
   */
  info(message: string): void {
    this.log(LogLevel.INFO, message);
  }

  /**
   * Log warning message
   */
  warn(message: string): void {
    this.log(LogLevel.WARN, message);
  }

  /**
   * Log error message
   */
  error(message: string): void {
    this.log(LogLevel.ERROR, message);
  }

  /**
   * Log success message
   */
  success(message: string): void {
    this.log(LogLevel.SUCCESS, message);
  }

  /**
   * Main log method
   */
  private log(level: LogLevel, message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = { level, message, timestamp };
    this.logHistory.push(logEntry);

    if (!this.enableConsoleOutput) {
      return;
    }

    const colorMap: { [key in LogLevel]: string } = {
      [LogLevel.DEBUG]: "\x1b[36m", // Cyan
      [LogLevel.INFO]: "\x1b[0m", // Reset
      [LogLevel.WARN]: "\x1b[33m", // Yellow
      [LogLevel.ERROR]: "\x1b[31m", // Red
      [LogLevel.SUCCESS]: "\x1b[32m", // Green
    };

    const color = colorMap[level];
    const reset = "\x1b[0m";
    console.log(`${color}[${timestamp}] [${level}] ${message}${reset}`);
  }

  /**
   * Get log history
   */
  getLogHistory(): Array<{
    level: LogLevel;
    message: string;
    timestamp: string;
  }> {
    return this.logHistory;
  }

  /**
   * Clear log history
   */
  clearHistory(): void {
    this.logHistory = [];
  }

  /**
   * Set log level
   */
  setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  /**
   * Export logs to file
   */
  exportLogs(filePath: string): void {
    const fs = require("fs");
    fs.writeFileSync(filePath, JSON.stringify(this.logHistory, null, 2));
    console.log(`Logs exported to: ${filePath}`);
  }
}

export default new EnLogger(LogLevel.INFO, true);
