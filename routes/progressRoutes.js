const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const progressController = require('../controllers/progressController');

router.use(auth);
router.get('/', progressController.getProgress);
router.post('/', progressController.createProgress);
router.get('/:id', progressController.getProgressById);

module.exports = router;
