
const request = require("supertest");
const path = require("path");
const jwt = require("jsonwebtoken");
const app = require("../app");
const propertyRepo = require("../repositories/propertyRepository");

jest.mock("../repositories/propertyRepository");

const adminToken = jwt.sign({ id: 1, role: "admin" }, process.env.JWT_SECRET || "testsecret");

describe("Property API Tests (Mocked)", () => {
  const validProperty = {
    title: "Test Property",
    location: "Test Location",
    price: 500000,
    description: "Spacious and bright",
    type: "HDB",
    latitude: "1.3521",
    longitude: "103.8198",
    agent_contact: "91234567",
    image: path.resolve(__dirname, "dummy-image.jpg"),
  };

  it("should create property successfully", async () => {
    propertyRepo.addProperty.mockResolvedValue({ insertId: 123 });

    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("propertyId", 123);
    expect(res.body.message).toBe("Property added successfully");
  });

  it("should fail when title is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Title is required.");
  });

  it("should fail when location is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Location is required.");
  });

  it("should fail when price is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Price is required.");
  });

  it("should fail when description is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Description is required.");
  });

  it("should fail when type is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Type is required.");
  });

  it("should fail when latitude is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Latitude is required.");
  });

  it("should fail when longitude is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Longitude is required.");
  });

  it("should fail when agent contact is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Agent contact is required.");
  });

  it("should fail when image is missing", async () => {
    const res = await request(app)
      .post("/api/properties")
      .set("Authorization", `Bearer ${adminToken}`)
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Image is required.");
  });

  it("should fail without admin token", async () => {
    const res = await request(app)
      .post("/api/properties")
      .field("title", validProperty.title)
      .field("location", validProperty.location)
      .field("price", validProperty.price)
      .field("description", validProperty.description)
      .field("type", validProperty.type)
      .field("latitude", validProperty.latitude)
      .field("longitude", validProperty.longitude)
      .field("agent_contact", validProperty.agent_contact)
      .attach("image", validProperty.image);

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Authorization token is missing");
  });
});
