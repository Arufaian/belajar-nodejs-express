import e from "express";
import request from "supertest";

const app = e();
app.get("/", (req, res) => {
  const type = req.get("accept");
  res.send(`accept header is ${type}`);
});

test("request header", async () => {
  const response = await request(app).get("/").set("Accept", "text/plain");
  expect(response.text).toBe("accept header is text/plain");
});
