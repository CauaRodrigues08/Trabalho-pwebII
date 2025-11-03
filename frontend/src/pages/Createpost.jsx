import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      setError("Título e conteúdo são obrigatórios");
      return;
    }
    try {
      await api.post("/posts", form);
      navigate("/");
    } catch {
      setError("Erro ao criar post. Verifique se está logado.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded shadow"
    >
      <h1 className="text-xl font-bold mb-4">Criar Post</h1>
      <input
        name="title"
        placeholder="Título"
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2"
      />
      <textarea
        name="content"
        placeholder="Conteúdo"
        onChange={handleChange}
        className="w-full p-2 border rounded mb-2 h-32"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Publicar
      </button>
      {error && <p className="mt-2 text-red-500">{error}</p>}
    </form>
  );
}
