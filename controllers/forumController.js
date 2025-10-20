const ForumPost = require("../models/ForumPost");
const ForumResponse = require("../models/ForumResponse");
const mongoose = require("mongoose");


// Create a new forum post
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.id; // assuming you use middleware to get authenticated user

    const post = new ForumPost({ title, content, user: userId });
    await post.save();

    res.status(201).json({ message: "Post created", post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all forum posts with user populated
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await ForumPost.find()
      .populate("user", "name image")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single post by ID with responses
exports.getPostWithResponses = async (req, res) => {
  try {
    const postId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await ForumPost.findById(postId).populate("user", "name image");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const responses = await ForumResponse.find({ post: postId })
      .populate("user", "name image")
      .populate("parent", "_id") // ✅ Important for nested replies
      .sort({ createdAt: 1 });    // ⬆️ Oldest first

    res.status(200).json({ post, responses });
  } catch (err) {
    console.error("Forum fetch error:", err);
    res.status(500).json({ error: err.message });
  }
};


// Create a response to a forum post
exports.createResponse = async (req, res) => {
  try {

    const { content, parent } = req.body;
    const postId = req.params.postId;
    const userId = req.user.id;


    const response = new ForumResponse({
      content,
      post: postId,
      user: userId,
       parent: parent || null,
    });

    await response.save();

    res.status(201).json({ message: "Response added", response });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
