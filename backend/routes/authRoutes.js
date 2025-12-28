const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const DonorProfile = require("../models/DonorProfile");

const router = express.Router();

// ================= SIGNUP =================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // ✅ BASIC VALIDATION
    if (!name || !email || !password || !role) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (!["student", "donor"].includes(role)) {
      return res.status(400).json({ msg: "Invalid role" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters" });
    }

    // ❌ ADMIN CANNOT SIGNUP
    if (role === "admin") {
      return res.status(403).json({ msg: "Admin cannot signup" });
    }

    // 🔎 CHECK EXISTING USER
    const collectionName = `${role}.users`;
    const collection = mongoose.connection.collection(collectionName);

    const existing = await collection.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // 🔐 HASH PASSWORD
    const hash = await bcrypt.hash(password, 10);

    // 🧾 INSERT USER
    const insertResult = await collection.insertOne({
      name,
      email,
      password: hash,
      role,
      createdAt: new Date(),
    });

    const user = {
      _id: insertResult.insertedId,
      name,
      email,
      role,
    };

    // 🔑 JWT TOKEN
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 🔥 SAFE DONOR PROFILE CREATION
    if (role === "donor") {
      try {
        const exists = await DonorProfile.findOne({ userId: user._id });

        if (!exists) {
          await DonorProfile.create({
            userId: user._id,
            email: user.email,
            fullName: user.name,
            organization: "Self / Independent",
            documents: [],
          });
        }
      } catch (err) {
        console.error("⚠️ DonorProfile creation failed:", err.message);
        // signup will still succeed
      }
    }

    // ✅ SUCCESS RESPONSE
    return res.json({
      msg: "Signup successful",
      token,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("❌ Signup error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password, role, captchaText, captchaToken } = req.body;

    // 🟡 CAPTCHA REQUIRED
    if (!captchaText || !captchaToken) {
      return res.status(400).json({ msg: "Required Captcha." });
    }

    // 🔴 CAPTCHA VALIDATION
    let decoded;
    try {
      decoded = jwt.verify(captchaToken, process.env.JWT_SECRET);
    } catch {
      return res.status(400).json({ msg: "Error: captcha is not valid." });
    }

    if (decoded.text.toLowerCase() !== captchaText.toLowerCase()) {
      return res.status(400).json({ msg: "Error: captcha is not valid." });
    }

    // 🟢 LOGIN VALIDATION
    if (!email || !password || !role) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const collectionName = `${role}.users`;
    const collection = mongoose.connection.collection(collectionName);

    const user = await collection.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ msg: "Incorrect password" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      msg: "Login successful",
      token,
      role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
