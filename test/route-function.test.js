import e from "express";
import request from "supertest";

const app = e();

app
  .route("/products")
  .get((req, res) => {
    res.send("Get all products");
  })
  .post((req, res) => {
    res.send("Create new product");
  })
  .put((req, res) => {
    res.send("Update product");
  });

test("should handle get, post, and put request on /products", async () => {
  let response = await request(app).get("/products");
  expect(response.text).toBe("Get all products");

  response = await request(app).post("/products");
  expect(response.text).toBe("Create new product");

  response = await request(app).put("/products");
  expect(response.text).toBe("Update product");
});
