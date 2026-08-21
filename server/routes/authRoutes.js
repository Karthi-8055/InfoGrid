const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const verifyToken = require("../middleware/verifyToken");

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Allow only vvce email
        if (!email.endsWith("@vvce.ac.in")) {
            return res.status(400).json({ error: "Only college email allowed" });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        // Extract department from email (vvce23cse0280@vvce.ac.in)
        const deptMatch = email.match(/vvce\d{2}([a-zA-Z]+)\d+/);
        const department = deptMatch ? deptMatch[1].toLowerCase() : "unknown";

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            department
        });

        await newUser.save();

        res.json({ message: "Registration successful" });

    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});


/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user)
            return res.status(400).json({ error: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch)
            return res.status(400).json({ error: "Invalid password" });

        const token = jwt.sign(
            { id: user._id, department: user.department },
            process.env.JWT_SECRET || "infogrid_secret",
            { expiresIn: "1d" }
        );

        res.json({
            token,
            user
        });

    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});


/* ================= PROTECTED ROUTE ================= */
router.get("/profile", verifyToken, (req, res) => {
    res.json({
        message: "Protected route accessed successfully",
        user: req.user
    });
});


module.exports = router;