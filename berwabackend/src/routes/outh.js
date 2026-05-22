const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const db = require('../config/db'); // Adjust based on your db config path

// 1. REGISTER ROUTE
router.post('/register', async (req, res) => {
    

    try {

        const { UserName, Password } = req.body;

    // Validate inputs
    if (!UserName || !Password) {
        return res.status(400).json({ message: 'All fields are required' });
    }
        // Check if the user already exists in the database
        const [existingUser] = await db.query('SELECT * FROM shopkeeper WHERE UserName = ?', [UserName]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'User is already registered' });
        }

        // Securely hash the password (10 salt rounds)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(Password, salt);

        // Insert new user into the database
        const [result] = await db.query(
            'INSERT INTO shopkeeper (UserName, Password) VALUES (?, ?)',
            [UserName, hashedPassword]
        );

        return res.status(201).json({ message: 'User registered successfully!' });

    } catch (err) {
        console.error('Registration Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// 2. LOGIN ROUTE
router.post('/login', async (req, res) => {
    const { UserName, Password } = req.body;

    // Validate inputs
    if (!UserName || !Password) {
        return res.status(400).json({ message: 'user and password are required' });
    }

    try {
        // Find the user by email
        const [shopkeeper] = await db.query('SELECT * FROM shopkeeper WHERE UserName = ?', [UserName]);
        if (shopkeeper.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = shopkeeper[0];

        // Compare the submitted password with the encrypted database password
        const isMatch = await bcrypt.compare(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Generate a secure JWT Token
        // Ensure you have JWT_SECRET defined in your .env file
        const tokenSecret = process.env.JWT_SECRET || 'fallback_secret_key';
        const token = jwt.sign(
            { Shopkeeperid: user.Shopkeeperid, UserName: user.UserName }, 
            tokenSecret, 
            { expiresIn: '1d' } // Token expires in 1 day
        );

        // Send back success data and token to the frontend
        return res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {
                Shopkeeperid: user.Shopkeeperid,
                UserName: user.UserName,
                
            }
        });

    } catch (err) {
        console.error('Login Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;
