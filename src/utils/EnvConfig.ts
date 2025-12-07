/**
 * Environment Configuration Helper
 * Load and manage environment-specific configurations
 */
import { envConfig } from "./env.config";
import stagingConfig from "./env-staging";

export interface IEnvConfig {
  baseURL: string;
  apiURL: string;
  timeout: number;
  retries?: number;
  workers?: number;
  screenshot?: string;
  video?: string;
  trace?: string;
}

export class EnvConfigHelper {
  private currentEnv: string;
  private config: IEnvConfig;

  constructor(environment?: string) {
    this.currentEnv = environment || process.env.ENV || "dev";
    this.config = this.loadConfig();
  }

  /**
   * Load configuration based on environment
   */
  private loadConfig(): IEnvConfig {
    switch (this.currentEnv) {
      case "staging":
        return stagingConfig;
      case "production":
        return envConfig.production;
      case "dev":
      default:
        return envConfig.dev;
    }
  }

  /**
   * Get base URL
   */
  getBaseURL(): string {
    return this.config.baseURL;
  }

  /**
   * Get API URL
   */
  getAPIURL(): string {
    return this.config.apiURL;
  }

  /**
   * Get timeout
   */
  getTimeout(): number {
    return this.config.timeout;
  }

  /**
   * Get complete config
   */
  getConfig(): IEnvConfig {
    return this.config;
  }

  /**
   * Set environment
   */
  setEnvironment(env: string): void {
    this.currentEnv = env;
    this.config = this.loadConfig();
  }

  /**
   * Get current environment
   */
  getCurrentEnvironment(): string {
    return this.currentEnv;
  }

  /**
   * Override config value
   */
  overrideConfig(key: keyof IEnvConfig, value: any): void {
    this.config = { ...this.config, [key]: value };
  }
}

export default new EnvConfigHelper();
