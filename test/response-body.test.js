import e from "express";
import request from "supertest";

const app = e();
app.get("/", (req, res) => {
  res.set({
    "Content-Type": "text/html",
    "X-Author": "alfian",
  });

  res.send("<h1>Hello World</h1>");
});

test("response body", async () => {
  const response = await request(app).get("/");

  expect(response.text).toBe("<h1>Hello World</h1>");
  expect(response.get("Content-Type")).toContain("text/html");
});
