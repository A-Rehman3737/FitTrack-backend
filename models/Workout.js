// models/Workout.js
const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  exercise: { type: String, required: true },
  sets: Number,
  reps: Number,
  weight: Number,
  notes: String,
  category: { type: String, enum: ["strength", "cardio", "other"], default: "other" },
  date: { type: Date, default: Date.now },
  // ✅ Add this field
  completed: { type: Boolean, default: false }
});

const Workout = mongoose.model("Workout", workoutSchema);

module.exports = Workout;