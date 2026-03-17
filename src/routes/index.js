const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");

const route = express.Router();

route.use("/auth", require("./auth/author.route"));

route.use(authMiddleware);
route.use("/blog", require("./blog.route"));

module.exports = route;
