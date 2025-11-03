const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

function getAllPosts() {
  return prisma.post.findMany({ include: { user: true } });
}

function getPostById(id) {
  return prisma.post.findUnique({
    where: { id: parseInt(id) },
    include: { comments: true, user: true },
  });
}

function createPost(title, content, userId) {
  return prisma.post.create({
    data: { title, content, userId },
  });
}

module.exports = { getAllPosts, getPostById, createPost };
