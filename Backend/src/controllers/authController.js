require("dotenv").config();
const jwt = require("jsonwebtoken");
const { db } = require("../db");
const { users } = require("../db/schema");
const { eq } = require("drizzle-orm");
const bcrypt = require("bcryptjs");

const login = async (req, res) => {
    const { email, password } = req.body
    console.log("Request Body:", req.body);

    if (!email || !password) {
        return res.status(400).json({
            message: "Please fill in all fields",
        });


    }
    const result = await db.select().from(users).where(eq(users.email, email))

    const user = result[0];

    if (!user) {
        const allUsers = await db.select().from(users);

        const isPasswordValid = await bcrypt.compare(
            password,
            allUsers[0].password
        );

        if (isPasswordValid) {
            return res.status(401).json({
                message: "Email invalid",
            });
        }

        return res.status(401).json({
            message: "You're not our user",
        });
    }
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Password invalid",
        });
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
    return res.status(200).json({
        message: "Login successful",
        token,
    });


}

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Please fill in all fields"
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "New password must contain at least 8 characters"
            });
        }

        const result = await db
            .select()
            .from(users)
            .where(eq(users.id, req.user.id));

        const user = result[0];

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Current password is incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await db
            .update(users)
            .set({ password: hashedPassword })
            .where(eq(users.id, req.user.id));

        return res.status(200).json({
            message: "Password updated successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update password"
        });
    }
};

module.exports = { login, changePassword };







