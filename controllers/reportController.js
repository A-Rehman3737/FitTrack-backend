const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const PDFDocument = require('pdfkit');
const { Parser } = require('json2csv');

// ✅ Get workouts only
exports.getUserWorkouts = async (req, res) => {
  try {
    const userId = req.userId;
    const workouts = await Workout.find({ userId });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
};

// ✅ Get nutritions only
exports.getUserNutritions = async (req, res) => {
  try {
    const userId = req.userId;
    const nutritions = await Nutrition.find({ userId });
    res.status(200).json(nutritions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch nutritions' });
  }
};

// ✅ Combined report
exports.getUserReports = async (req, res) => {
  try {
    const userId = req.userId;
    const workouts = await Workout.find({ userId });
    const nutritions = await Nutrition.find({ userId });

    res.status(200).json({ workouts, nutritions });
  } catch (err) {
    console.error('Error fetching combined report:', err);
    res.status(500).json({ error: 'Failed to fetch combined report' });
  }
};

// ✅ PDF report
exports.downloadPdf = async (req, res) => {
  try {
    const userId = req.userId;
    const workouts = await Workout.find({ userId });
    const nutritions = await Nutrition.find({ userId });

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=report.pdf');
    doc.pipe(res);

    doc.fontSize(16).text('Workout Report', { underline: true }).moveDown();
    workouts.forEach((w, i) => {
      doc.text(`${i + 1}. ${w.exercise} - ${w.sets} sets x ${w.reps} reps - ${new Date(w.date).toDateString()}`);
    });

    doc.moveDown().fontSize(16).text('Nutrition Report', { underline: true });
    nutritions.forEach((n, i) => {
      doc.text(`${i + 1}. ${n.foodName} - ${n.calories} kcal - ${new Date(n.date).toDateString()}`);
    });

    doc.end();
  } catch (err) {
    console.error("PDF error:", err);
    res.status(500).json({ error: 'Failed to export PDF' });
  }
};

// ✅ CSV report
exports.downloadCsv = async (req, res) => {
  try {
    const userId = req.userId;
    const workouts = await Workout.find({ userId });
    const nutritions = await Nutrition.find({ userId });

    const workoutFields = ['exercise', 'sets', 'reps', 'weight', 'date'];
    const nutritionFields = ['foodName', 'quantity', 'calories', 'mealType', 'carbs', 'protein', 'fat', 'date'];

    const workoutParser = new Parser({ fields: workoutFields });
    const nutritionParser = new Parser({ fields: nutritionFields });

    const workoutCsv = workoutParser.parse(workouts);
    const nutritionCsv = nutritionParser.parse(nutritions);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=report.csv');

    res.write('Workout Data:\n');
    res.write(workoutCsv);
    res.write('\n\nNutrition Data:\n');
    res.write(nutritionCsv);
    res.end();
  } catch (err) {
    console.error("CSV error:", err);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
};
