import e from "express";
import supertest from "supertest";

const app = e();

app.get("/file", (req, res) => {
  res.sendFile(__dirname + "/contoh.txt");
});

test("should return 200 and file content", async () => {
  const response = await supertest(app).get("/file");

  expect(response.status).toBe(200);
  expect(response.text).toBe("asu");
});
