/**
 * Environment Configuration
 * Load environment variables based on environment
 */

export const envConfig = {
  dev: {
    baseURL: "https://practice.expandtesting.com",
    apiURL: "https://api.dev.example.com",
    timeout: 30000,
  },
  staging: {
    baseURL: "https://staging.expandtesting.com",
    apiURL: "https://api.staging.example.com",
    timeout: 30000,
  },
  production: {
    baseURL: "https://practice.expandtesting.com",
    apiURL: "https://api.example.com",
    timeout: 60000,
  },
};

const environment = (process.env.ENV || "dev") as keyof typeof envConfig;

export const config = envConfig[environment];
export default config;
