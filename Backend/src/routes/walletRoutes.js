const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const { deposit, withdraw, getWallet } = require("../controllers/walletController");


const routes = express.Router();

routes.post("/deposit", authenticateToken, deposit);
routes.post("/withdraw", authenticateToken, withdraw);
routes.get("/", authenticateToken, getWallet);

module.exports = routes;