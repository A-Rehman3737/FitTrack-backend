const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json({limit : '10mb' }));
app.use(express.urlencoded({limit: '10mb', extended: true}));

// Routes
const chatRoutes = require("./routes/chat");
app.use("/api/chat", chatRoutes);


const userRoutes = require("./routes/userRoutes"); 
app.use("/api/users", userRoutes);

const workoutRoutes = require("./routes/workoutRoutes");
app.use("/api/workouts", workoutRoutes);

const progressRoutes = require('./routes/progressRoutes');
app.use('/api/progress', progressRoutes);

const nutritionRoutes = require('./routes/nutritionRoutes');
app.use('/api/nutritions', nutritionRoutes);

const goalRoutes = require('./routes/goalRoutes');
app.use('/api/goals', goalRoutes);

const forumRoutes = require("./routes/forumRoutes");
app.use("/api/forum", forumRoutes);

const preferencesRoutes = require("./routes/preferencesRoutes");
app.use("/api/preferences", preferencesRoutes);

const reportRoutes = require("./routes/reportRoutes");
app.use("/api/reports", reportRoutes);

const supportRoutes = require("./routes/supportRoutes");
app.use("/api/support", supportRoutes);


app.get("/", (req, res) => {
  res.send("Fitness Tracker Backend Running ✅");
});



// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
