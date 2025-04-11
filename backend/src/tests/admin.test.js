const request = require("supertest");
const jwt = require("jsonwebtoken");
const path = require("path");
const app = require("../app");
const propertyRepo = require("../repositories/propertyRepository");

jest.mock("../repositories/propertyRepository");

const token = jwt.sign({ id: 1, role: "admin" }, process.env.JWT_SECRET || "secret123");

describe("Admin Property Routes (Mocked)", () => {
  beforeEach(() => jest.clearAllMocks());

  it("should allow admin to add a property", async () => {
    propertyRepo.addProperty.mockResolvedValue({ insertId: 100 });
  
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "A great property!")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("propertyId", 100);
  });

  it("should not allow admin to add a property when title is missing", async () => {
    propertyRepo.addProperty.mockResolvedValue({ insertId: 101 }); // won't be used
  
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "") // ❌ missing title
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "A great property!")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });
  
  it("should not allow admin to add a property when location is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required.");
  });
  
  it("should not allow admin to add a property when price is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "")
      .field("description", "Nice place")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

  it("should not allow admin to add a property when description is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

  it("should not allow admin to add a property when type is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });
  
  it("should not allow admin to add a property when latitude is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "HDB")
      // .field("latitude", "1.3521") ← missing
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

  
  it("should not allow admin to add a property when longitude is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      // .field("longitude", "103.8198") ← missing
      .field("agent_contact", "98765432")
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

  
  it("should not allow admin to add a property when agent_contact is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "") // empty
      .attach("image", path.resolve(__dirname, "dummy-image.jpg"));
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

  
  it("should not allow admin to add a property when image is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${token}`)
      .field("title", "Test Property")
      .field("location", "Test Location")
      .field("price", "123456")
      .field("description", "Nice place")
      .field("type", "HDB")
      .field("latitude", "1.3521")
      .field("longitude", "103.8198")
      .field("agent_contact", "98765432");
  
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("All fields including image and agent contact are required."); 
  });

});
