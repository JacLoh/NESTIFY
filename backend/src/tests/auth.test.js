const request = require("supertest");
const app = require("../app");
const userRepo = require("../repositories/userRepository");
jest.mock("../repositories/userRepository");

const validUser = {
  firstName: "Jacob",
  lastName: "Tan",
  email: "jacobtest@example.com",
  password: "StrongPass1!"
};

describe("Auth API Tests (Mocked)", () => {
  beforeEach(() => jest.clearAllMocks());

  test("Register with new email", async () => {
    userRepo.getUserByEmail.mockResolvedValue(null);
    userRepo.isAdminEmail.mockResolvedValue(false);
    userRepo.createUser.mockResolvedValue({ insertId: 1 });

    const res = await request(app).post("/api/auth/register").send(validUser);
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("User registered as user");
  });

  test("Register existing email", async () => {
    userRepo.getUserByEmail.mockResolvedValue({ email: validUser.email });

    const res = await request(app).post("/api/auth/register").send(validUser);
    expect(res.statusCode).toBe(500);
    expect(res.body.message).toBe("Email already exists");
  });

  test("Login valid", async () => {
    const bcrypt = require("bcryptjs");
    const hashed = await bcrypt.hash(validUser.password, 10);

    userRepo.getUserByEmail.mockResolvedValue({
      id: 1,
      email: validUser.email,
      password: hashed
    });
    userRepo.isAdminEmail.mockResolvedValue(false);

    const res = await request(app).post("/api/auth/login").send({
      email: validUser.email,
      password: validUser.password
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    expect(res.body.role).toBe("user");
  });

  test("Login invalid password", async () => {
    const bcrypt = require("bcryptjs");
    const hashed = await bcrypt.hash("otherPassword123!", 10);

    userRepo.getUserByEmail.mockResolvedValue({
      id: 1,
      email: validUser.email,
      password: hashed
    });

    const res = await request(app).post("/api/auth/login").send({
      email: validUser.email,
      password: "WrongPassword!"
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Invalid email or password");
  });

  test("Register fails: email is required", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      email: ""
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([expect.objectContaining({ msg: "Email is required" })])
    );
  });

  test("Register fails: email format invalid", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      email: "not-an-email"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([expect.objectContaining({ msg: "Email format is invalid" })])
    );
  });

  test("Register fails: password too weak", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      password: "weak"
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Password must contain at least one uppercase letter" }),
        expect.objectContaining({ msg: "Password must contain at least one number" }),
        expect.objectContaining({ msg: "Password must contain at least one special character" })
      ])
    );
  });

  test("Login fails: email not registered", async () => {
    userRepo.getUserByEmail.mockResolvedValue(null);
    const res = await request(app).post("/api/auth/login").send({
      email: "unknown@example.com",
      password: "StrongPass1!"
    });
    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Invalid email or password");
  });
});
