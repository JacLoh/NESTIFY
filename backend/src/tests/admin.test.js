const request = require("supertest");
const jwt = require("jsonwebtoken");
const path = require("path");
const app = require("../app"); // Adjust path if needed

const token = jwt.sign({ id: 1, role: "admin" }, process.env.JWT_SECRET || "secret123");

describe("Admin Add Property", () => {

  // create a new property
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
      .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 

    console.log("Response status:", res.statusCode);
    console.log("Response body:", res.body);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("propertyId");
  });

    // cannot create a new property when title is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
  
        .field("title", "") // no title
        .field("location", "Test Location")
        .field("price", "123456")
        .field("description", "A great property!")
        .field("type", "HDB")
        .field("latitude", "1.3521")
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
  
      console.log("Response status:", res.statusCode);
      console.log("Response body:", res.body);
  
      expect(res.statusCode).toBe(400);
      expect(res.body.message).toContain("Title is required.");
    });

    // cannot create a new property when location is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "") // no location
        .field("price", "123456")
        .field("description", "A great property!")
        .field("type", "HDB")
        .field("latitude", "1.3521")
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Location is required.");
    });
        

    // cannot create a new property when price is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "Test Location")
        .field("price", "") // no price
        .field("description", "A great property!")
        .field("type", "HDB")
        .field("latitude", "1.3521")
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Price is required.");
    });
    

    // cannot create a new property when description is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "Test Location")
        .field("price", "123456")
        .field("description", "") // no description
        .field("type", "HDB")
        .field("latitude", "1.3521")
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Description is required.");
    });

    // cannot create a new property when type is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "Test Location")
        .field("price", "123456")
        .field("description", "A great property!")
        .field("type", "") // no type
        .field("latitude", "1.3521")
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Type is required.");
    });

    // cannot create a new property when latitude is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "Test Location")
        .field("price", "123456")
        .field("description", "A great property!")
        .field("type", "HDB")
        // .field("latitude", undefined) // no latitude
        .field("longitude", "103.8198")
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Latitude is required.");
    });

    // cannot create a new property when Longtitude is missing
    it("should not allow admin to add a property", async () => {
      const res = await request(app)
        .post("/api/properties")
        .set("Authorization", `Bearer ${token}`)
      
        .field("title", "Test Property")
        .field("location", "Test Location") // no location
        .field("price", "123456")
        .field("description", "A great property!")
        .field("type", "HDB")
        .field("latitude", "1.3521")
        // .field("longitude", undefined) // no longitude
        .attach("image", path.resolve(__dirname, "dummy-image.jpg")); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Longitude is required.");
    });

    // cannot create a new property when image is missing
    it("should not allow admin to add a property", async () => {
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
        .attach("image", null); // no image); 
      
        console.log("Response status:", res.statusCode);
        console.log("Response body:", res.body);
      
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toContain("Image is required.");
    });

});
