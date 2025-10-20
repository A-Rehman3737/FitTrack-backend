const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: { type: String },

  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  // ✅ User Preferences
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    units: {
      weight: { type: String, enum: ["kg", "lbs"], default: "kg" },
      distance: { type: String, enum: ["km", "miles"], default: "km" }
    },
    theme: { type: String, enum: ["light", "dark"], default: "light" }
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
