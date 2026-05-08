const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

// Direct connection code (agar db.js nahi hai)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected (Old DB)"))
    .catch(err => console.error("❌ Connection Error:", err));

app.use('/api/auth', require('./routes/userRoutes'));
// Admin routes bhi yahan add honge
app.use('/api/admin', require('./routes/adminRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));