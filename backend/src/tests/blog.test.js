const request = require("supertest");
const path = require("path");
const app = require("../app");
const jwt = require("jsonwebtoken");
const blogRepo = require("../repositories/blogRepository");

jest.mock("../repositories/blogRepository");

const mockUser = { id: 3 };
const token = jwt.sign(mockUser, process.env.JWT_SECRET || "secret123");

describe("Blog API Tests (Mocked)", () => {
  beforeEach(() => jest.clearAllMocks());

  it("should create a new blog", async () => {
    blogRepo.createBlog.mockResolvedValue(1);

    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "Test Blog from Jest")
      .field("type", "Finance")
      .field("description", "This is a test blog description")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));

    console.log("Blog creation response:", response.body);
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("blog_id", 1);
  });


  it("should not create blog when title is missing", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "")
      .field("type", "Finance")
      .field("description", "This is a test blog description")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("All fields including image are required.");
  });

  it("should not create blog when type is missing", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "Test Blog")
      .field("type", "")
      .field("description", "This is a test blog description")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("All fields including image are required.");
  });

  it("should not create blog when description is missing", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "Test Blog")
      .field("type", "Finance")
      .field("description", "")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("All fields including image are required.");
  });

  it("should not create blog when image is missing", async () => {
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .field("userId", mockUser.id)
      .field("title", "Test Blog")
      .field("type", "Finance")
      .field("description", "This is a test blog description");
  
    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("All fields including image are required.");
  });

});
