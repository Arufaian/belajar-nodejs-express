import e from "express";
import request from "supertest";

const app = e();

app.get("/", (req, res) => {
  res.send(`heloo ${req.query.name}`);
});

test("query param", async () => {
  const response = await request(app).get("/").query({ name: "world" });
  expect(response.text).toBe("heloo world");
});
