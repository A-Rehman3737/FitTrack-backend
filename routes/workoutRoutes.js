const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const workoutController = require('../controllers/workoutController');

router.use(auth);

router.get('/', workoutController.getWorkout);
router.post('/', workoutController.createWorkout);
router.put('/:id', workoutController.updateWorkout);
router.delete('/:id', workoutController.deleteWorkout);

// ✅ ADD THIS PATCH ROUTE
router.patch('/complete/:id', workoutController.markWorkoutComplete);  // 👈 Add this line

module.exports = router;
