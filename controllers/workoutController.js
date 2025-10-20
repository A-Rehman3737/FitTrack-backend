const Workout = require('../models/Workout');
const Notification = require('../models/Notification')

//get method 
exports.getWorkout = async (req, res) => {
  try {
    const { search, category, completed, startDate, endDate } = req.query;

    // Build dynamic query
    const query = { userId: req.userId };

    if (search) {
      query.$or = [
        { exercise: { $regex: search, $options: "i" } },
        { notes: { $regex: search, $options: "i" } }
      ];
    }

    if (category) {
      query.category = category;
    }

    if (completed !== undefined) {
      query.completed = completed === "true";
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const workouts = await Workout.find(query).sort({ date: -1 });

    res.json(workouts);
  } catch (err) {
    console.error("❌ Error fetching workouts:", err.message);
    res.status(500).json({ message: "Server error while fetching workouts." });
  }
};



//post method to create
exports.createWorkout = async(req, res)=>{
    const workout = new Workout({...req.body, userId:req.userId});
    await workout.save();
    res.json(workout);
}

// GET workout by ID
exports.getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, userId: req.userId });
    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }
    res.json(workout);
  } catch (err) {
    console.error("❌ Error fetching workout by ID:", err.message);
    res.status(500).json({ message: "Server error while fetching workout." });
  }
};


//put update
exports.updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!workout) {
      return res.status(404).json({ message: "Workout not found or unauthorized" });
    }
    res.json(workout);
  } catch (err) {
    console.error("❌ Error updating workout:", err.message);
    res.status(500).json({ message: "Server error while updating workout" });
  }
};


//delete
exports.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.userId });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found or unauthorized" });
    }

    res.json({ message: "Workout deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting workout:", err.message);
    res.status(500).json({ message: "Server error while deleting workout" });
  }
};

// PATCH method to mark workout complete and send notification
exports.markWorkoutComplete = async (req, res) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { completed: true }, // assuming `completed` is a Boolean in your model
      { new: true }
    );

    if (!workout) {
      return res.status(404).json({ message: "Workout not found or unauthorized" });
    }

    const notificationMessage = `✅ Great job! You've completed your ${workout.exercise} workout.`; // ✅ use workout.exercise not workout.name

    // ✅ Create Notification in DB
    await Notification.create({
      userId: req.userId,
      message: notificationMessage,
    });

    // ✅ Send response with notification
    res.json({
      message: "Workout marked as complete and notification sent.",
      notification: notificationMessage,
    });

  } catch (err) {
    console.error("❌ Error completing workout:", err.message);
    res.status(500).json({ message: "Server error while marking workout complete" });
  }
};
