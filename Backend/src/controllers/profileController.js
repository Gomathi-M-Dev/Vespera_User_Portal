
const { db } = require("../db");
const { users, userProfile } = require("../db/schema");
const { eq } = require("drizzle-orm");

const getProfile = async (req, res) => {
  try {
    const result = await db
      .select({
        email: users.email,
        name: userProfile.name,
        phone: userProfile.phone,
        dob: userProfile.dob,
        address: userProfile.address,
        photo: userProfile.photo,
      })
      .from(users)
      .leftJoin(userProfile, eq(users.id, userProfile.userId))
      .where(eq(users.id, req.user.id));

    if (!result.length) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      profile: {
        ...result[0],
        name: result[0].name || "",
        phone: result[0].phone || "",
        dob: result[0].dob || "",
        address: result[0].address || "",
        photo: result[0].photo || "",
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch profile" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, dob, address, photo } = req.body;

    if (!name || !phone || !dob || !address) {
      return res.status(400).json({
        message: "Please fill in all required fields",
      });
    }

    await db
      .insert(userProfile)
      .values({
        userId: req.user.id,
        name,
        phone,
        dob,
        address,
        photo: photo || null,
      })
      .onConflictDoUpdate({
        target: userProfile.userId,
        set: { name, phone, dob, address, photo: photo || null },
      });

    return res.status(200).json({
      message: "Profile updated successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update profile" });
  }
};

module.exports = { getProfile, updateProfile };
