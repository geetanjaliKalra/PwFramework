import { test, expect } from "@playwright/test";
import { APIUtils } from "../src/utils/APIUtils";

test.describe("@api API Tests", () => {
  let apiUtils: APIUtils;

  test.beforeEach(async ({ request }) => {
    // Initialize API Utils with base URL
    apiUtils = new APIUtils(request, "https://jsonplaceholder.typicode.com");
  });

  test("should get posts from API", async () => {
    // Act
    const posts = await apiUtils.getRequest("/posts");

    // Assert
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
  });

  test("should create a new post", async () => {
    // Arrange
    const newPost = {
      title: "Test Post",
      body: "This is a test post",
      userId: 1,
    };

    // Act
    const response = await apiUtils.postRequest("/posts", newPost);

    // Assert
    expect(response.title).toBe(newPost.title);
    expect(response.body).toBe(newPost.body);
  });

  test("should get specific post by ID", async () => {
    // Act
    const post = await apiUtils.getRequest("/posts/1");

    // Assert
    expect(post.id).toBe(1);
    expect(post.title).toBeDefined();
    expect(post.body).toBeDefined();
  });

  test("should update post", async () => {
    // Arrange
    const updatedPost = {
      title: "Updated Title",
      body: "Updated body",
      userId: 1,
    };

    // Act
    const response = await apiUtils.putRequest("/posts/1", updatedPost);

    // Assert
    expect(response.title).toBe(updatedPost.title);
  });

  test("should delete post", async () => {
    // Act
    const response = await apiUtils.deleteRequest("/posts/1");

    // Assert - Successful deletion returns empty object
    expect(response).toBeDefined();
  });
});
