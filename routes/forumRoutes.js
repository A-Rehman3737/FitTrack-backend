const express = require("express");
const router = express.Router();
const forumController = require("../controllers/forumController");
const  auth  = require("../middleware/authMiddleware"); // middleware to check if user is logged in

// Forum post routes
router.post("/create", auth, forumController.createPost);
router.get("/", forumController.getAllPosts);
router.get("/:id", forumController.getPostWithResponses);

// Forum response route
router.post("/:postId/response", auth, forumController.createResponse);

module.exports = router;
