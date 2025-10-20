// models/Nutrition.js
const mongoose = require("mongoose");

const nutritionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodName: { type: String, required: true },
  quantity: Number,
  calories: { type: Number },
  mealType: { type: String, enum: ["Breakfast", "Lunch", "Dinner", "Snacks"], default: "other" },
  carbs: { type: Number },
  protein: { type: Number },
  fat: { type: Number },
  date: { type: Date, default: Date.now }, 
  image:{type:String}
});

const Nutrition = mongoose.model("Nutrition", nutritionSchema);

module.exports = Nutrition;