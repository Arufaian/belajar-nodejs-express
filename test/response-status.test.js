import e from "express";
import request from "supertest";

const app = e();

app.get("/", (req, res) => {
  if (req.query.name) {
    res.status(200).send(`Heloo ${req.query.name}`);
  } else {
    res.status(400).end();
  }
});

test("response status", async () => {
  let response = await request(app).get("/").query({ name: "alfian" });
  expect(response.status).toBe(200);
  expect(response.text).toBe("Heloo alfian");

  response = await request(app).get("/");
  expect(response.status).toBe(400);
});
