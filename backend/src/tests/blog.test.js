const request = require("supertest");
const app = require("../app");
const jwt = require("jsonwebtoken");

const mockUser = { id: 3 }; // Use a real user ID from your database
const token = jwt.sign(mockUser, process.env.JWT_SECRET);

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

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("blog_id");
  });

  it("should fail without a token", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .send({
        userId: mockUser.id,
        title: "No token blog",
        type: "Finance",
        description: "Should fail",
        image_url: "/fail.jpg",
      });

    expect(response.statusCode).toBe(401);
  });

  it("should fetch all blogs", async () => {
    const res = await request(app)
      .get("/api/blogs")
      .set("Authorization", `Bearer ${token}`);
  
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should fetch a blog by ID", async () => {
    const createRes = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userId: mockUser.id,
        title: "Another Test Blog",
        type: "Finance",
        description: "A second blog for testing",
        image_url: "/test2.jpg",
      });
  
    const blogId = createRes.body.blog_id;
  
    const res = await request(app)
      .get(`/api/blogs/${blogId}`)
      .set("Authorization", `Bearer ${token}`);
  
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Another Test Blog");
  });
});
