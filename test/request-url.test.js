import e from "express";
import request from "supertest";

const app = e();
app.get("/aku/ganteng", (req, res) => {
  res.json({
    path: req.path,
    originalUrl: req.originalUrl,
    hostname: req.hostname,
    protocol: req.protocol,
    secure: req.secure,
  });
});

test("request url", async () => {
  const response = await request(app)
    .get("/aku/ganteng")
    .query({ name: "alfian" });

  expect(response.body).toEqual({
    path: "/aku/ganteng",
    originalUrl: "/aku/ganteng?name=alfian",
    hostname: "127.0.0.1",
    protocol: "http",
    secure: false,
  });
});
