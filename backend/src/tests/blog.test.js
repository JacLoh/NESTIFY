const request = require("supertest");
const app = require("../app");
const jwt = require("jsonwebtoken");

const mockUser = { id: 3 }; // Use a real user ID from your database
const token = jwt.sign(mockUser, process.env.JWT_SECRET || "secret123");

describe("POST /api/blogs", () => {
  it("should create a new blog", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userId: mockUser.id,
        title: "Test Blog from Jest",
        type: "Finance",
        description: "This is a test blog description",
        image_url: "/test-image.jpg",
      });

    expect(response.statusCode).toBe(201); // 201 = good
    expect(response.body).toHaveProperty("blog_id");
  });

  it("should fail without a title", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)  // Add this line
      .send({
        userId: mockUser.id,
        // title: "", // no valid title
        type: "Finance",
        description: "Should fail",
        image_url: "/fail.jpg",
      });

    expect(response.statusCode).toBe(400); // 400 = bad
    expect(response.body.message).toContain("Title is required");
  });

  it("should fail without a type", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)  // Add this line
      .send({
        userId: mockUser.id,
        title: "hello",
        // type: "Finance", // category is invalid / not selected
        description: "Should fail",
        image_url: "/fail.jpg",
      });

      expect(response.statusCode).toBe(400);
      expect(response.body.message).toContain("Type is required");
  });
  
  it("should fail without a description", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)  // Add this line
      .send({
        userId: mockUser.id,
        title: "hello",
        type: "Finance", 
        // description: "Should fail", // description is not included
        image_url: "/fail.jpg",
      });

      expect(response.statusCode).toBe(400);
      expect(response.body.message).toContain("Description is required");
  });

  it("should fail without a description", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)  // Add this line
      .send({
        userId: mockUser.id,
        title: "hello",
        type: "Finance", 
        description: "test test", 
        // image_url: "/fail.jpg",// image is not included
      });

      expect(response.statusCode).toBe(400);
      expect(response.body.message).toContain("Image_url is required");
  });


});
