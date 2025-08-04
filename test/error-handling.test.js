import e from "express";
import supertest from "supertest";

const middlewareError = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send(`Internal server error: ${err.message}`);
};

const app = e();

app.get("/error", (req, res) => {
  throw new Error("waduh");
});

app.use(middlewareError);

test("should return 500 and error message", async () => {
  const response = await supertest(app).get("/error");
  expect(response.status).toBe(500);

  expect(response.text).toBe("Internal server error: waduh");
});
