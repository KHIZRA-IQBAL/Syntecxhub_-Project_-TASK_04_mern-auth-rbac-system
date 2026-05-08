const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    let token = req.header('Authorization');
    if (!token) return res.status(401).json({ msg: "No token, access denied!" });

    try {
        if (token.startsWith('Bearer ')) {
            token = token.split(' ')[1];
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Isme ab id aur role dono honge
        next();
    } catch (err) {
        res.status(401).json({ msg: "Token is not valid" });
    }
};