const { registerUser, loginUser } = require("../services/authService");

exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await registerUser(username, password);
    res.status(201).json({ id: user.id, username: user.username });
  } catch (err) {
    res.status(400).json({ error: "Usuário já existe ou erro ao registrar." });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await loginUser(username, password);
    if (!result)
      return res.status(401).json({ error: "Credenciais inválidas" });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Erro ao fazer login" });
  }
};
