import e from "express";
import supertest from "supertest";
import mustacheExpress from "mustache-express";

const app = e();

app.set("views", __dirname + "/views");
app.set("view engine", "html");
app.engine("html", mustacheExpress());

app.get("/", (req, res) => {
  res.render("index", {
    title: "hello mom",
    data: "intinya gitu",
  });
});

test("should render mustache template", async () => {
  const response = await supertest(app).get("/");

  expect(response.text).toContain("hello mom");
  expect(response.statusCode).toBe(200);
});
