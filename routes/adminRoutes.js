const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const checkAdmin = require('../middleware/role'); // Admin check karne ke liye

// 1. Get All Users (Sirf Admin dekh sake)
router.get('/all-users', [auth, checkAdmin], async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

// 2. Delete a User (Sirf Admin delete kar sake)
router.delete('/user/:id', [auth, checkAdmin], async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ msg: "User removed successfully" });
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;