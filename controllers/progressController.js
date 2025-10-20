const Progress = require('../models/Progress');

// GET all progress entries for a user
exports.getProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.userId }).sort({ date: 1 }); // oldest to newest
    res.json(progress);
  } catch (err) {
    console.error("❌ Error fetching progress:", err.message);
    res.status(500).json({ message: "Server error while fetching progress." });
  }
};

// POST create progress entry
exports.createProgress = async (req, res) => {
  try {
    const progress = new Progress({ ...req.body, userId: req.userId });
    await progress.save();
    res.json(progress);
  } catch (err) {
    console.error("❌ Error saving progress:", err.message);
    res.status(500).json({ message: "Server error while saving progress." });
  }
};

// GET single progress entry
exports.getProgressById = async (req, res) => {
  try {
    const progress = await Progress.findOne({ _id: req.params.id, userId: req.userId });
    if (!progress) {
      return res.status(404).json({ message: "Progress entry not found" });
    }
    res.json(progress);
  } catch (err) {
    console.error("❌ Error fetching progress by ID:", err.message);
    res.status(500).json({ message: "Server error while fetching progress." });
  }
};



