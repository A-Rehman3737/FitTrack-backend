const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Notification = require("../models/Notification"); // 👈 Add this line


// Register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, image } = req.body;
    console.log("Body received:", req.body);  // log 1

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("User already exists");
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Password hashed");  // log 2

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword, 
      image,
    });

    console.log("User created:", newUser);  // log 3

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Error registering user", error });
  }
};


// Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password} = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d"
    });
    

    res.json({ message: "Login successful", token, user });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error });
  }
};

//Update
exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, email, image } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, email, image },
      { new: true } // return updated document
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ message: "Error updating user", error });
  }
};

// ✅ Get all users except the current logged-in user
exports.getPeople = async (req, res) => {
  try {
    const currentUserId = req.user.id || req.user._id;

    const users = await User.find({ _id: { $ne: currentUserId } }).select("name email image");
    res.status(200).json(users);
  } catch (error) {
    console.error("GET PEOPLE ERROR:", error);
    res.status(500).json({ message: "Failed to get users", error });
  }
};

//follow users
exports.followUser = async (req, res) => {
  const currentUserId = req.user.id || req.user._id;
  const userToFollowId = req.params.id;

  if (currentUserId === userToFollowId) {
    return res.status(400).json({ message: "You cannot follow yourself." });
  }

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser.following) {
      currentUser.following = [];
    }

    if (currentUser.following.includes(userToFollowId)) {
      return res.status(400).json({ message: "You are already following this user." });
    }

    // ✅ Add to current user's following
    currentUser.following.push(userToFollowId);
    await currentUser.save();

    // ✅ Add to followed user's followers
    const followedUser = await User.findById(userToFollowId);
    if (!followedUser.followers) {
      followedUser.followers = [];
    }
    followedUser.followers.push(currentUserId);
    await followedUser.save();

    // ✅ Notification
    await Notification.create({
      userId: userToFollowId,
      message: `${currentUser.name} followed you.`,
    });

    res.status(200).json({ message: "User followed successfully" });
  } catch (error) {
    console.error("FOLLOW USER ERROR:", error);
    res.status(500).json({ message: "Failed to follow user", error });
  }
};



// ✅ Get all notifications for the logged-in user
exports.getNotifications = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    const notifications = await Notification.find({ userId })
      .sort({ date: -1 }); // latest first

    res.status(200).json(notifications);
  } catch (error) {
    console.error("GET NOTIFICATIONS ERROR:", error);
    res.status(500).json({ message: "Failed to get notifications", error });
  }
};


exports.deleteNotification = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.userId;
    const notificationId = req.params.id;

    console.log("User trying to delete notification:", userId);
    console.log("Notification ID to delete:", notificationId);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User not found in request" });
    }

    const deleted = await Notification.findOneAndDelete({
      _id: notificationId,
      userId: userId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Notification not found or unauthorized" });
    }

    res.status(200).json({ message: "Notification deleted successfully" });
  } catch (error) {
    console.error("DELETE NOTIFICATION ERROR:", error);
    res.status(500).json({ message: "Failed to delete notification", error });
  }
};



// Check mutual follow status
exports.checkFollowStatus = async (req, res) => {
  try {
    // ✅ Safely get current user ID
    const currentUserId = req.user?.id || req.userId;
    const profileUserId = req.params.id;

    if (!currentUserId || !profileUserId) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const currentUser = await User.findById(currentUserId);
    const profileUser = await User.findById(profileUserId);

    if (!currentUser || !profileUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const youFollow = currentUser.following.includes(profileUserId);
    const theyFollowBack = profileUser.following.includes(currentUserId);

    res.status(200).json({
      youFollow,
      theyFollowBack,
    });
  } catch (error) {
    console.error("CHECK FOLLOW STATUS ERROR:", error);
    res.status(500).json({ message: "Failed to check follow status", error });
  }
};



