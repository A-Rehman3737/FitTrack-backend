const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String, enum: ["fitness", "nutrition", "other"], default: "fitness" },
  target: { type: Number, required: true },
  unit: { type: String, enum: ["workouts", "kg", "minutes", "steps"], default: "workouts" },
  deadline: { type: Date },
  achieved: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
});

const Goal = mongoose.model("Goal", goalSchema);

module.exports = Goal;
