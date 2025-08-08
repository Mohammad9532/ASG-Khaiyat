const express = require("express");
const { signUp, SignIn } = require("../controllers/userControllers");

const routes = express.Router();
routes.post("/user-signup", signUp);
routes.post("/auth-signin", SignIn);
module.exports = routes;
