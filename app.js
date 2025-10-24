const express = require("express");
const PORT = 3000;
const app = express();
const path = require("node:path");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const indexRouter = require("./routes/indexRouter");
const newMsgRouter = require("./routes/newMsgRouter");
app.use("/", indexRouter);
app.use("/new", newMsgRouter);

app.listen(PORT, (error) => {
  if (error) {
    throw Error(error);
  }
  console.log("Server listening on PORT: ", PORT);
});
