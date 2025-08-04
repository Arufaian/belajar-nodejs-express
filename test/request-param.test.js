import e from "express";
import request from "supertest";

const app = e();

app.get("/", (req, res) => {
  res.send(`heloo ${req.query.firstName} ${req.query.lastName}`);
});

test("query params", async () => {
  const response = await request(app)
    .get("/")
    .query({ firstName: "alfian", lastName: "ilyasya" });

  expect(response.text).toBe("heloo alfian ilyasya");
});
