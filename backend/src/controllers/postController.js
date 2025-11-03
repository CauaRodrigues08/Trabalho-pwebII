const {
  getAllPosts,
  getPostById,
  createPost,
} = require("../services/postService");

exports.getAllPosts = async (req, res) => {
  const posts = await getAllPosts();
  res.json(posts);
};

exports.getPostById = async (req, res) => {
  const post = await getPostById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post não encontrado" });
  res.json(post);
};

exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;
  const post = await createPost(title, content, userId);
  res.status(201).json(post);
};
