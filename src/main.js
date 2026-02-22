import express from "express";

const app = express();
const port = 9000;
const host = "localhost";

app.listen(port, host, () => {
  console.log(`Server is running on http://${host}:${port}`);
});
