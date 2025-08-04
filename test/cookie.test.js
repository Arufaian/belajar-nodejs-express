import e from "express";
import supertest from "supertest";
import cookieParser from "cookie-parser";

const app = e();

app.use(cookieParser());

app.use(e.json());

app.get("/set-cookie", (req, res) => {
  const name = req.cookies["name"];
  res.send(`Cookie set: ${name}`);
});

app.post("/login", (req, res) => {
  const name = req.body.name || "guest";
  res.cookie("name", name, { path: "/" });
  res.send(`Logged in as: ${name}`);
});

test("should set a cookie", async () => {
  const response = await supertest(app)
    .get("/set-cookie")
    .set("Cookie", "name=alfian");

  expect(response.text).toBe("Cookie set: alfian");
});

test("should login and set a cookie", async () => {
  const response = await supertest(app).post("/login").send({
    name: "alfian",
  });

  expect(response.text).toBe("Logged in as: alfian");
  expect(response.get("Set-Cookie").toString()).toBe("name=alfian; Path=/");
});
