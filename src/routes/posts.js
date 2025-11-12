const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const postController = require("../controllers/postController");
const auth = require("../middleware/auth");

// Public: get all posts
router.get("/", postController.getAllPosts);

// Public: get single post
router.get("/:id", postController.getPostById);

// Protected: create post
router.post(
  "/",
  auth,
  [
    check("title", "Title is required").notEmpty(),
    check("body", "Body is required").notEmpty(),
  ],
  postController.createPost
);

// Protected: update post
router.put("/:id", auth, postController.updatePost);

// Protected: delete post
router.delete("/:id", auth, postController.deletePost);

module.exports = router;
