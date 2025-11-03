import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError("Preencha todos os campos");
      return;
    }
    try {
      await api.post("/auth/register", form);
      setError("Usuário registrado com sucesso!");
    } catch {
      setError("Erro ao registrar usuário");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded shadow"
    >
      <h1 className="text-xl font-bold mb-4">Cadastro</h1>
      <input
        name="username"
        placeholder="Usuário"
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Senha"
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Cadastrar
      </button>
      {error && <p className="mt-2 text-red-500">{error}</p>}
    </form>
  );
}
