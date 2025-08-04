import e from "express";
import supertest from "supertest";

const app = e();

app.get("/", (req, res) => {
  res.send("hello world");
});

app.use((req, res, next) => {
  res.status(404).send("mau ngapain sih bang");
});

test("valid route", async () => {
  const response = await supertest(app).get("/");

  expect(response.text).toBe("hello world");
});

test("handle 404", async () => {
  const response = await supertest(app).get("/salah");

  expect(response.status).toBe(404);
  expect(response.text).toBe("mau ngapain sih bang");
});
