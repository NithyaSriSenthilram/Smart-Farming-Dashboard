// server/middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // Get token from header
    const token = req.header('x-auth-token');

    // Check if not token
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Verify token
    try {
            const secret = process.env.JWT_SECRET || 'YOUR_JWT_SECRET';
            if (!secret) {
                console.error('JWT secret is not defined');
                return res.status(500).json({ msg: 'Server configuration error' });
            }
            let decoded;
            try {
                decoded = jwt.verify(token, secret);
            } catch (verifyErr) {
                console.error('JWT verification failed:', verifyErr && verifyErr.message);
                throw verifyErr;
            }
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};