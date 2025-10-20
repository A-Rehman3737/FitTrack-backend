const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware'); // ✅ add this

router.get('/', authMiddleware, reportController.getUserReports);
router.get('/workouts', authMiddleware, reportController.getUserWorkouts);
router.get('/nutritions', authMiddleware, reportController.getUserNutritions);

router.get('/pdf', authMiddleware, reportController.downloadPdf);
router.get('/csv', authMiddleware, reportController.downloadCsv);

module.exports = router;
