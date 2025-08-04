import e from "express";

const app = e();

app.get("/", (req, res) => {
  res.send("asu");
});

app.listen(3000, () => {
  console.info("server is running on port 3000");
});
