import e from "express";
import request from "supertest";

const app = e();

app.get("/", (req, res) => {
  res.send("heloo world");
});

test("GET /", async () => {
  const response = await request(app).get("/");
  expect(response.text).toBe("heloo world");
});
