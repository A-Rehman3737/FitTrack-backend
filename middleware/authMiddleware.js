const jwt = require('jsonwebtoken');
const User = require("../models/User");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Set directly as req.userId (instead of req.user.id) for other work like workoutb and nutrition
    req.userId = decoded.id;

    // (optional) still set full user object if needed in future for fetching users
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    console.error("❌ Token verification failed:", error.message);
    res.status(401).json({ error: 'Invalid token' });
  }
};
