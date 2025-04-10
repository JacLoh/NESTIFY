const request = require("supertest");
const jwt = require("jsonwebtoken");
const path = require("path");
const app = require("../app"); // Adjust path if needed

const token = jwt.sign({ id: 1, role: "admin" }, process.env.JWT_SECRET || "secret123");

describe("Admin Add Property", () => {
  it("should allow admin to add a property", async () => {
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
      .attach("image", path.resolve(__dirname, "dummy-image.jpg")); // ✅ Ensure this exists

    console.log("Response status:", res.statusCode);
    console.log("Response body:", res.body);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("propertyId");
  });
});
