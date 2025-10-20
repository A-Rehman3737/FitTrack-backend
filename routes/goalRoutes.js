const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const goalController = require("../controllers/goalController");

router.use(auth);

// ✅ Specific routes before dynamic ones
router.patch("/achieve/:id", goalController.markGoalAchieved);

router.get("/", goalController.getGoals);
router.post("/", goalController.createGoal);
router.get("/:id", goalController.getGoalById);
router.put("/:id", goalController.updateGoal);
router.delete("/:id", goalController.deleteGoal);

module.exports = router;
