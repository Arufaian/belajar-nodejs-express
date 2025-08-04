import e from "express";
import request from "supertest";

const app = e();

const router = e.Router();

router.use((req, res, next) => {
  console.info(`Request received: ${req.method} ${req.originalUrl}`);
  next();
});

router.get("/products/:id", (req, res) => {
  const productId = req.params.id;
  res.send(`Poduct ID: ${productId}`);
});

test("GET /products/:id", async () => {
  const response = await request(app).get("/products/123");
  expect(response.statusCode).toBe(404);
});

test("GET /products/:id with valid ", async () => {
  app.use(router);

  const response = await request(app).get("/products/123");
  expect(response.statusCode).toBe(200);
  expect(response.text).toBe("Poduct ID: 123");
});
