const {
  getCommentsByPost,
  createComment,
} = require("../services/commentService");

exports.getCommentsByPost = async (req, res) => {
  const comments = await getCommentsByPost(req.params.postId);
  res.json(comments);
};

exports.createComment = async (req, res) => {
  const { text, postId } = req.body;
  const comment = await createComment(text, postId);
  res.status(201).json(comment);
};
