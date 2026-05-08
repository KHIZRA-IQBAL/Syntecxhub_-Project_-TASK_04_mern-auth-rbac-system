const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User exists" });

        user = new User({ name, email, password, role });
        await user.save();
        res.json({ msg: "Registered successfully" });
    } catch (err) {
        // YEH WALI LINE ADD KAREIN:
        console.error("Registration Error Detail:", err); 
        res.status(500).send("Server Error: " + err.message);
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid Credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

        // Token mein role bhi shamil hai
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        res.json({ token, role: user.role });
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

router.get('/profile', auth, async (req, res) => {
    const user = await User.findById(req.user.id).select('-password').populate('notes');
    res.json(user);
});

module.exports = router;