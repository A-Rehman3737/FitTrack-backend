const Nutrition = require('../models/Nutrition');

//get method 
exports.getNutrition = async (req, res) => {
  try {
    const { search = "", mealType = "all" } = req.query;

    const query = { userId: req.userId };

    // 🔍 Search by foodName (case-insensitive)
    if (search.trim()) {
      query.foodName = { $regex: search.trim(), $options: "i" };
    }

    // 🍽️ Filter by mealType
    if (mealType !== "all") {
      query.mealType = mealType;
    }

    const nutritions = await Nutrition.find(query);
    res.json(nutritions);
  } catch (err) {
    console.error("❌ Error fetching nutritions:", err.message);
    res.status(500).json({ message: "Server error while fetching nutritions." });
  }
};


//post method to create
exports.createNutrition = async(req, res)=>{
    const nutrition = new Nutrition({...req.body, userId:req.userId});
    await nutrition.save();
    res.json(nutrition);
}

// GET workout by ID
exports.getNutritionById = async (req, res) => {
  try {
    const nutrition = await Nutrition.findOne({ _id: req.params.id, userId: req.userId });
    if (!nutrition) {
      return res.status(404).json({ message: "nutrition not found" });
    }
    res.json(nutrition);
  } catch (err) {
    console.error("❌ Error fetching workout by ID:", err.message);
    res.status(500).json({ message: "Server error while fetching nutrition." });
  }
};


//put update
exports.updateNutrition = async (req, res) => {
  try {
    const nutrition = await Nutrition.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!nutrition) {
      return res.status(404).json({ message: "nutrition not found or unauthorized" });
    }
    res.json(nutrition);
    res.json({ message: "Nutrition updated", nutrition });

  } catch (err) {
    console.error("❌ Error updating nutrition:", err.message);
    res.status(500).json({ message: "Server error while updating nutrition" });
  }
};


//delete
exports.deleteNutrition = async (req, res) => {
  try {
    const nutrition = await Nutrition.findOneAndDelete({ _id: req.params.id, userId: req.userId });

    if (!nutrition) {
      return res.status(404).json({ message: "nutrition not found or unauthorized" });
    }

    res.json({ message: "nutrition deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting nutrition:", err.message);
    res.status(500).json({ message: "Server error while deleting nutrition" });
  }
};
