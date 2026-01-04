// Import the Express framework to create API routes
const express = require("express");

// Import bcrypt to hash and compare passwords securely
const bcrypt = require("bcryptjs");

// Import jsonwebtoken to create and verify JWT tokens
const jwt = require("jsonwebtoken");

// Import the User model to interact with the users collection in MongoDB
const User = require("../models/User");

// Create a router object to define authentication-related routes (login, register)
const router = express.Router();

// Handle user registration
router.post("/register", async (req, res) => {
    try {
        // Extract email and password from the request body
        const { email, password } = req.body;

        // Check if a user with the same email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash the password before saving it to the database
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user in the database
        const user = await User.create({
            email,
            password: hashedPassword
        });

        // Generate a JWT token for the new user
        const token = jwt.sign(
            { userId: user._id },              // Payload: user identifier
            process.env.JWT_SECRET,            // Secret key for signing the token
            { expiresIn: "1h" }                // Token expiration time
        );

        // Send the JWT token back to the client
        res.status(201).json({ token });
    } catch (err) {
        // Handle unexpected server errors
        res.status(500).json({ message: "Registration failed" });
    }
});

router.post("/login", async (req, res) => {
    try {
        // Get email and password from request body
        const { email, password } = req.body;

        // Find user by email in the database
        const user = await User.findOne({ email });
        if (!user) {
            // User not found
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Compare provided password with stored hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // Password does not match
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Create JWT token for authenticated user
        const token = jwt.sign(
            { userId: user._id },          // Token payload
            process.env.JWT_SECRET,        // Secret key
            { expiresIn: "1h" }            // Token expiration
        );

        // Send token back to client
        res.json({ token });
    } catch (err) {
        // Handle server error
        res.status(500).json({ message: "Login failed" });
    }
});

module.exports = router;

