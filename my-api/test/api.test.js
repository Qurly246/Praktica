const request = require("supertest");
const app = require("../src/index");

describe("API tests", () => {
  it("GET / should return welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("message", "Hello from API!");
  });

  it("GET /api/time should return current time", async () => {
    const res = await request(app).get("/api/time");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("now");
  });

  it("POST /api/echo should echo request body", async () => {
    const payload = { foo: "bar" };
    const res = await request(app).post("/api/echo").send(payload);
    expect(res.status).toBe(200);
    expect(res.body.youSent).toEqual(payload);
  });
});
