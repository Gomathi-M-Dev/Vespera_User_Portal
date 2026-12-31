console.log("PROFILE ROUTES FILE LOADED");
const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const {
  getProfile,
  updateProfile,
} = require("../controllers/profileController");

const routes = express.Router();

routes.get("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.send("Profile route working");
});

routes.get("/", authenticateToken, getProfile);
routes.put("/", authenticateToken, updateProfile);

module.exports = routes;