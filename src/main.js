import express from "express";
import router from "./routes/index.js";

const app = express();
const port = 9000;
const host = "localhost";

app.use(express.json());
app.use("/", router);

app.listen(port, host, () => {
  console.log(`Server is running on http://${host}:${port}`);
});
