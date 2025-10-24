const messages = require("../data/messages");

const { Router } = require("express");
indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

indexRouter.get("/messages/:id", (req, res) => {
  const msg = messages[req.params.id];
  res.render("message", { message: msg });
});

module.exports = indexRouter;
