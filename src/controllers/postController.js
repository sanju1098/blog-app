const { validationResult } = require("express-validator");
const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const post = new Post({
      title: req.body.title,
      body: req.body.body,
      author: req.user.id,
    });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email"
    );
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId")
      return res.status(404).json({ message: "Post not found" });
    res.status(500).json({ message: "Server error" });
  }
};

exports.updatePost = async (req, res) => {
  const { title, body } = req.body;
  try {
    let post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    post.title = title || post.title;
    post.body = body || post.body;
    post = await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId")
      return res.status(404).json({ message: "Post not found" });
    res.status(500).json({ message: "Server error" });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId")
      return res.status(404).json({ message: "Post not found" });
    res.status(500).json({ message: "Server error" });
  }
};
