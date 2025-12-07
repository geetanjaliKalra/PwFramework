/**
 * Staging Environment Configuration
 */

export const stagingConfig = {
  baseURL: "https://staging.expandtesting.com",
  apiURL: "https://staging-api.example.com",
  timeout: 30000,
  retries: 1,
  workers: 4,
  screenshot: "only-on-failure",
  video: "retain-on-failure",
  trace: "on-first-retry",
  testUser: {
    username: "staging_user",
    password: "StagingPassword123!",
    email: "staging@example.com",
  },
  testData: {
    invalidUsername: "invalid_staging_user",
    invalidPassword: "WrongPassword",
  },
};

export default stagingConfig;
