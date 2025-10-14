// server/routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// --- REGISTRATION ---
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check if user already exists
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

    // Create new user
    user = new User({ username, passwordHash: '' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    user.passwordHash = await bcrypt.hash(password, salt);

    await user.save();
    res.status(201).json({ msg: 'User registered successfully' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// --- LOGIN ---
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check for user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Check password (compare with stored hash). Support legacy `password` field.
        const storedHash = user.passwordHash || user.password;
        if (!storedHash) {
            console.error('Login error: no password hash found for user', user.id);
            return res.status(500).json({ msg: 'Server error: user has no password hash' });
        }
        let isMatch = false;
        try {
            isMatch = await bcrypt.compare(password, storedHash);
        } catch (err) {
            console.error('Error comparing password hashes:', err.message);
            return res.status(500).json({ msg: 'Server error during password check' });
        }
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Create and return JWT
        const payload = { user: { id: user.id } };
        const secret = process.env.JWT_SECRET || 'YOUR_JWT_SECRET';
        jwt.sign(
            payload,
            secret,
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// --- GET CURRENT USER ---
// Protected route to get basic user info
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-passwordHash -__v');
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;

