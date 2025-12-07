/**
 * API Utilities
 * Helper methods for API interactions
 */
import { APIRequestContext } from "@playwright/test";

export class APIUtils {
  readonly request: APIRequestContext;
  readonly baseURL: string;

  constructor(request: APIRequestContext, baseURL = "https://api.example.com") {
    this.request = request;
    this.baseURL = baseURL;
  }

  /**
   * GET request
   */
  async getRequest(endpoint: string) {
    const response = await this.request.get(`${this.baseURL}${endpoint}`);
    return response.json();
  }

  /**
   * POST request
   */
  async postRequest(endpoint: string, data: object) {
    const response = await this.request.post(`${this.baseURL}${endpoint}`, {
      data,
    });
    return response.json();
  }

  /**
   * PUT request
   */
  async putRequest(endpoint: string, data: object) {
    const response = await this.request.put(`${this.baseURL}${endpoint}`, {
      data,
    });
    return response.json();
  }

  /**
   * DELETE request
   */
  async deleteRequest(endpoint: string) {
    const response = await this.request.delete(`${this.baseURL}${endpoint}`);
    return response.json();
  }

  /**
   * Request with authentication header
   */
  async requestWithAuth(
    method: string,
    endpoint: string,
    token: string,
    data?: object
  ) {
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    let response;
    if (method.toUpperCase() === "GET") {
      response = await this.request.get(`${this.baseURL}${endpoint}`, {
        headers,
      });
    } else if (method.toUpperCase() === "POST") {
      response = await this.request.post(`${this.baseURL}${endpoint}`, {
        headers,
        data,
      });
    } else if (method.toUpperCase() === "PUT") {
      response = await this.request.put(`${this.baseURL}${endpoint}`, {
        headers,
        data,
      });
    } else if (method.toUpperCase() === "DELETE") {
      response = await this.request.delete(`${this.baseURL}${endpoint}`, {
        headers,
      });
    }

    return response?.json();
  }
}

export default APIUtils;
