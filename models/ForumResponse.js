// models/ForumComment.js
const mongoose = require("mongoose");

const forumResponseSchema = new mongoose.Schema({
  post: { type: mongoose.Schema.Types.ObjectId, ref: "ForumPost", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: "ForumResponse", default: null }
}, { timestamps: true });

module.exports = mongoose.model("ForumResponse", forumResponseSchema);
