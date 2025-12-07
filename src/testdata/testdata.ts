/**
 * Test Data Management
 * Contains test data for different test scenarios
 */

export const testData = {
  validCredentials: {
    username: "practice",
    password: "SuperSecurePassword!",
  },
  invalidCredentials: {
    username: "invalid_user",
    password: "invalid_password",
  },
  testUser: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
  },
  urls: {
    baseUrl: process.env.BASE_URL || "https://practice.expandtesting.com",
    loginUrl: "/login",
    dashboardUrl: "/dashboard",
    componentsUrl: "/components",
  },
};

export default testData;
