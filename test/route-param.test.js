import e from "express";
import request from "supertest";

const app = e();

app.get("/kategori/:id(\\d+)", (req, res) => {
  // const id = req.params.id;
  res.send(req.params.id);
});

test("should match route with numeric parameter", async () => {
  const response = await request(app).get("/kategori/123");
  expect(response.text).toBe("123");
});
