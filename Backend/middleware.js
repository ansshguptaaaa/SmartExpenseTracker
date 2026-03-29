const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ error: "Access Denied. Login kariye!" });

    try {
        const verified = jwt.verify(token.replace('Bearer ', ''), "Mera_Secret_Key_123");
        req.user = verified; // Token se mili user ID ko request mein save karna
        next(); // Agla kaam hone do
    } catch (err) {
        res.status(400).json({ error: "Invalid Token" });
    }
};

module.exports = authMiddleware;