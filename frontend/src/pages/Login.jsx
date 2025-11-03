import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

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
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch {
      setError("Usuário ou senha inválidos");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded shadow"
    >
      <h1 className="text-xl font-bold mb-4">Login</h1>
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
        Entrar
      </button>
      {error && <p className="mt-2 text-red-500">{error}</p>}
    </form>
  );
}
