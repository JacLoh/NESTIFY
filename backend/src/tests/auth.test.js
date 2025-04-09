const request = require("supertest");
const app = require("../app");
const pool = require("../config/db");

// reusable valid test user
const validUser = {
  firstName: "Jacob",
  lastName: "Tan",
  email: "jacobtest@example.com",
  password: "StrongPass1!"
};

describe(" Auth API Tests", () => {
  // register new user
  test("Register with new email", async () => {
    const res = await request(app).post("/api/auth/register").send(validUser);

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("User registered as user");
  });

  // register existing email
  test("Register existing email", async () => {
    const res = await request(app).post("/api/auth/register").send(validUser);

    expect(res.statusCode).toBe(500);
    expect(res.body.message).toBe("Email already exists");
  });

  // login valid credentials
  test("Login valid", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: validUser.email,
      password: validUser.password
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    expect(res.body.role).toBe("user");
    expect(res.body.userId).toBeDefined();
  });

  // Login wrong password
  test("Login invalid password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: validUser.email,
      password: "WrongPassword123!"
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Invalid email or password");
  });

  // register email is required
  test("Register fails: email is required", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      email: ""
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Email is required" })
      ])
    );
  });

  // Register email format invalid
  test("Register fails: email format invalid", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      email: "bademail"
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Email format is invalid" })
      ])
    );
  });

  // register Password is required
  test("Register fails: password is required", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      password: ""
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Password is required" })
      ])
    );
  });

  // Register Password too weak
  test("Register fails: password must meet complexity", async () => {
    const res = await request(app).post("/api/auth/register").send({
      ...validUser,
      password: "weakpass"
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


// register first name is missing
test("Register fails: first name is empty", async () => {
  const res = await request(app).post("/api/auth/register").send({
    ...validUser,
    firstName: "",
    lastName: "Tan"
  });

  expect(res.statusCode).toBe(400);
  expect(res.body.errors).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ msg: "First name is required" })
    ])
  );
});

// register Last name is missing
test("Register fails: last name is empty", async () => {
  const res = await request(app).post("/api/auth/register").send({
    ...validUser,
    firstName: "Jacob",
    lastName: ""
  });

  expect(res.statusCode).toBe(400);
  expect(res.body.errors).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ msg: "Last name is required" })
    ])
  );
});


  // Login email not registered
  test("Login fails: email not registered", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "nonexistent@example.com",
      password: "StrongPass1!"
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Invalid email or password");
  });

  // login email is required
  test("Login fails: email is required", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "",
      password: "StrongPass1!"
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Email is required" })
      ])
    );
  });

  // login email format invalid
  test("Login fails: email format is invalid", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "bademail",
      password: "StrongPass1!"
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Email format is invalid" })
      ])
    );
  });

  // login password is required
  test("Login fails: password is required", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: validUser.email,
      password: ""
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ msg: "Password is required" })
      ])
    );
  });
});

