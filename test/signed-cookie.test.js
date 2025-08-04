import e from "express";
import supertest from "supertest";
import cookieParser from "cookie-parser";

const app = e();

app.use(
  cookieParser("$2a$12$uC0vEsHY/.YtRtLODjWaBOh4u2kyNzWr2W2hvdSJ1FyEkik.xmNNG")
);

app.use(e.json());

app.post("/login", (req, res) => {
  const name = req.body.name || "guest";

  res.cookie("name", name, { path: "/", signed: true });
  res.send(`Logged in as: ${name}`);
});

app.get("/", (req, res) => {
  const name = req.signedCookies["name"];
  res.send(`Cookie set: ${name}`);
});

test("should get signed cookie", async () => {
  const response = await supertest(app)
    .get("/")
    .set(
      "Cookie",
      "name=s%3Aalfian.UqnS5%2BKVfWCfepL17PV2guuOmDPupar%2BRDuEiiHcmrg; Path=/"
    );
  expect(response.text).toBe("Cookie set: alfian");
});

test("should login and set a signed cookie", async () => {
  const response = await supertest(app).post("/login").send({
    name: "alfian",
  });

  console.info(response.get("Set-Cookie"));
  expect(response.get("Set-Cookie").toString()).toContain("alfian");
  expect(response.text).toBe("Logged in as: alfian");
});
