console.log("SUPPORT ROUTES FILE LOADED");
const express = require("express");
const router = express.Router();

const { authenticateToken } = require("../middleware/authMiddleware");

const {
    createTicket,
    getTickets,
    getTicketById,
    addMessage,
    addSupportReply,
    deleteMessage,
    deleteTicket
} = require("../controllers/supportController");

router.post("/tickets", authenticateToken, createTicket);
router.get("/tickets", authenticateToken, getTickets);
router.get("/tickets/:id", authenticateToken, getTicketById);
router.post("/tickets/:id/messages", authenticateToken, addMessage);
router.delete("/tickets/:id/messages/:messageId", authenticateToken, deleteMessage);
router.delete("/tickets/:id", authenticateToken, deleteTicket);
router.post("/tickets/:id/support-reply", authenticateToken, addSupportReply);
console.log("DELETE TICKET ROUTE REGISTERED");

module.exports = router;