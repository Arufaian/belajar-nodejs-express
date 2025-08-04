import e from "express";
import request from "supertest";

const app = e();

app.get("/documents/:name.json", (req, res) => {
  res.send(req.originalUrl);
});

app.get(/^\/categories\/(\d+)\.json$/, (req, res) => {
  res.send(req.originalUrl);
});
test("asu", async () => {
  let response = await request(app).get("/documents/salah.json");
  expect(response.text).toBe("/documents/salah.json");

  response = await request(app).get("/categories/123.json");
  expect(response.text).toBe("/categories/123.json");

  response = await request(app).get("/categories/salah.json");
  expect(response.status).toBe(404);
});
