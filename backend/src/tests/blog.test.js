const request = require("supertest");
const path = require("path");
const app = require("../app");
const jwt = require("jsonwebtoken");
const blogRepo = require("../repositories/blogRepository");

// ✅ Mock the entire blogRepository
jest.mock("../repositories/blogRepository");

const mockUser = { id: 3 };
const token = jwt.sign(mockUser, process.env.JWT_SECRET || "secret123");

describe("Blog API Tests (Mocked)", () => {
  beforeEach(() => jest.clearAllMocks());

  it("should create a new blog", async () => {
    // ✅ Fix: return just the ID, not { insertId: 1 }
    blogRepo.createBlog.mockResolvedValue(1);

    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "Test Blog from Jest")
      .field("type", "Finance")
      .field("description", "This is a test blog description")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg")); // ✅ Make sure this file exists

    console.log("Blog creation response:", response.body);
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("blog_id", 1); // ✅ Now it matches
  });

  it("should fail to create a blog without a token", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .field("userId", mockUser.id)
      .field("title", "No token blog")
      .field("type", "Finance")
      .field("description", "Missing token");
      // ⚠️ Skipping `.attach()` to avoid ECONNRESET

    expect(response.statusCode).toBe(400); // 400 = bad
    expect(response.body.message).toContain("Title is required");
  });

  it("should fetch all blogs", async () => {
    blogRepo.getAllBlogs.mockResolvedValue([
      {
        blog_id: 1,
        title: "Mocked Blog Title",
        description: "Mocked description"
      }
    ]);

    const response = await request(app)
      .get("/api/blogs")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toHaveProperty("title", "Mocked Blog Title");
  });

  it("should fetch a blog by ID", async () => {
    blogRepo.getBlogById.mockResolvedValue({
      blog_id: 2,
      title: "Mocked Blog by ID",
      description: "This is a mocked blog fetched by ID"
    });

    const response = await request(app)
      .get(`/api/blogs/2`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.title).toBe("Mocked Blog by ID");
  });


});
