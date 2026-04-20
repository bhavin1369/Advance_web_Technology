const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();
const app = express();
app.set("view engine", "ejs");
app.use(bodyParser.json());
app.use(cors({ origin: "*" }));
app.use(express.static(path.join(__dirname, "public")));

const taskRouter = require("./src/routers/taskRouter");
app.use("/tasks", taskRouter);
// const authRouter = require("./routers/authRouter");
// app.use("/auth", authRouter);

const port = process.env.port || 3000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
