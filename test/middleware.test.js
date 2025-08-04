import e from "express";
import request from "supertest";

const logger = (req, res, next) => {
  console.info(`${req.method} ${req.path}`);
  next();
};

const addAuthorHeader = (req, res, next) => {
  res.set({
    "X-Author": "alfian",
  });

  next();
};

const checkApiKey = (req, res, next) => {
  if (req.query.apiKey) {
    next();
  } else {
    res.status(401).send("Unauthorized").end();
  }
};

const requestTimeMiddleware = (req, res, next) => {
  req.requestTime = Date.now();
  next();
};

const app = e();

app.use(logger);
app.use(checkApiKey);
app.use(addAuthorHeader);
app.use(requestTimeMiddleware);

app.get("/", (req, res) => {
  res.send("helooo");
});

app.get("/time", (req, res) => {
  res.send(`Request time: ${req.requestTime}`);
});

test("middleware should log request and add author header", async () => {
  const response = await request(app).get("/").query({ apiKey: "123" });

  expect(response.get("X-Author")).toBe("alfian");
  expect(response.text).toBe("helooo");
});

test("middleware should return 401 if apiKey is missing", async () => {
  const response = await request(app).get("/");

  expect(response.status).toBe(401);
});

test("middleware should log request time", async () => {
  const response = await request(app).get("/time").query({ apiKey: "123" });

  expect(response.text).toContain("Request time: ");
});
