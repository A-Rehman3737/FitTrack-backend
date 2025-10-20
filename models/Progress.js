const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  weight: Number, // in kg
  bodyFat: Number, // in %
  waist: Number, // in cm
  chest: Number, // in cm
  biceps: Number, // in cm
  runTime: Number, // in minutes (for any fixed distance)
  liftWeight: Number, // in kg (personal record e.g., bench press)
  date: { type: Date, default: Date.now }
});

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
