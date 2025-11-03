const express = require("express");
const {
  getAllPosts,
  getPostById,
  createPost,
} = require("../controllers/postController");
const authenticateToken = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", authenticateToken, createPost);

module.exports = router;
