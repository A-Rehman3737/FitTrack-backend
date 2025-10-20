const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  updateUser,
  getPeople,
  followUser,
  getNotifications,
  deleteNotification,
  checkFollowStatus  // ✅ NEW IMPORT
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

// 🔐 Profile route
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: `Welcome ${req.user.name}`,
    user: req.user,
  });
});

// ✅ New routes
router.get("/people", protect, getPeople);
router.get("/follow-status/:id", protect, checkFollowStatus); // ✅ NEW ROUTE
router.post("/follow/:id", protect, followUser);
router.get("/notifications", protect, getNotifications);
router.delete('/notifications/:id', protect, deleteNotification);


// Existing routes
router.put("/update/:id", updateUser);
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
