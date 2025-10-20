const express = require("express");
const router = express.Router();
const { getPreferences, updatePreferences } = require("../controllers/preferencesController");
const verifyToken = require("../middleware/authMiddleware");

router.get("/", verifyToken, getPreferences);       // GET user preferences
router.put("/", verifyToken, updatePreferences);    // UPDATE preferences

module.exports = router;
