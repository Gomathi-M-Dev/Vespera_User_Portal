const express = require("express");
const { login, changePassword } = require("../controllers/authController");
const { authenticateToken } = require("../middleware/authMiddleware");

const routes = express.Router();

routes.post("/login", login);
routes.put("/change-password", authenticateToken, changePassword);

module.exports = routes;