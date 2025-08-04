import e from "express";
import supertest from "supertest";

const app = e();

// app.use(e.static(__dirname + "/static"));
app.use("/static", e.static(__dirname + "/static")); // bisa jiga pakai prefix

app.get("/", (req, res) => {
  res.send("heloo");
});

test("static file", async () => {
  const response = await supertest(app).get("/");

  expect(response.text).toBe("heloo");
});

test("static file with valid path", async () => {
  const response = await supertest(app).get("/static/contoh.txt");
  expect(response.status).toBe(200);
  expect(response.text).toBe("asu");
});
