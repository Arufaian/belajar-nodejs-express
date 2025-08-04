import e from "express";
import request from "supertest";

const app = e();
app.get("/", (req, res) => {
  res.set({
    "X-Author": "alfian",
  });

  res.send("heloo world");
});

test("response header", async () => {
  const response = await request(app).get("/");

  expect(response.text).toBe("heloo world");
  expect(response.get("X-Author")).toBe("alfian");
});
