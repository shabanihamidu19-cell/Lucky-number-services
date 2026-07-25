import request from "supertest";
import app from "../src/server.js";

describe("Lucky Number Service", () => {
  it("should return a lucky number", async () => {
    const res = await request(app).get("/lucky?name=Shabani");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("luckyNumber");
  });
});
