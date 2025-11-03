const express = require("express");
const {
  getCommentsByPost,
  createComment,
} = require("../controllers/commentController");
const authenticateToken = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/:postId", getCommentsByPost);
router.post("/", authenticateToken, createComment);

module.exports = router;
