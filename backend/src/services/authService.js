const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function registerUser(username, password) {
  const hashed = await bcrypt.hash(password, 10);
  return prisma.user.create({
    data: { username, password: hashed },
  });
}

async function loginUser(username, password) {
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return null;

  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET
  );
  return { token };
}

module.exports = { registerUser, loginUser };
