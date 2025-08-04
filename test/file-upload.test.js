import e, { json } from "express";
import supertest from "supertest";
import fileUpload from "express-fileupload";

const app = e();

app.use(e.json());
app.use(fileUpload());

app.post("/upload", async (req, res) => {
  const textFile = req.files.textFile;

  const fileName = textFile.name;

  await textFile.mv(__dirname + "/uploads/" + fileName, (err) => {
    console.error(err);
  });

  res.send(
    `Hi ${req.body.name}, your file: ${fileName} has been uploaded successfully!`
  );
});

test("upload file with valid body", async () => {
  const response = await supertest(app)
    .post("/upload")
    .set("Content-Type", "multipart/form-data")
    .field("name", "alfian")
    .attach("textFile", __dirname + "/contoh.txt");

  expect(response.text).toBe(
    "Hi alfian, your file: contoh.txt has been uploaded successfully!"
  );
});
