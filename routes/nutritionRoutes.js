const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const nutritionController = require('../controllers/nutritionController');

router.use(auth);
router.get('/',nutritionController.getNutrition)
router.post('/',nutritionController.createNutrition)
router.put('/:id',nutritionController.updateNutrition)
router.delete('/:id', nutritionController.deleteNutrition)


module.exports = router;