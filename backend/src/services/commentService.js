const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

function getCommentsByPost(postId) {
  return prisma.comment.findMany({
    where: { postId: parseInt(postId) },
  });
}

function createComment(text, postId) {
  return prisma.comment.create({
    data: { text, postId: parseInt(postId) },
  });
}

module.exports = { getCommentsByPost, createComment };
