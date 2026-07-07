// auth.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // User model is needed here

// JWT_SECRET must be added to your .env file!
const JWT_SECRET = process.env.JWT_SECRET; 

// Helper function to generate a JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};

// @route POST /auth/signup
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Please enter all fields.' });
    }

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists.' });
        }

        const user = await User.create({ username, email, password });

        // Trigger loading of default data if this is the first registered user
        const loadData = require('../utils/dataLoader');
        loadData().catch(err => console.error("Error loading default data during signup:", err));

        res.status(201).json({
            message: 'User registered successfully.',
            token: generateToken(user._id),
            userId: user._id,
            username: user.username,
        });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

// @route POST /auth/signin
router.post('/signin', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            res.json({
                message: 'Login successful.',
                token: generateToken(user._id),
                userId: user._id,
                username: user.username,
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials.' });
        }
    } catch (error) {
        console.error("Signin error:", error);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

module.exports = router;