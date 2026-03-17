const express = require("express");
const { register, login } = require("../../controller/auth/author.controller");

const authorRoute = express.Router();

authorRoute.post("/register", register);
authorRoute.post("/login", login);

module.exports = authorRoute;
