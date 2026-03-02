const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

/* ===== CREATE UPLOAD FOLDER ===== */
const uploadPath = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ================= REGISTER ================= */
router.post("/register", upload.single("verificationDocument"), async (req, res) => {
  try {
    const {
      id,
      username,
      email,
      mobile,
      password,
      role,
      companyName,
      serviceCategory,
      verificationType,
      experience,
      expertise
    } = req.body;

    if (!username || !email || !password || !mobile) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (role === "service_provider" && (!companyName || !serviceCategory)) {
      return res.status(400).json({
        message: "Company Name and Service Category are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationDoc = req.file ? req.file.filename : null;

    const newUser = new User({
      id,
      username,
      email,
      mobile,
      password: hashedPassword,
      role: role || "user",
      companyName: role === "service_provider" ? companyName : null,
      serviceCategory: role === "service_provider" ? serviceCategory : null,
      verificationType: role === "service_provider" ? verificationType : null,
      verificationDocument: verificationDoc,
      experience: role === "service_provider" ? experience : null,
      expertise: role === "service_provider" ? expertise : null,
      isVerified: false // ALWAYS false initially
    });

    await newUser.save();

    res.status(201).json({
      message: "Registered successfully",
      isVerified: false
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password)
      return res.status(400).json({ message: "All fields required" });

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }]
    });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      role: user.role,
      isVerified: user.isVerified
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= ADMIN VERIFY USER ================= */
router.put("/verify-user/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    user.isVerified = true;
    await user.save();

    res.json({ message: "User verified successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET PENDING PROVIDERS ================= */
router.get("/pending-providers", async (req, res) => {
  try {
    const users = await User.find({
      role: "service_provider",
      isVerified: false
    });

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;