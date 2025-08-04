import e from "express";
import request from "supertest";

const app = e();
app.get("/", (req, res) => {
  res.redirect("/next-page");
});

test("should redirect to /next-page", async () => {
  const response = await request(app).get("/");

  expect(response.statusCode).toBe(302);
  expect(response.get("location")).toBe("/next-page");
});
