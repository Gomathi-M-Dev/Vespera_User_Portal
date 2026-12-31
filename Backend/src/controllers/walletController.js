
const { db } = require("../db");
const { wallets, walletTransactions } = require("../db/schema");
const { eq, sql } = require("drizzle-orm");

const deposit = async (req, res) => {
    try {
        const { amount } = req.body;

        if (
            amount === undefined ||
            !/^\d+(\.\d{1,2})?$/.test(String(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Enter a valid deposit amount"
            });
        }

        const result = await db.transaction(async (tx) => {
            const wallet = await tx
                .select()
                .from(wallets)
                .where(eq(wallets.userId, req.user.id))
                .for("update");

            if (!wallet.length) {
                throw new Error("Wallet not found");
            }

            await tx
                .update(wallets)
                .set({
                    balance: sql`${wallets.balance} + ${String(amount)}`,
                    updatedAt: new Date()
                })
                .where(eq(wallets.userId, req.user.id));

            await tx.insert(walletTransactions).values({
                userId: req.user.id,
                type: "deposit",
                amount: String(amount),
                status: "success",
                description: "Wallet deposit"
            });

            const updated = await tx
                .select({ balance: wallets.balance })
                .from(wallets)
                .where(eq(wallets.userId, req.user.id));

            return updated[0];
        });

        return res.status(200).json({
            message: "Deposit successful",
            balance: result.balance
        });

    } catch (error) {
        console.error("Deposit error:", error);
        return res.status(500).json({
            message: "Deposit failed"
        });
    }
};
const withdraw = async (req, res) => {
    try {
        const { amount } = req.body;

        if (
            amount === undefined ||
            !/^\d+(\.\d{1,2})?$/.test(String(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Enter a valid withdrawal amount"
            });
        }

        const result = await db.transaction(async (tx) => {

            const wallet = await tx
                .select()
                .from(wallets)
                .where(eq(wallets.userId, req.user.id))
                .for("update");

            if (!wallet.length) {
                return { error: "WALLET_NOT_FOUND" };
            }

            const balanceInCents = Math.round(
                Number(wallet[0].balance) * 100
            );

            const amountInCents = Math.round(
                Number(amount) * 100
            );

            if (balanceInCents < amountInCents) {
                return { error: "INSUFFICIENT_BALANCE" };
            }

            await tx
                .update(wallets)
                .set({
                    balance: sql`${wallets.balance} - ${String(amount)}`,
                    updatedAt: new Date()
                })
                .where(eq(wallets.userId, req.user.id));

            await tx.insert(walletTransactions).values({
                userId: req.user.id,
                type: "withdraw",
                amount: String(amount),
                status: "success",
                description: "Wallet withdrawal"
            });

            const updated = await tx
                .select({ balance: wallets.balance })
                .from(wallets)
                .where(eq(wallets.userId, req.user.id));

            return updated[0];
        });

        if (result.error === "WALLET_NOT_FOUND") {
            return res.status(404).json({
                message: "Wallet not found"
            });
        }

        if (result.error === "INSUFFICIENT_BALANCE") {
            return res.status(400).json({
                message: "Insufficient wallet balance"
            });
        }

        return res.status(200).json({
            message: "Withdrawal successful",
            balance: result.balance
        });

    } catch (error) {
        console.error("Withdrawal error:", error);

        return res.status(500).json({
            message: "Withdrawal failed"
        });
    }
};
const { desc } = require("drizzle-orm");

const getWallet = async (req, res) => {
    try {
        const wallet = await db
            .select()
            .from(wallets)
            .where(eq(wallets.userId, req.user.id));

        if (!wallet.length) {
            return res.status(404).json({
                message: "Wallet not found"
            });
        }

        const transactions = await db
            .select()
            .from(walletTransactions)
            .where(eq(walletTransactions.userId, req.user.id))
            .orderBy(desc(walletTransactions.createdAt));

        const successfulTransactions = transactions.filter(
            (transaction) => transaction.status === "success"
        );

        const totalCredits = successfulTransactions
            .filter((transaction) => transaction.type === "deposit")
            .reduce((total, transaction) => total + Number(transaction.amount), 0);

        const totalDebits = successfulTransactions
            .filter((transaction) => transaction.type === "withdraw")
            .reduce((total, transaction) => total + Number(transaction.amount), 0);

        return res.status(200).json({
            balance: wallet[0].balance,
            totalCredits: totalCredits.toFixed(2),
            totalDebits: totalDebits.toFixed(2),
            transactions
        });

    } catch (error) {
        console.error("Get wallet error:", error);

        return res.status(500).json({
            message: "Failed to fetch wallet details"
        });
    }
};
module.exports = { deposit , withdraw , getWallet};
