import e from "express";
import supertest from "supertest";

const app = e();
app.use(e.json());
app.use(e.urlencoded({ extended: false }));

app.post("/products", (req, res) => {
  res.json({
    message: "Product created successfully",
    productName: req.body.productName,
  });
});

app.post("/form", (req, res) => {
  res.json({
    name: req.body.name,
  });
});

test("create product with valid body", async () => {
  const response = await supertest(app)
    .post("/products")
    .set("Content-Type", "application/json")
    .send({
      productName: "Laptop",
    });

  expect(response.body).toEqual({
    message: "Product created successfully",
    productName: "Laptop",
  });
});

test("create form with valid body", async () => {
  const response = await supertest(app)
    .post("/form")
    .set("Content-Type", "application/x-www-form-urlencoded")
    .send("name=alfian");

  expect(response.body).toEqual({
    name: "alfian",
  });
});
