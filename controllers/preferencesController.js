const User = require("../models/User");

// 🔹 GET current user's preferences
exports.getPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("preferences");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.preferences);
  } catch (err) {
    console.error("❌ Error fetching preferences:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 🔹 UPDATE current user's preferences
exports.updatePreferences = async (req, res) => {
  try {
    const updates = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: { preferences: updates } },
      { new: true }
    ).select("preferences");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Preferences updated", preferences: user.preferences });
  } catch (err) {
    console.error("❌ Error updating preferences:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};
