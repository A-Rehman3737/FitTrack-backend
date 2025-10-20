const Goal = require("../models/Goal");
const Notification = require("../models/Notification");

// ✅ GET all goals for a user
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.userId });
    res.json(goals);
  } catch (err) {
    console.error("❌ Error fetching goals:", err.message);
    res.status(500).json({ message: "Server error while fetching goals." });
  }
};

// ✅ POST create new goal
exports.createGoal = async (req, res) => {
  try {
    const goal = new Goal({ ...req.body, userId: req.userId });
    await goal.save();
    res.json(goal);
  } catch (err) {
    console.error("❌ Error creating goal:", err.message);
    res.status(500).json({ message: "Server error while creating goal." });
  }
};

// ✅ GET goal by ID
exports.getGoalById = async (req, res) => {
  try {
    const goal = await Goal.findOne({ _id: req.params.id, userId: req.userId });
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }
    res.json(goal);
  } catch (err) {
    console.error("❌ Error fetching goal by ID:", err.message);
    res.status(500).json({ message: "Server error while fetching goal." });
  }
};

// ✅ PUT update goal
exports.updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!goal) {
      return res.status(404).json({ message: "Goal not found or unauthorized" });
    }
    res.json(goal);
  } catch (err) {
    console.error("❌ Error updating goal:", err.message);
    res.status(500).json({ message: "Server error while updating goal." });
  }
};

// ✅ DELETE goal
exports.deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!goal) {
      return res.status(404).json({ message: "Goal not found or unauthorized" });
    }
    res.json({ message: "Goal deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting goal:", err.message);
    res.status(500).json({ message: "Server error while deleting goal." });
  }
};


// ✅ PATCH: Mark Goal Achieved + Save Notification
exports.markGoalAchieved = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { achieved: true },
      { new: true }
    );

    if (!goal) {
      return res.status(404).json({ message: "Goal not found or unauthorized" });
    }

    // ✅ Save notification to DB
    await Notification.create({
      userId: req.userId,
      message: `🎯 Goal "${goal.title}" achieved!`, // or use goal.name if your model uses that
    });

    res.json({ 
      message: "Goal marked as achieved",
      notification: `🎯 Goal "${goal.title}" achieved!`
    });

  } catch (err) {
    console.error("❌ Error marking goal achieved:", err.message);
    res.status(500).json({ message: "Server error while updating goal" });
  }
};
