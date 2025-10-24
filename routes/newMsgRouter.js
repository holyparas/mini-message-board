const express = require("express");
const newMsgRouter = express.Router();

const messages = require("../data/messages");

newMsgRouter.get("/", (req, res) => {
  res.render("form");
});

newMsgRouter.post("/", (req, res) => {
  let msg = {
    text: req.body.message,
    user: req.body.name,
    added: new Date(),
  };
  console.log(req.body.name);
  console.log(req.body.message);
  messages.push(msg);
  res.redirect("/");
  // res.send("lol");
});

module.exports = newMsgRouter;
