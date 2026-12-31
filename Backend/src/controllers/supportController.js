
const { db } = require("../db");
const { supportTickets, supportMessages } = require("../db/schema");
const { eq, desc, and, ilike, or } = require("drizzle-orm");
const createTicket = async (req, res) => {
    try {
        const { subject, description, category, priority, attachment } = req.body;

        if (!subject?.trim() || !description?.trim() || !category || !priority) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        const ticket = await db.transaction(async (tx) => {
            const [newTicket] = await tx
                .insert(supportTickets)
                .values({
                    userId: req.user.id,
                    subject: subject.trim(),
                    description: description.trim(),
                    category,
                    priority,
                    attachment: attachment || null
                })
                .returning();

            await tx.insert(supportMessages).values({
                ticketId: newTicket.id,
                userId: req.user.id,
                message: description.trim()
            });

            return newTicket;
        });

        return res.status(201).json({
            message: "Support ticket created successfully",
            ticket
        });

    } catch (error) {
        console.error("Create ticket error:", error);

        return res.status(500).json({
            message: "Failed to create support ticket"
        });
    }
};

const getTickets = async (req, res) => {
    try {
        const { search, status, category, priority } = req.query;

        const conditions = [
            eq(supportTickets.userId, req.user.id)
        ];

        if (search?.trim()) {
            conditions.push(
                or(
                    ilike(supportTickets.subject, `%${search.trim()}%`),
                    ilike(supportTickets.description, `%${search.trim()}%`)
                )
            );
        }

        if (status) {
            conditions.push(eq(supportTickets.status, status));
        }

        if (category) {
            conditions.push(eq(supportTickets.category, category));
        }

        if (priority) {
            conditions.push(eq(supportTickets.priority, priority));
        }

        const tickets = await db
            .select()
            .from(supportTickets)
            .where(and(...conditions))
            .orderBy(desc(supportTickets.createdAt));

        return res.status(200).json({ tickets });

    } catch (error) {
        console.error("Get tickets error:", error);

        return res.status(500).json({
            message: "Failed to fetch support tickets"
        });
    }
};

const getTicketById = async (req, res) => {
    try {
        const ticketId = Number(req.params.id);

        if (!Number.isInteger(ticketId) || ticketId <= 0) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const [ticket] = await db
            .select()
            .from(supportTickets)
            .where(
                and(
                    eq(supportTickets.id, ticketId),
                    eq(supportTickets.userId, req.user.id)
                )
            );

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const messages = await db
            .select()
            .from(supportMessages)
            .where(eq(supportMessages.ticketId, ticketId))
            .orderBy(supportMessages.createdAt);

        return res.status(200).json({
            ticket,
            messages
        });

    } catch (error) {
        console.error("Get ticket error:", error);

        return res.status(500).json({
            message: "Failed to fetch ticket details"
        });
    }
};

const addMessage = async (req, res) => {
    try {
        const ticketId = Number(req.params.id);
        const { message } = req.body;

        if (!Number.isInteger(ticketId) || ticketId <= 0) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        if (!message?.trim()) {
            return res.status(400).json({
                message: "Message is required"
            });
        }

        const [ticket] = await db
            .select()
            .from(supportTickets)
            .where(
                and(
                    eq(supportTickets.id, ticketId),
                    eq(supportTickets.userId, req.user.id)
                )
            );

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const [newMessage] = await db
            .insert(supportMessages)
            .values({
                ticketId,
                userId: req.user.id,
                message: message.trim()
            })
            .returning();

        await db
            .update(supportTickets)
            .set({
                updatedAt: new Date(),
                status: "In Progress"
            })
            .where(eq(supportTickets.id, ticketId));
        return res.status(201).json({
            message: "Reply added successfully",
            newMessage
        });

    } catch (error) {
        console.error("Add message error:", error);

        return res.status(500).json({
            message: "Failed to add reply"
        });
    }
};

const addSupportReply = async (req, res) => {
    try {
        const ticketId = Number(req.params.id);

        if (!Number.isInteger(ticketId) || ticketId <= 0) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const [ticket] = await db
            .select()
            .from(supportTickets)
            .where(
                and(
                    eq(supportTickets.id, ticketId),
                    eq(supportTickets.userId, req.user.id)
                )
            );

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const [existingReply] = await db
            .select()
            .from(supportMessages)
            .where(
                and(
                    eq(supportMessages.ticketId, ticketId),
                    eq(supportMessages.senderType, "support")
                )
            );

        if (existingReply) {
            return res.status(200).json({
                message: "Support reply already exists",
                newMessage: existingReply
            });
        }

        const result = await db.transaction(async (tx) => {
            const [newMessage] = await tx
                .insert(supportMessages)
                .values({
                    ticketId,
                    userId: req.user.id,
                    senderType: "support",
                    message: "Thank you for contacting Vespera Support. We have received your message and are looking into your concern. We will assist you shortly."
                })
                .returning();

            await tx
                .update(supportTickets)
                .set({
                    status: "In Progress",
                    updatedAt: new Date()
                })
                .where(eq(supportTickets.id, ticketId));

            return newMessage;
        });

        return res.status(201).json({
            message: "Support reply added successfully",
            newMessage: result
        });

    } catch (error) {
        console.error("Support reply error:", error);

        return res.status(500).json({
            message: "Failed to add support reply"
        });
    }
};

const deleteMessage = async (req, res) => {
    try {
        const ticketId = Number(req.params.id);
        const messageId = Number(req.params.messageId);

        if (!Number.isInteger(ticketId) || ticketId <= 0 ||
            !Number.isInteger(messageId) || messageId <= 0) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const [deletedMessage] = await db
            .delete(supportMessages)
            .where(
                and(
                    eq(supportMessages.id, messageId),
                    eq(supportMessages.ticketId, ticketId),
                    eq(supportMessages.userId, req.user.id)
                )
            )
            .returning();

        if (!deletedMessage) {
            return res.status(404).json({
                message: "Your message not found"
            });
        }

        return res.status(200).json({
            message: "Message deleted successfully"
        });

    } catch (error) {
        console.error("Delete message error:", error);
        return res.status(500).json({
            message: "Failed to delete message"
        });
    }
};

const deleteTicket = async (req, res) => {
    try {
        const ticketId = Number(req.params.id);

        if (!Number.isInteger(ticketId) || ticketId <= 0) {
            return res.status(400).json({
                message: "Invalid ticket ID"
            });
        }

        const deleted = await db.transaction(async (tx) => {
            const [ticket] = await tx
                .select()
                .from(supportTickets)
                .where(
                    and(
                        eq(supportTickets.id, ticketId),
                        eq(supportTickets.userId, req.user.id)
                    )
                );

            if (!ticket) return false;

            await tx
                .delete(supportMessages)
                .where(eq(supportMessages.ticketId, ticketId));

            await tx
                .delete(supportTickets)
                .where(eq(supportTickets.id, ticketId));

            return true;
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            message: "Ticket deleted successfully"
        });

    } catch (error) {
        console.error("Delete ticket error:", error);
        return res.status(500).json({
            message: "Failed to delete ticket"
        });
    }
};


module.exports = { createTicket, getTickets, getTicketById, addMessage, addSupportReply, deleteMessage, deleteTicket };
