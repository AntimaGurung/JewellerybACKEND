const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// SIGN UP
router.post("/signup", async (req, res) => {
  try {
    const {
      role,
      firstName,
      lastName,
      email,
      password,
      businessName,
      vendorId,
    } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // vendor validation
    if (role === "vendor" && !businessName) {
      return res
        .status(400)
        .json({ message: "Business name is required for vendors" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      role,
      firstName,
      lastName,
      email,
      password: hashedPassword,
      businessName: role === "vendor" ? businessName : undefined,
      vendorId: role === "vendor" ? vendorId : undefined,
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;